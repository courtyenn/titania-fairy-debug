import { FLYOUT_CSS } from "./flyout-styles.ts";
import { createFlyoutContent } from "./flyout-component.ts";
import { initDrag } from "../drag-manager.ts";
import type { InspectedValues } from "../../types/inspector.ts";

let hostEl: HTMLDivElement | null = null;
let shadowRoot: ShadowRoot | null = null;

export function showFlyout(
  element: Element,
  values: InspectedValues,
  cursorX: number,
  cursorY: number,
): void {
  removeFlyout();

  hostEl = document.createElement("div");
  hostEl.setAttribute("data-fairy-debug-flyout", "");
  hostEl.style.position = "absolute";
  hostEl.style.left = `${cursorX + window.scrollX + 12}px`;
  hostEl.style.top = `${cursorY + window.scrollY}px`;
  hostEl.style.zIndex = "2147483647";

  shadowRoot = hostEl.attachShadow({ mode: "closed" });

  const style = document.createElement("style");
  style.textContent = FLYOUT_CSS;
  shadowRoot.appendChild(style);

  const container = document.createElement("div");
  shadowRoot.appendChild(container);

  createFlyoutContent(container, element, values, removeFlyout);

  document.body.appendChild(hostEl);

  // Clamp to viewport
  requestAnimationFrame(() => {
    if (!hostEl) return;
    const flyoutRect = hostEl.getBoundingClientRect();

    if (flyoutRect.right > window.innerWidth) {
      hostEl.style.left = `${cursorX + window.scrollX - flyoutRect.width - 12}px`;
    }
    if (flyoutRect.bottom > window.innerHeight + window.scrollY) {
      hostEl.style.top = `${window.innerHeight + window.scrollY - flyoutRect.height - 12}px`;
    }
  });

  // Set up drag
  const handle = shadowRoot.querySelector("[data-drag-handle]") as HTMLElement | null;
  if (handle && hostEl) {
    initDrag(handle, hostEl);
  }
}

export function removeFlyout(): void {
  if (hostEl) {
    hostEl.remove();
    hostEl = null;
    shadowRoot = null;
  }
}
