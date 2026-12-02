# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A beginner's static HTML practice site. There is no build system, package manager, test suite, or linter, and the folder is not a git repository. Each page is a standalone `.html` file opened directly in a browser (double-click, or F5 to reload after saving).

Pages:
- `index.html`: the user's first simple web page.
- `learn-html.html`: an HTML tutorial for a complete beginner, showing each code sample next to its rendered result.
- `airport-words.html`: an English airport vocabulary list (English / Korean meaning / Korean pronunciation tables).

## Conventions

- **Styling lives in one shared `style.css`.** All three pages link it. The pages started as CSS-free; the user later asked to make them look nice. Put styles in `style.css` rather than inline `style` attributes, so the pages stay consistent. Each page also has the same top `<nav>` menu, so add new pages to all of them.
- **Dark/light mode.** Colors in `style.css` are CSS variables defined twice: `:root` (light) and `:root[data-theme="dark"]`. Use the variables, never hardcoded colors, in new rules. The top-right switch is built and wired by `theme.js` (loaded in each page's `<head>`, so it applies the theme before first paint); it saves the choice in `localStorage` and falls back to the OS setting. New pages must include both `style.css` and `theme.js`.
- **No other JavaScript or external dependencies** (no web fonts or CDNs either). Pages are self-contained and must work offline, since they may be opened on a phone or without network access.
- **Korean-language content.** Pages use `<html lang="ko">` and `<meta charset="UTF-8">`; keep both so Korean text renders correctly.
- **The user is an HTML beginner.** Keep markup simple and explanations in Korean.
- In `learn-html.html`, code samples are shown inside `<pre>` with tags escaped as `&lt;` / `&gt;`. Escape any new samples the same way, otherwise the browser renders them as real tags.
- Pages are standalone: each is one file, with no shared header, layout, or includes. In-page navigation uses `id` anchors and `<a href="#id">` links.
