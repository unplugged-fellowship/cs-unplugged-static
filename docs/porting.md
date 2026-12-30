# Porting content and printables

## Porting a topic

```bash
pnpm run port <path to the original repository>/csunplugged <topic-slug>
```

The script (`scripts/port-topic.ts`) copies the topic's structure YAML and test
cases, converts its Markdown to MDX and copies the images it uses. It stops on
any verto tag it does not know. Re-running it overwrites the topic, so port
first and edit afterwards.

The other sections have their own scripts, run the same way:
`pnpm run port:at-home` and `pnpm run port:at-a-distance`.

## At a distance

```bash
pnpm run port:at-a-distance <path to the original repository>/csunplugged
pnpm run pdfs:at-a-distance   # against `pnpm run preview`; writes out/slides/
```

The port script also converts the reveal.js decks from Django templates to HTML
fragments (`src/content/en/at-a-distance/<lesson>/slides.html`). The slides and
speaker-notes PDFs go to the printables bucket: upload `out/slides/` to
`<bucket>/slides/`.

## Printables

The PDFs are generated offline by the Django site's own generator classes and
served from a bucket. They are not committed or included in the built site.

```bash
uv run scripts/printables/generate.py <path to the original repository>/csunplugged <resource-slug>
```

This writes every option combination to `out/resources/<slug>/`, with the
filenames the Django site used, and records them in `src/data/resources.json`,
which the resource pages are built from. Upload `out/resources/<slug>/` to
`<bucket>/en/<slug>/`.
