# My Journey 2026

An animated React and Tailwind CSS version of the PowerPoint presentation.

**To present:** double-click `Sirisha - My Journey 2026.html`. It is one self-contained file and works offline.

| Key | Action |
| --- | --- |
| → / Space / Page Down | Next slide |
| ← / Page Up | Previous slide |
| F | Full screen |
| O | All slides |
| N | Speaker notes (shown on the same screen) |
| Home / End | First / last slide |

## Editing

Needs Node.js 22 or later.

```
npm install
npm run dev
```

- `src/data.js`: project slides (text, links, screenshots)
- `src/stages.jsx`: the five journey stages (slide 2 and the marker at the foot of each slide)
- `src/slides/Story.jsx`: all other slides
- `src/slides/index.jsx`: slide order and speaker notes
- `src/Background.jsx`: animated backgrounds (each project's colours are in `src/data.js`)
- `src/motion.jsx`: shared animations

`npm run build` writes the finished presentation to `dist/index.html`. Copy it over the file above to update it.
