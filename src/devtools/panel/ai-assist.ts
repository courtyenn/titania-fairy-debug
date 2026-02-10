import type { ExtensionMessage } from "../../types/messages.ts";
import { ANIMATION_PATTERNS } from "./animation-library.ts";

export function initAiAssist(
  suggestBtn: HTMLButtonElement,
  elementInfoInput: HTMLTextAreaElement,
  outputEl: HTMLElement,
): void {
  suggestBtn.addEventListener("click", () => {
    const elementInfo = elementInfoInput.value.trim();
    if (!elementInfo) {
      outputEl.textContent = "Please paste element info first.";
      outputEl.className = "ai-output error";
      return;
    }

    outputEl.textContent = "Requesting AI suggestions...";
    outputEl.className = "ai-output loading";
    suggestBtn.disabled = true;

    const message: ExtensionMessage = {
      action: "AI_SUGGEST",
      elementInfo,
      patternNames: ANIMATION_PATTERNS.map((p) => p.name),
    };

    chrome.runtime.sendMessage(
      message,
      (response: ExtensionMessage | undefined) => {
        suggestBtn.disabled = false;

        if (chrome.runtime.lastError) {
          outputEl.textContent = `Error: ${chrome.runtime.lastError.message}`;
          outputEl.className = "ai-output error";
          return;
        }

        if (response && response.action === "AI_SUGGEST_RESULT") {
          if (response.error) {
            outputEl.textContent = `Error: ${response.error}`;
            outputEl.className = "ai-output error";
          } else {
            outputEl.textContent = response.suggestions;
            outputEl.className = "ai-output";
          }
        }
      },
    );
  });
}
