import type { ExtensionMessage } from "../types/messages.ts";
import { enableOverlay, disableOverlay } from "./overlay-manager.ts";
import { inspectElement } from "./property-inspector.ts";
import { showFlyout, removeFlyout } from "./flyout/flyout-host.ts";

let debugEnabled = false;

function onElementClicked(el: Element, x: number, y: number): void {
  const values = inspectElement(el);
  showFlyout(el, values, x, y);
}

function setDebugMode(enabled: boolean): void {
  debugEnabled = enabled;
  if (enabled) {
    enableOverlay(onElementClicked);
  } else {
    disableOverlay();
    removeFlyout();
  }
}

chrome.runtime.onMessage.addListener((message: ExtensionMessage) => {
  if (message.action === "DEBUG_MODE_STATE") {
    setDebugMode(message.enabled);
  }
});

// Restore state on content script load
chrome.runtime.sendMessage(
  { action: "GET_DEBUG_STATE" } satisfies ExtensionMessage,
  (response: { enabled: boolean } | undefined) => {
    if (chrome.runtime.lastError) return;
    if (response?.enabled) {
      setDebugMode(true);
    }
  },
);
