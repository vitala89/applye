# Website redesign

- **Status:** revision 2 approved by the maintainer on 2026-12-26. Implementation follows the plan below, one pull request per slice.
- **Request:** redesign applye.dev on the Applye design system, without glowing buttons and backgrounds and without the look of a generic AI-made page. The maintainer then set the direction: the website only for now, the rhythm and smoothness of [heynatively.com](https://heynatively.com/), an already open screen instead of a laptop, our own light background instead of mountain pictures or a globe, our colours, and no added libraries.
- **Prototype:** [`prototype/index.html`](prototype/index.html). Open it in a browser. English only.

Canon this builds on: [design system](../../../design-system/MASTER.md), [architecture](../../architecture.md), [code quality](../../governance/CODE_QUALITY.md), [website plan](../../design/WEBSITE_PLAN.md).

## What is wrong today

1. `--glow-accent` puts a 20px indigo blur around highlighted cards.
2. `--indigo-600` (`#4f5bff`) is close to full saturation, and the site also uses it for half of the headline, every section label and the icons.
3. The landing page is built from interchangeable parts: a small capital label above most sections, card grids, an icon row. The product itself is not shown.

## What was taken from the reference

Structure and motion only. No text, pictures, code or brand elements were copied.

| Reference                                            | Applye                                                                                                    |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Open header that folds into a floating bar on scroll | Same behaviour, with our navigation                                                                       |
| Mountains pinned behind the opening copy             | A horizon of slanted strokes, the slash from the logo. Scrolling stands them upright, like the logo's bar |
| Statement that lights up while scrolling             | Same, word by word                                                                                        |
| Laptop that opens and grows                          | A flat app window that grows, then plays score, draft, review and the stop before submitting              |
| Pinned feature list beside large panels              | Same, with four real features                                                                             |
| Globe                                                | Dropped                                                                                                   |
| Inset footer with a giant wordmark in the scenery    | Same, on the stroke horizon                                                                               |

One section is our own: a two-column table of what Applye does and what the person does. The logo's bar runs between the columns, and the "Submit" row is empty on Applye's side.

## Look

Site-only values. `libs/ui/tokens.css` and the desktop app do not change.

| Role            | Light     | Dark      |
| --------------- | --------- | --------- |
| Page            | `#f1f1f3` | `#141413` |
| Opening, footer | `#dfe1ec` | `#1b1b22` |
| Panel           | `#f8f8f9` | `#1d1d1c` |
| Text            | `#1b1b1f` | `#e6e4df` |
| Secondary text  | `#54545d` | `#a9a69f` |
| Button          | `#4b51a8` | `#555bb5` |
| Accent text     | `#454b9e` | `#a3a7d9` |

There is no blurred accent shadow anywhere. The header is the only translucent surface.

Type is Inter throughout, with Instrument Serif italic for one phrase, "Submitting is not." This follows the maintainer's December design system artifact and differs from `MASTER.md`, which still asks for JetBrains Mono headings and a dark default. The prototype opens in the light theme and both themes are complete. Approving this revision approves that exception for the website, and `MASTER.md` will record it.

## Motion

- The page scrolls natively. One eased copy of the scroll position drives every scene, so nothing jumps between wheel steps.
- The background is one small canvas drawing. It redraws only while it is on screen and something moves.
- With reduced motion, or with scripts off, the page is a normal static page: the pinned scene collapses and shows its last step.
- No library is added. The prototype's script is about 9 KB before compression. The only picture is the report.

## Boundaries

`apps/web` keeps importing only `ui`, `i18n` and `core`. There are no new routes, dependencies, data flows, analytics events or storage. Inter keeps loading the way the shared tokens load it today. Instrument Serif is one added font file served from the site itself.

```mermaid
flowchart LR
    TOKENS["libs/ui/tokens.css (unchanged)"] --> OVER["apps/web site-only values"]
    TOKENS --> DESKTOP["apps/desktop (unchanged)"]
    OVER --> PAGES["header, footer, landing, other pages"]
    MSG["apps/web messages, 6 locales"] --> PAGES
    SCROLL["scroll position, browser only"] --> PAGES
```

## Plan

| Slice | Scope                                                               | Depends on |
| ----- | ------------------------------------------------------------------- | ---------- |
| 1     | Site-only values, header, footer, `MASTER.md` exception             | Approval   |
| 2     | Landing page with motion, copy in six locales                       | Slice 1    |
| 3     | Docs, methodology, compare, changelog, blog and the remaining pages | Slice 1    |
| 4     | Social image and press kit                                          | Slice 2    |

Each slice is its own pull request and can be reverted alone. The maintainer approves the design and each pull request.

**Risks.** The site and the desktop app will differ in colour until the app gets the same treatment. German and Polish headings are longer than English, so slice 2 checks all six locales. The new copy needs a native read in each language. The app window is drawn in HTML and must be kept in step with the real app.

**Alternatives.** A first revision with a quieter palette for the site and the app together was replaced by the maintainer's direction. Animation libraries, smooth-scroll scripts, video and 3D were rejected because they add weight.

## Accessibility and verification

Target is WCAG 2.2 AA. Measured on the prototype:

- Text contrast is at least 5:1 in both themes at five widths.
- No sideways page scroll at 320, 375, 820, 1024 and 1440px.
- A continuous scripted scroll at 1440px held 60 frames per second with no frame over 33 ms, in headless Chromium on a server. Real phones are not tested yet.
- Reduced motion and scripts off both show all content.

For the implementation: `nx lint`, `nx test` and `nx build` for `web`, the `quality:*` scripts, `format:check`, the impeccable detector, a keyboard and screen reader pass, and a scroll check on a real phone.

## Approval record

| Revision                               | Decision                               | By         | Date       |
| -------------------------------------- | -------------------------------------- | ---------- | ---------- |
| 1. Quieter palette for site and app    | Replaced by the maintainer's direction | Maintainer | 2026-12-26 |
| 2. Website only, scroll-led (this one) | Approved                               | Maintainer | 2026-12-26 |
