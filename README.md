# CS Unplugged: static port

This is an experimental port of the
[CS Unplugged website](https://www.csunplugged.org) to a static site. The
lessons, activities, illustrations, translations and the original website are
the work of the CS Unplugged team at the
[University of Canterbury](https://www.canterbury.ac.nz/), New Zealand, and
their contributors. Their source is
[unplugged-fellowship/cs-unplugged](https://github.com/unplugged-fellowship/cs-unplugged).

The port serves the same content, at the same addresses, from files built ahead
of time instead of from a Django server and database. It is built with
[Astro](https://astro.build) and
[astro-theme-university](https://github.com/ANUcybernetics/astro-theme-university).
It covers the topics, the at-home activities, the at-a-distance lessons and
their slide decks, and the general pages, in the original site's languages:
English, German, Spanish, French, te reo Māori and simplified Chinese.

## Credits

CS Unplugged was founded by Tim Bell, Ian Witten and Michael Fellows. The
[people page](https://www.csunplugged.org/en/people/) names the writers,
illustrators, developers and translators who made the material and the website,
and
[the original repository](https://github.com/unplugged-fellowship/cs-unplugged/graphs/contributors)
has the history of their work, which this repository does not include.

These parts come from that repository:

- all the lesson text, its structure and test cases, and the translations
- the illustrations, photos, logos, slide decks and printables, apart from the
  banner illustrations described below
- the block-based editor's blocks, the decks' speaker notes window and slide
  styles, the print stylesheet, and the rules for checking answers

The port changed these things:

- the text is converted from Markdown with Verto tags to MDX, and the slide
  decks from Django templates to HTML; photos of the at-home steps are scaled
  down
- programs in "Plugging it in" run in the browser, not on a server, and attempts
  are saved in the browser
- the layout, navigation and search are new, as is some interface text
- the at-home and at-a-distance lessons have a duration, age group and topics.
  The original does not give these, so some are estimates that the content team
  has not checked (`src/content/structure/lesson-metadata.yaml`)
- the banner illustrations (`src/assets/img/heroes/`) were generated for the
  port with an AI image model, using the original illustrations as a style
  reference. They are not the work of the CS Unplugged illustrators

Please report problems with the port here, and problems with the lessons or the
live site to
[the original project](https://github.com/unplugged-fellowship/cs-unplugged/issues).

## Setup

Node, pnpm and uv come from `mise.toml` (`mise trust`, `mise install`, then
prefix commands with `mise exec --`).

```bash
pnpm install
pnpm run dev           # dev server (no search index, no redirects)
pnpm run build:local   # production build that serves the printables itself
pnpm run preview       # serve dist/ with Cloudflare's local runtime, on :8787
pnpm run check         # typecheck, lint, format check, tests
```

`pnpm run build` is the deploy build. It needs `PUBLIC_RESOURCE_BASE_URL`, the
public URL of the bucket that holds the printable PDFs.

## Development

`.github/workflows/deploy.yml` checks and builds every push and pull request,
and deploys `main` to Cloudflare (`wrangler.jsonc`). Its header lists the
repository variable and secrets it needs.

## Documentation

- [how the site fits together](docs/architecture.md): the content layout,
  redirects, the code runner, lesson details and search
- [porting content and printables](docs/porting.md): the scripts that bring over
  topics, the at-home and at-a-distance lessons, slides and printable PDFs
- [translations](docs/translations.md): how each language is built, and the
  Crowdin sync

## Licence

The licences are the original project's:

- content is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
  (`LICENCE-CONTENT`), by the University of Canterbury Computer Science
  Education Research Group and the CS Unplugged contributors, with the changes
  listed under [Credits](#credits). The banner illustrations are shared under
  the same licence
- code is [MIT](https://opensource.org/licenses/MIT) (`LICENCE`)
- third-party software, fonts and logos keep their own licences
  (`LICENCE-THIRD-PARTY`)
