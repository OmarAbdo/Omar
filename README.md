# omar-abdo.com

Omar Abdo's site, in English (`/`), German (`/de/`) and Arabic (`/ar/`, right to left). Static
HTML built with Astro and served by Netlify; no client-side JavaScript on content pages.

## Layout

| Path                              | What lives there                                                                                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/lib/`                        | Pure logic: locales, paths, SEO head, JSON-LD, branded types. No Astro, no copy.                                |
| `src/content/`                    | Copy per language (`copy/en.ts`, `de.ts`, `ar.ts`), work and project data, page models.                         |
| `src/components/`, `src/layouts/` | Astro views.                                                                                                    |
| `src/pages/`                      | Routes. `[...locale]` renders each page once per language.                                                      |
| `quality/`                        | The quality gates: custom lint rules, structure and history checks. See [quality/README.md](quality/README.md). |
| `tests/e2e/`                      | Playwright: SEO completeness, links, layout and accessibility for every page in the sitemap.                    |

## Commands

```sh
npm run dev        # local server
npm run build      # static site in dist/
npm run quality    # lint, types, dead code, duplication, structure, unit tests
npm run test:e2e   # after a build: SEO, links, layout, WCAG 2.2 AA
```
