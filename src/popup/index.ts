import type { ExtensionMessage } from "../types/messages.ts";

const toggleBtn = document.getElementById("toggle-btn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLParagraphElement;

function updateUI(enabled: boolean): void {
  toggleBtn.textContent = enabled ? "Disable Debug Mode" : "Enable Debug Mode";
  toggleBtn.classList.toggle("active", enabled);
  statusEl.textContent = enabled ? "Active" : "Off";
}

chrome.runtime.sendMessage(
  { action: "GET_DEBUG_STATE" } satisfies ExtensionMessage,
  (response: { enabled: boolean }) => {
    updateUI(response.enabled);
  },
);

toggleBtn.addEventListener("click", () => {
  chrome.runtime.sendMessage(
    { action: "TOGGLE_DEBUG_MODE" } satisfies ExtensionMessage,
    (response: { enabled: boolean }) => {
      updateUI(response.enabled);
    },
  );
});
