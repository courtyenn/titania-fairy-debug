# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Chrome Extension (Manifest V3) built with TypeScript and [Bun](https://bun.sh). Features an Element Debug Inspector with click-to-inspect flyout and an AI Animation Assist DevTools panel.

## Commands

- **Install dependencies:** `bun install`
- **Build extension:** `bun run build` (outputs to `dist/`)
- **Type check:** `bun run typecheck`
- **Clean build:** `bun run clean`

## Loading the Extension

1. Run `bun run build`
2. Open Chrome → `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" → select the `dist/` directory

## Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript (strict mode, ESNext target, bundler module resolution)
- **Package manager:** Bun (uses `bun.lockb`)
- **Extension:** Chrome Manifest V3, Shadow DOM flyout, Web Animations API

## Architecture

- `src/background/` — Service worker: message routing, per-tab debug state, AI API proxy
- `src/content/` — Content script: overlay cursor, click capture, property inspector, Shadow DOM flyout with drag
- `src/popup/` — Toolbar popup: debug mode toggle button
- `src/devtools/` — DevTools panel: animation pattern library (~28 built-in patterns), AI animation suggestions
- `src/types/` — Shared TypeScript types for messages, inspector data, animation patterns
- `static/` — Manifest, icons
- `build.ts` — Multi-entrypoint Bun build script
