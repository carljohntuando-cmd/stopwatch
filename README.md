# Stopwatch

A simple browser-based stopwatch built with HTML, CSS, and JavaScript.

## Overview

This small project implements a stopwatch with start, stop, lap, and reset functionality. It's implemented with plain JavaScript and zero build steps — just open the files in a browser.

## Features

- Start / Stop the timer
- Record laps
- Reset timer and clear laps
- Minimal, responsive UI

## Files

- [index.html](index.html) — Main HTML file
- [script.js](script.js) — Stopwatch logic and event handlers
- [style.css](style.css) — Styling and layout

## Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari)
- No build tools required

## Running locally

Simple option (recommended for quick testing):

1. Open `index.html` directly in your browser by double-clicking the file or using the browser's Open File dialog.

Alternative (serves files over HTTP, avoids some browser file restrictions):

```bash
# using Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Usage

- Click **Start** to begin timing.
- Click **Stop** to pause.
- Click **Lap** to record the current elapsed time (if available in UI).
- Click **Reset** to clear the timer and laps.

Keyboard shortcuts (if implemented in `script.js` — check the file for details):

- Space: Start / Stop
- L: Lap
- R: Reset

If shortcuts aren't available out of the box, they can be added in `script.js`.

## Development notes

- The core logic lives in `script.js`. To modify behavior (time format, precision, lap storage), edit that file.
- Styling is in `style.css`; update colors and layout there.
- The app is intentionally dependency-free to keep it lightweight and easy to port.

## Testing

- Manual testing: verify start/stop/lap/reset behaviors in the browser.
- For automated testing, consider extracting logic from `script.js` into pure functions and adding unit tests (e.g., with Jest) if you plan to expand the project.

## Accessibility

- Ensure buttons have accessible labels (`aria-label`) if you modify the markup.
- Test keyboard interaction and focus order when changing UI structure.





