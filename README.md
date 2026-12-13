# .rafgl portfolio

Static portfolio site served by GitHub Pages from the `main` branch. No build step is needed to publish: GitHub Pages serves the files as they are.

## Structure

- `index.html` – page markup
- `src/script.js` – interactions, translations (en / es) and project texts
- `src/crt.js` – CRT look: WebGL renderer for the background videos (fish-eye, tube corners, vignette, RGB fringe) and `initUiCurve`, which bends the interface layer with the same formula (SVG displacement filter, desktop Chromium and Firefox; add `?curva` to the address to force it anywhere, with a frame-rate readout); plain video / flat interface as fallbacks
- `src/data.js` – project galleries, years, tools, Behance links and client list
- `src/style.css` – custom styles: motion and CRT variables, layers, hover effects, cursor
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
| fadeOut | .47,0,.745,.715 | opacity of things leaving (holds, then fades) |

Durations: fast 0.4s, base 0.6s, exit 0.7s, slow 1.1s. Entrances use `arrive()` and exits `leave()` in `src/script.js`, so both speak the same language: exits are a little shorter, staggered too, and leave in reverse order. The five panels loop endlessly (after `.worked for` comes the home panel). Text marked `data-split` is revealed line by line; elements marked `data-reveal` fade and rise in.

## CRT look

Backgrounds (`#bg-stage`) and interface (`#ui-layer`) are separate layers so each can be curved once. Curvature is `CURVE` in `src/script.js` (0.05 desktop, 0.04 mobile), shared by video and interface. CSS variables at the top of `src/style.css` set the rest: `--veil` (darkness over the videos), `--scanline` (over the whole screen), `--phosphor` (glow around interface text), `--text-shade`, `--tube-radius`, `--tube-edge`. Hover is "inverse video": a cream block with scanlines and dark text.

## Rebuilding the Tailwind CSS

Only needed after adding Tailwind classes that were not used before:

```
npx tailwindcss@3.4.17 -i src/tailwind.input.css -o src/tailwind.css --minify
```

## Adding a project

1. Put its images in `assets/<name>/<name>-1.webp`, `-2.webp`… (1920×1080, WebP quality ~86).
2. Add an entry to `PROJECTS` in `src/data.js`.
3. Add its `title`, `subtitle` and `desc` in both languages in `src/script.js`.
