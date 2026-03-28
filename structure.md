# Project Structure

D3-giveaway-picker/

- index.html
  - Single-page UI that loads D3 and the app script.
- src/
  - main.js — application logic: holds the people array, handles the pick button, uses D3 to render the list and animate the selected person.
  - styles.css — styling for the page and visual highlights.
- assets/
  - Optional folder for images or additional data files.
- Readme.md — project README with setup and usage instructions.
- structure.md — this file, describing the project layout.
- package.json (optional) — for tooling or local dev server scripts.

Planned behavior for files:

- `index.html` will include D3 via CDN and mount a simple list of names plus a "Pick" button.
- `src/main.js` will export or immediately run code that:
  1. Defines a sample `people` array.
  2. Renders the list with D3.
  3. On button click, selects a random index and visually highlights it (with an animation).
- `src/styles.css` will include styles for the list and selected state.

This structure keeps the app simple and deployable as a static website.
