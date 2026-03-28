# D3 Giveaway Picker

A small web app that randomly selects a person from an array of people and highlights the selected person using D3.js.

## Features

- Single-page static app
- Click a button to pick a random person from a list
- Simple D3-based visualization/animation to show the pick
- Easy to run locally or deploy as a static site

## Quick Start

1. Clone or copy the project files into a folder.
2. Open `index.html` in your browser, or run a local static server (recommended):

```bash
# using http-server
npx http-server . -c-1
# or using serve
npx serve .
```

3. Click the "Pick" button to select a random person from the built-in list.

## Files

- `index.html` — main page and UI
- `src/main.js` — application logic (uses D3 to render and animate selections)
- `src/styles.css` — basic styling
- `assets/` — optional images or data
- `structure.md` — project structure description

## Notes & Next Steps

- D3.js will be included from a CDN in `index.html` for simplicity.
- Next: implement the `index.html`, `src/main.js`, and `src/styles.css` files.
