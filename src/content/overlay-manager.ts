const CURSOR_URL = `url("${chrome.runtime.getURL("icons/cursor-debug.svg")}") 16 16, crosshair`;

let clickHandler: ((e: MouseEvent) => void) | null = null;
let keyDownHandler: ((e: KeyboardEvent) => void) | null = null;
let keyUpHandler: ((e: KeyboardEvent) => void) | null = null;
let onElementClick: ((el: Element, x: number, y: number) => void) | null = null;
let inspecting = false;

function activateInspect(): void {
  if (inspecting) return;
  inspecting = true;
  document.documentElement.style.setProperty("cursor", CURSOR_URL, "important");

  clickHandler = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    const target = e.target;
    if (target instanceof Element && onElementClick) {
      onElementClick(target, e.clientX, e.clientY);
    }
  };

  document.addEventListener("click", clickHandler, true);
}

function deactivateInspect(): void {
  if (!inspecting) return;
  inspecting = false;
  document.documentElement.style.removeProperty("cursor");

  if (clickHandler) {
    document.removeEventListener("click", clickHandler, true);
    clickHandler = null;
  }
}

export function enableOverlay(callback: (el: Element, x: number, y: number) => void): void {
  onElementClick = callback;

  keyDownHandler = (e: KeyboardEvent) => {
    if (e.key === "Alt") activateInspect();
  };

  keyUpHandler = (e: KeyboardEvent) => {
    if (e.key === "Alt") deactivateInspect();
  };

  document.addEventListener("keydown", keyDownHandler, true);
  document.addEventListener("keyup", keyUpHandler, true);
}

export function disableOverlay(): void {
  deactivateInspect();

  if (keyDownHandler) {
    document.removeEventListener("keydown", keyDownHandler, true);
    keyDownHandler = null;
  }

  if (keyUpHandler) {
    document.removeEventListener("keyup", keyUpHandler, true);
    keyUpHandler = null;
  }

  onElementClick = null;
}
