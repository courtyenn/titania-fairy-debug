import type { ExtensionMessage } from "../types/messages.ts";

const debugState = new Map<number, boolean>();

function persistState(): void {
  const entries = Array.from(debugState.entries());
  chrome.storage.session.set({ debugState: entries });
}

async function restoreState(): Promise<void> {
  const result = await chrome.storage.session.get("debugState");
  if (result.debugState) {
    for (const [tabId, enabled] of result.debugState as [number, boolean][]) {
      debugState.set(tabId, enabled);
    }
  }
}

restoreState();

chrome.tabs.onRemoved.addListener((tabId) => {
  debugState.delete(tabId);
  persistState();
});

chrome.runtime.onMessage.addListener(
  (
    message: ExtensionMessage,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: unknown) => void,
  ) => {
    const tabId = sender.tab?.id;

    switch (message.action) {
      case "TOGGLE_DEBUG_MODE": {
        chrome.tabs.query(
          { active: true, currentWindow: true },
          (tabs) => {
            const activeTabId = tabs[0]?.id;
            if (activeTabId === undefined) return;

            const current = debugState.get(activeTabId) ?? false;
            const next = !current;
            debugState.set(activeTabId, next);
            persistState();

            chrome.action.setBadgeText({
              text: next ? "ON" : "",
              tabId: activeTabId,
            });
            chrome.action.setBadgeBackgroundColor({
              color: "#9b59b6",
              tabId: activeTabId,
            });

            chrome.tabs.sendMessage(activeTabId, {
              action: "DEBUG_MODE_STATE",
              enabled: next,
            } satisfies ExtensionMessage);

            sendResponse({ enabled: next });
          },
        );
        return true; // async response
      }

      case "GET_DEBUG_STATE": {
        const queryTabId = tabId;
        if (queryTabId !== undefined) {
          sendResponse({ enabled: debugState.get(queryTabId) ?? false });
        } else {
          chrome.tabs.query(
            { active: true, currentWindow: true },
            (tabs) => {
              const activeTabId = tabs[0]?.id;
              sendResponse({
                enabled:
                  activeTabId !== undefined
                    ? (debugState.get(activeTabId) ?? false)
                    : false,
              });
            },
          );
          return true;
        }
        break;
      }

      case "AI_SUGGEST": {
        handleAiSuggest(message.elementInfo, message.patternNames)
          .then((suggestions) => {
            sendResponse({
              action: "AI_SUGGEST_RESULT",
              suggestions,
            } satisfies ExtensionMessage);
          })
          .catch((err: unknown) => {
            const errorMsg = err instanceof Error ? err.message : String(err);
            sendResponse({
              action: "AI_SUGGEST_RESULT",
              suggestions: "",
              error: errorMsg,
            } satisfies ExtensionMessage);
          });
        return true;
      }
    }
  },
);

async function handleAiSuggest(
  elementInfo: string,
  patternNames: string[],
): Promise<string> {
  const result = await chrome.storage.sync.get("apiKey");
  const apiKey = result.apiKey as string | undefined;

  if (!apiKey) {
    return "No API key configured. Set one in the DevTools panel settings.";
  }

  const prompt = `You are a CSS animation expert. Given the following element information and available animation patterns, suggest the best animations to apply.

Element info:
${elementInfo}

Available patterns:
${patternNames.join(", ")}

Provide 2-3 suggestions with reasoning and CSS snippets.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error ${response.status}: ${text}`);
  }

  const data = (await response.json()) as {
    content: Array<{ type: string; text: string }>;
  };
  return data.content[0]?.text ?? "No response generated.";
}
