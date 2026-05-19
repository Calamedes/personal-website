# Personal Site — Calamedes

Static single-page site. No build step. Drop these files into the root of
your `personal-website` repo (or a subdirectory if you prefer) and GitHub
Pages will serve them as-is.

## Files

| File              | Purpose                                                                      |
| ----------------- | ---------------------------------------------------------------------------- |
| `index.html`      | Entry point — loads React + Babel, mounts the app                            |
| `directions.css`  | All styling (Codex dark + Field Notes light themes, layout, type)            |
| `page.jsx`        | React components for the page (Nav, Hero, ParallelLog, Craft, Projects, etc) |
| `content.js`      | All site content — edit this to change copy, add writing, update experience  |
| `tweaks-panel.jsx`| Tweaks panel scaffolding (only visible when running in an editor)            |

## Updating content

Open `content.js`. Each block (`intro`, `skills`, `frameworks`, `experience`,
`writing`, `projects`) is a plain JS array or object. Add a new Medium piece
by prepending an object to the `writing` array; add a job by prepending to
`experience`. Newest-first sort order is just array order.

## Themes

Codex (dark) is the default. The sun/moon toggle in the top-right of the
nav swaps to Field Notes (light) live. Both themes are defined in
`directions.css` and gated by class on the wrapping `<div className="dir
dir-codex">` element — flip the class, the whole site reskins.

## Deploying to GitHub Pages

```sh
# from inside your personal-website repo
cp -R /path/to/build/* .
git add -A
git commit -m "Redesign — Codex / Field Notes"
git push
```

That's it. Pages will redeploy in a minute or two.

## Notes

- JSX is transpiled in the browser by Babel Standalone — no Node/build chain
  required. Slower first paint than a precompiled bundle but trivial to host
  and edit. If you want to optimize later, swap Babel for Vite or esbuild and
  ship pre-compiled JS.
- The `mailto:` link is removed from the visible footer; if you want to add
  email back, edit the `Footer` component in `page.jsx`.
- Speaker-notes / Tweaks panel infrastructure is included but inert without
  a host editor present.
