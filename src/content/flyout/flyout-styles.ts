export const FLYOUT_CSS = `
  :host {
    all: initial;
    position: absolute;
    z-index: 2147483647;
    font-family: "SF Mono", "Cascadia Code", "Fira Code", monospace;
    font-size: 12px;
    color: #e0e0e0;
    pointer-events: auto;
  }

  .flyout {
    background: #1a1025;
    border: 1px solid #7c3aed;
    border-radius: 8px;
    box-shadow: 0 4px 24px rgba(124, 58, 237, 0.3);
    min-width: 280px;
    max-width: 420px;
    overflow: hidden;
  }

  .titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 10px;
    background: #2d1b69;
    cursor: grab;
    user-select: none;
  }

  .titlebar:active {
    cursor: grabbing;
  }

  .titlebar-text {
    font-size: 11px;
    font-weight: 600;
    color: #c084fc;
  }

  .close-btn {
    background: none;
    border: none;
    color: #888;
    font-size: 16px;
    cursor: pointer;
    padding: 0 4px;
    line-height: 1;
  }

  .close-btn:hover {
    color: #e0e0e0;
  }

  .property-list {
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .property-item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .property-item input[type="checkbox"] {
    accent-color: #7c3aed;
    width: 14px;
    height: 14px;
    cursor: pointer;
  }

  .property-item label {
    cursor: pointer;
    font-size: 12px;
  }

  .output-section {
    border-top: 1px solid #3b2280;
    padding: 8px 10px;
  }

  .output-box {
    background: #0d0a14;
    border: 1px solid #3b2280;
    border-radius: 4px;
    padding: 8px;
    max-height: 300px;
    overflow-y: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: inherit;
    font-size: 11px;
    color: #c4b5fd;
    margin: 0;
  }

  .output-box::-webkit-scrollbar {
    width: 6px;
  }

  .output-box::-webkit-scrollbar-track {
    background: #1a1025;
  }

  .output-box::-webkit-scrollbar-thumb {
    background: #3b2280;
    border-radius: 3px;
  }

  .tag-name {
    color: #a78bfa;
  }
`;
