# My Journey 2026

An animated React and Tailwind CSS version of the PowerPoint presentation.

**To present:** double-click `Sirisha - My Journey 2026.html`. It is one self-contained file and works offline.

| Key | Action |
| --- | --- |
| → / Space / Page Down | Next slide |
| ← / Page Up | Previous slide |
| F | Full screen |
| O | All slides |
| T | Change theme: Sunrise or Midnight Aurora |
| M | Animations on / off |
| N | Speaker notes (shown on the same screen) |
| Home / End | First / last slide (the Start button, or your name at the bottom left, also goes to the first) |

## Editing

Needs Node.js 22 or later.

```
npm install
npm run dev
```

- `src/data.js`: all text, dates, projects, links and slide order. Set `SHOW_LINKS` to `false` to hide website links.
- `src/slides/`: slide layouts
- `src/components.jsx`: shared parts (browser frame, status label, headings, journey marker)
- `src/Landscape.jsx`: the Sunrise theme's background. `src/Aurora.jsx`: the Midnight Aurora theme's background
- `src/motion.jsx`: shared animations
- `src/index.css`: colours and font

`npm run build` writes the finished presentation to `dist/index.html`. Copy it over the file above to update it.
