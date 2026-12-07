# Chalkboard Draft

A quiet, tactile browser tool for drafting and spacing wooden A-frame chalkboard signs with chalk dust, morning light, and a small green glass marble in the corner.

**Live site (once published):** https://calliedaduck.github.io/callie-chalkboard-draft/

## Features

- **Live Chalk Lettering:** Edit multi-line sign text and see it rendered immediately on the slate.
- **Alignment & Spacing:** Switch between left, center, and right alignment, and adjust chalk thickness and line spacing.
- **Atmosphere Controls:** Dial in chalk dust intensity and morning light angle.
- **Local Persistence:** Automatically saves your current draft and slider settings to `localStorage`.
- **PNG Export:** Download a clean PNG snapshot of the wooden A-frame chalkboard, complete with chalk stick and green glass marble.

## Usage

No build step or dependencies required. Open `index.html` directly in any modern browser, or serve the folder with any static file server.

## Files

- `index.html` — Page structure, A-frame chalkboard markup, and drafting controls.
- `styles.css` — Wooden frame, slate texture, chalk ledge, green glass marble, and morning light styling.
- `app.js` — Interactive controls, `localStorage` persistence, and canvas-based PNG export.
