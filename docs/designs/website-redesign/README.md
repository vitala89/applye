# Website redesign and a quieter design system

- **Status:** proposed, waiting for maintainer approval. No production code is changed by this revision.
- **Request:** redesign applye.dev on the Applye design system, make buttons and backgrounds stop glowing, and avoid the look of a generic AI-made page.
- **Prototype:** [`prototype/index.html`](prototype/index.html). Open it in a browser. The bar at the bottom switches between the proposed and the current palette, and between dark and light. That bar is part of the prototype, not of the site.
- **Reading chosen:** "our site" is `apps/web`. The palette change is made in the design system, so the desktop app gets it too.

Canon this builds on: [design system](../../../design-system/MASTER.md), [architecture](../../architecture.md), [code quality](../../governance/CODE_QUALITY.md), [website plan](../../design/WEBSITE_PLAN.md).

## What is wrong today

1. `--glow-accent` puts a 20px indigo blur around highlighted cards, on the site and in desktop onboarding and profile.
2. `--indigo-600` (`#4f5bff`) is close to full saturation. On warm graphite it is the brightest thing on every screen, and the site also uses it for half of the headline, every section label and the icons. `MASTER.md` says the accent is never decoration.
3. The light canvas and its cards are almost pure white.
4. The landing page is built from interchangeable parts: a small capital label above most sections, card grids, an icon row. The product itself is not shown.

## Design system change

Names stay the same, values change. Contrast ratios were calculated from the hex values.

| Token (role)                 | Dark now  | Dark proposed      | Light now | Light proposed |
| ---------------------------- | --------- | ------------------ | --------- | -------------- |
| `--bg-app`                   | `#1c1b19` | `#141413`          | `#fafaf8` | `#ececea`      |
| `--surface-1`                | `#222220` | `#1b1b1a`          | `#ffffff` | `#f5f5f4`      |
| `--surface-sunken`           | `#2e2c26` | `#242422`          | `#f4f4f2` | `#e2e2df`      |
| `--border-subtle`, `default` | `#35332c` | `#2c2b28`          | `#ececee` | `#d6d6d2`      |
| `--text-primary`             | `#f4f2ed` | `#e6e4df` (14.5:1) | `#16161a` | `#1a1a1c`      |
| `--text-secondary`           | `#9a968c` | `#a3a099` (7.1:1)  | `#5a5a63` | `#505057`      |
| `--text-tertiary`            | `#726e64` | `#8d8a83` (5.4:1)  | `#726e64` | `#606066`      |
| `--accent`                   | `#4f5bff` | `#555bb5`          | `#4f5bff` | `#4b51a8`      |
| `--text-accent`              | `#818cf8` | `#a3a7d9` (8.0:1)  | `#4f5bff` | `#454b9e`      |
| `--glow-accent`              | 20px blur | 1px solid line     | 16px blur | 1px solid line |

White on the proposed dark-theme button is 5.9:1; it is 4.9:1 today. Status colours are muted by a similar amount. The web-only contrast overrides in `_base.scss` can then be deleted, because the shared tokens pass by themselves.

`MASTER.md` gains two rules: no blurred accent shadows, and no accent colour in headings or section labels.

## Landing page

The idea comes from the tagline and the logo. The vertical bar in the logo becomes the line between what Applye does and what the person does. It appears once, in the section that explains the product.

1. **Hero.** A sample CV being read: one line rewritten, two gaps underlined, notes in the margin. It replaces the drawn app window.
2. **The line.** One table, Applye on the left and the person on the right. In the "Submit" row the left side does nothing. It replaces the feature cards and the principles row.
3. **Product screens.** Existing captures of the score result and the board.
4. **AI providers, local paperwork, comparison, FAQ, download.** Same facts as today, without cards. The paperwork section shows the real report.

JetBrains Mono, Inter, graphite, indigo and the dark default all stay. The other pages keep their structure and receive the new palette, the header and footer, and removal of the small capital labels.

## Boundaries

`apps/web` keeps importing only `ui`, `i18n` and `core`. There are no new routes, dependencies, data flows, analytics events or storage. The site's messages stay in `apps/web/src/app/i18n/messages`.

```mermaid
flowchart LR
    MASTER["design-system/MASTER.md (rules)"] --> TOKENS["libs/ui/tokens.css (values)"]
    TOKENS --> WEB["apps/web styles"]
    TOKENS --> DESKTOP["apps/desktop styles"]
    MSG["apps/web messages, 6 locales"] --> LANDING["landing.html"]
    WEB --> LANDING
```

## Plan

| Slice | Scope                                                                 | Depends on |
| ----- | --------------------------------------------------------------------- | ---------- |
| 1     | Tokens, `MASTER.md` rules, desktop check in both themes               | Approval   |
| 2     | Landing page, header, footer, copy in six locales                     | Slice 1    |
| 3     | Docs, methodology, compare, changelog and the remaining pages         | Slice 2    |
| 4     | New app captures, social image and press kit with the quieter palette | Slice 1    |

Slice 4 needs the desktop app running on the maintainer's machine. Until then the captures on the site still show the old button colour in places. The maintainer approves the design and each pull request.

**Risks.** The desktop app changes its look together with the site; slice 1 is a separate pull request so it can be reverted alone. German and Polish headings are longer than English; the prototype only proves English, so slice 2 checks all six locales. The new landing copy needs a native read in each language.

**Alternatives.** Quieting only the website was rejected because the two products would drift apart. Changing the brand hue or typefaces was rejected because the complaint is about intensity, not identity.

## Accessibility and verification

Target is WCAG 2.2 AA.

- Text contrast at least 4.5:1 in both themes, measured on the built site.
- The line is a real table with column headers, so its meaning does not depend on position or colour.
- The hero CV has one text alternative; the notes do not carry information found nowhere else.
- Visible keyboard focus, FAQ usable by keyboard, forced-colors outline kept.
- No sideways page scroll at 320, 375, 820 and 1440px in all six locales.
- Checks: `nx lint`, `nx test` and `nx build` for `web`; `ui` and `desktop` lint, tests and build for slice 1; the `quality:*` scripts; `format:check`; the impeccable detector on changed styles. Manual: screen reader pass on the landing page.

## Approval record

| Revision      | Decision | By  | Date |
| ------------- | -------- | --- | ---- |
| This revision | Pending  |     |      |
