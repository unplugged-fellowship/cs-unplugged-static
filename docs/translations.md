# Translations

Every route is built once per locale (`LOCALES` in `src/lib/content.ts`), at the
Django site's URL prefixes (`/de/`, `/zh-hans/`); the content directories keep
Crowdin's names (`zh_Hans`).

- Content text is the locale's copy of the English file. Where a locale has
  none, the page shows the English under a notice, marked `lang="en"`, names the
  English page as its canonical URL and stays out of that language's search
  index. A translated YAML file is read over the English one, entry by entry, so
  a translation that predates an entry still loads.
- Interface strings go through `t(locale, msgid)` (`src/lib/i18n.ts`), which
  reads the gettext catalogues in `src/locale/`. The key is the English msgid,
  as on the Django site, so upstream's translations carry over; `ALIASES`
  (`src/lib/msgids.ts`) maps this site's wording to upstream's where the two
  differ only slightly. A string with no translation stays English.
- `pnpm run i18n:extract` writes the English catalogue from the msgids the code
  uses, and `pnpm run check` fails when it is out of date. Where `t()` takes a
  variable, mark the strings it can be with `msg()`.
- Upstream's general pages were templates, so their translations are in the
  catalogues; the port rebuilds each locale's copy of them from the English MDX,
  paragraph by paragraph.
- The printable PDFs and the at-a-distance slides are English in every locale.

## Crowdin

The CS Unplugged translators work in
[its Crowdin project](https://crowdin.com/project/cs-unplugged). This repository
is ready to sync with it: `crowdin.yml` maps the English files (the content MDX
and YAML, and the English catalogue) to each language's directory, and
`.github/workflows/crowdin.yml` syncs nightly: it uploads the English, then
opens one pull request with every language's approved translations.

Until a Crowdin project manager switches the project over, translations happen
in the Django repository and this workflow does nothing. To switch over, once:

1. Set the workflow's variable and secret (its header lists them).
2. Upload this repository's sources and the existing translations, so they are
   attached to the new files rather than only suggested by translation memory:
   `crowdin upload sources && crowdin upload translations --auto-approve-imported`
   (the [Crowdin CLI](https://crowdin.github.io/crowdin-cli/), with the same two
   values in the environment).
3. Check a few MDX files in Crowdin's editor: components (`<Panel>`, `<Figure>`)
   should show as tags, not text to translate.
4. Delete the Django repository's files from the Crowdin project, or stop its
   sync, so the two don't both upload sources.

The translations here come from the Django repository:

```bash
pnpm run port:translations <path to the original repository>/csunplugged
```

`scripts/port-translations.ts` replaces every locale directory under
`src/content/` and `src/locale/` from upstream; once Crowdin syncs here, don't
run it again.
