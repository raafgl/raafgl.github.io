# .rafgl portfolio

Static portfolio site served by GitHub Pages from the `main` branch. No build step is needed to publish: GitHub Pages serves the files as they are.

## Structure

- `index.html` – page markup
- `src/script.js` – interactions, translations (en / es) and project texts
- `src/data.js` – project galleries, years, tools, Behance links and client list
- `src/style.css` – custom styles (scroll snap, scanlines, spotlight, cursor)
- `src/tailwind.css` – compiled Tailwind utilities (generated, do not edit by hand)
- `src/vendor/` – GSAP 3.15.0 with Observer, CustomEase and SplitText (self-hosted, no CDN)
- `assets/` – background videos (`.webm`), project images (`.webp`), favicon

## Motion system

All animation uses a small set of named curves and durations, defined twice so CSS and JS stay in step: as CSS variables at the top of `src/style.css` and as `CustomEase` curves at the top of `src/script.js`.

| Name | Curve | Used for |
|---|---|---|
| page | .645,.045,.355,1 | panel wipes, things leaving |
| reveal | .22,1,.36,1 | text lines and items arriving |
| hoverIn / hoverOut | .65,.05,.36,1 / .23,1,.32,1 | hover enter / leave |
| fade | .215,.61,.355,1 | opacity and colour |

Durations: fast 0.4s, base 0.6s, slow 1.1s. The five panels loop endlessly (after `.worked for` comes the home panel). Text marked `data-split` is revealed line by line; elements marked `data-reveal` fade and rise in.

## Rebuilding the Tailwind CSS

Only needed after adding Tailwind classes that were not used before:

```
npx tailwindcss@3.4.17 -i src/tailwind.input.css -o src/tailwind.css --minify
```

## Adding a project

1. Put its images in `assets/<name>/<name>-1.webp`, `-2.webp`… (1280×720).
2. Add an entry to `PROJECTS` in `src/data.js`.
3. Add its `title`, `subtitle` and `desc` in both languages in `src/script.js`.
