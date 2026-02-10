import type { AnimationCategory } from "../../types/animation.ts";
import {
  ALL_CATEGORIES,
  getPatternsByCategory,
} from "./animation-library.ts";
import { initAiAssist } from "./ai-assist.ts";

// Elements
const categoryFilters = document.getElementById("category-filters") as HTMLElement;
const patternGrid = document.getElementById("pattern-grid") as HTMLElement;
const settingsBtn = document.getElementById("settings-btn") as HTMLButtonElement;
const settingsPanel = document.getElementById("settings-panel") as HTMLElement;
const apiKeyInput = document.getElementById("api-key-input") as HTMLInputElement;
const saveKeyBtn = document.getElementById("save-key-btn") as HTMLButtonElement;
const suggestBtn = document.getElementById("suggest-btn") as HTMLButtonElement;
const elementInfoInput = document.getElementById("element-info") as HTMLTextAreaElement;
const aiOutput = document.getElementById("ai-output") as HTMLElement;

let activeCategory: AnimationCategory | null = null;

// Category filters
function renderCategories(): void {
  const allChip = document.createElement("button");
  allChip.className = `category-chip${activeCategory === null ? " active" : ""}`;
  allChip.textContent = "All";
  allChip.addEventListener("click", () => {
    activeCategory = null;
    renderCategories();
    renderPatterns();
  });
  categoryFilters.innerHTML = "";
  categoryFilters.appendChild(allChip);

  for (const cat of ALL_CATEGORIES) {
    const chip = document.createElement("button");
    chip.className = `category-chip${activeCategory === cat ? " active" : ""}`;
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderPatterns();
    });
    categoryFilters.appendChild(chip);
  }
}

function renderPatterns(): void {
  const patterns = getPatternsByCategory(activeCategory);
  patternGrid.innerHTML = "";

  for (const pattern of patterns) {
    const card = document.createElement("div");
    card.className = "pattern-card";
    card.innerHTML = `
      <div class="preview-box" data-pattern="${pattern.name}"></div>
      <div class="name">${pattern.name}</div>
      <div class="desc">${pattern.description}</div>
      <div class="meta">${pattern.duration} · ${pattern.timingFunction}</div>
    `;

    const previewBox = card.querySelector(".preview-box") as HTMLElement;
    card.addEventListener("mouseenter", () => {
      previewBox.style.animation = `preview-${pattern.name} ${pattern.duration} ${pattern.timingFunction}`;
      // Inject keyframes dynamically
      let styleEl = document.getElementById(`style-${pattern.name}`);
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = `style-${pattern.name}`;
        styleEl.textContent = `@keyframes preview-${pattern.name} { ${pattern.keyframes} }`;
        document.head.appendChild(styleEl);
      }
    });

    card.addEventListener("mouseleave", () => {
      previewBox.style.animation = "";
    });

    patternGrid.appendChild(card);
  }
}

// Settings
settingsBtn.addEventListener("click", () => {
  settingsPanel.classList.toggle("hidden");
  if (!settingsPanel.classList.contains("hidden")) {
    chrome.storage.sync.get("apiKey", (result) => {
      if (result.apiKey) {
        apiKeyInput.value = result.apiKey as string;
      }
    });
  }
});

saveKeyBtn.addEventListener("click", () => {
  const key = apiKeyInput.value.trim();
  chrome.storage.sync.set({ apiKey: key }, () => {
    saveKeyBtn.textContent = "Saved!";
    setTimeout(() => {
      saveKeyBtn.textContent = "Save Key";
    }, 1500);
  });
});

// Init
renderCategories();
renderPatterns();
initAiAssist(suggestBtn, elementInfoInput, aiOutput);
