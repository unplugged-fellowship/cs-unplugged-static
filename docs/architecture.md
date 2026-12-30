# How the site fits together

- `src/content/` keeps the Django site's layout: `structure/` is the
  language-neutral YAML (which lessons a topic has, their outcomes, their test
  cases) and `en/` is the text. A translation is the same tree under its own
  locale directory; text that is missing falls back to English.
  `src/lib/content.ts` joins the two.
- The text is MDX. The verto tags of the Django site (such as `{panel}` and
  `{video}`) are components in `src/components/verto/`.
- Every page keeps the URL it had on the Django site. `public/_redirects` holds
  the server-side redirects: addresses with no language, URLs that were already
  deprecated, and Scratch-only lessons, which have no code editor page.
- A missing page gets its language's 404 page (`src/components/NotFound.astro`).
- Programming challenges run in the browser. `src/lib/runner/` loads
  [Pyodide](https://pyodide.org) in a Web Worker, served from this site's own
  origin, and stops an infinite loop by terminating the worker. Attempts are
  kept in the browser's `localStorage`.
- A challenge is attempted as typed Python or as blocks. The block-based editor
  is [Blockly](https://developers.google.com/blockly) with the Django site's
  Scratch-style blocks, kept as upstream wrote them in `src/vendor/blockly/`;
  the blocks generate Python for the same runner.
- Every lesson, whichever section it is in, is described the same way by
  `src/lib/lessons.ts` and shown by `src/components/LessonMeta.astro`, whose
  values are also the search filters. The details that the Django site did not
  record for the at-home and at-a-distance lessons are in
  `src/content/structure/lesson-metadata.yaml`.
- Search is [Pagefind](https://pagefind.app), with a content-type filter, at
  `/<locale>/search/`. Pagefind indexes each language separately, by the page's
  `lang`.
