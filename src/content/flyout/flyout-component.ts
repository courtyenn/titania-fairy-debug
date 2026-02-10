import type { InspectableProperty, InspectedValues } from "../../types/inspector.ts";

const ALL_PROPERTIES: InspectableProperty[] = [
  "x",
  "y",
  "width",
  "height",
  "animations",
];

export function createFlyoutContent(
  container: HTMLElement,
  element: Element,
  values: InspectedValues,
  onClose: () => void,
): void {
  const tagDisplay = element.tagName.toLowerCase() +
    (element.id ? `#${element.id}` : "") +
    (element.className && typeof element.className === "string"
      ? `.${element.className.trim().split(/\s+/).join(".")}`
      : "");

  container.innerHTML = `
    <div class="flyout">
      <div class="titlebar" data-drag-handle>
        <span class="titlebar-text">
          <span class="tag-name">&lt;${tagDisplay}&gt;</span>
        </span>
        <button class="close-btn" title="Close">&times;</button>
      </div>
      <div class="property-list">
        ${ALL_PROPERTIES.map(
          (prop) => `
          <div class="property-item">
            <input type="checkbox" id="prop-${prop}" value="${prop}" checked>
            <label for="prop-${prop}">${prop}</label>
          </div>
        `,
        ).join("")}
      </div>
      <div class="output-section">
        <pre class="output-box"></pre>
      </div>
    </div>
  `;

  const closeBtn = container.querySelector(".close-btn") as HTMLButtonElement;
  closeBtn.addEventListener("click", onClose);

  const checkboxes = container.querySelectorAll<HTMLInputElement>(
    'input[type="checkbox"]',
  );
  const outputBox = container.querySelector(".output-box") as HTMLPreElement;

  function updateOutput(): void {
    const selected: InspectableProperty[] = [];
    checkboxes.forEach((cb) => {
      if (cb.checked) selected.push(cb.value as InspectableProperty);
    });
    outputBox.textContent = formatOutput(values, selected);
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", updateOutput));
  updateOutput();
}

function formatOutput(
  values: InspectedValues,
  selected: InspectableProperty[],
): string {
  const result: Record<string, unknown> = {};

  for (const prop of selected) {
    if (prop === "animations") {
      result.animations =
        values.animations.length > 0
          ? values.animations.map((a) => ({
              name: a.name,
              duration: a.duration,
              timing: a.timingFunction,
              delay: a.delay,
              iterations: a.iterationCount,
              direction: a.direction,
              fill: a.fillMode,
              state: a.playState,
              keyframes: a.keyframeRules,
            }))
          : "none";
    } else {
      result[prop] = values[prop];
    }
  }

  return JSON.stringify(result, null, 2);
}
