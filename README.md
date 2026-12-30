# Our Little Winter Fairytale — Revision 9

A responsive Christmas/New Year gift website for Aruushka. The project uses semantic HTML, CSS and vanilla JavaScript; it does not require npm, a bundler or a build step.

## Run locally
1. Extract the ZIP archive.
2. Open the `OUR-LITTLE-WINTER-FAIRYTALE-REVISION-9` folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension.

You can also open `index.html` directly in a modern browser. Live Server is recommended for a smoother local workflow.

## Changes in Revision 9
- Added the supplied violet starry-sky artwork to the circular medallion in “Под одним небом”, with a soft gold rim, glow and gentle entrance animation. The original constellation details remain layered around it.
- Added one cut-out evergreen sprig and one emerald heart ornament around the Nutcracker in the wishes section. The composition is intentionally asymmetric, with separate scales and slow independent motion.
- Added the supplied corgi illustration to the opened “Ёлка желаний” story, next to the Christmas tree. The dog appears once, in the wish-tree scene, rather than being duplicated beside the Nutcracker.
- Removed the date from the opening cover and removed the stray pinecone decoration beside the tree.
- Removed the New Year countdown and replaced it with a quiet “THE NEW YEAR IS HERE · 2027” greeting.
- Kept the falling snow running from the first frame of the opening cover and throughout the site, including when the browser requests reduced motion. Snow remains on a transparent, non-interactive canvas and does not block controls.
- Preserved the existing page architecture, music, snow globe interaction, letters, wish form, responsive layouts and finale fireworks.

## Music
The site uses the same Tchaikovsky recording, “Dance of the Sugar Plum Fairy” from *The Nutcracker*, loaded from Wikimedia Commons. Internet access is required for the audio. Playback begins after the cover button is pressed because browsers require a user gesture before playing audio.

## Main files
- `index.html` — page structure and section markup
- `styles.css` — design system, layout, animation and responsive rules
- `app.js` — snow, globe interaction, envelope interaction, music, modals, wishes and fireworks
- `content.js` — story and letter copy
- `assets/` — local illustrations and decorative artwork

All images used by the page are stored in `assets/`; the layout does not depend on Pinterest or other external image URLs. External font and audio requests need an internet connection.


## REVISION 10 — focused placement corrections
- The “Под одним небом” artwork is now shown inside the opened story panel, with a subtle constellation overlay.
- The “Ёлка желаний” panel contains only the Christmas tree.
- The corgi appears only in the opened “Оставь желание среди звёзд” panel, beside the wish form.
