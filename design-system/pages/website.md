# applye.dev (marketing website)

What differs from [`MASTER.md`](../MASTER.md) for `apps/web`. Approved by the maintainer on
2026-12-26 in [`docs/designs/website-redesign`](../../docs/designs/website-redesign/README.md).
The desktop app keeps following `MASTER.md`.

- **Values.** `apps/web/src/styles/_theme.scss` gives the shared token names quieter values. Use the
  tokens as usual; do not add hex values elsewhere.
- **No glow.** No blurred accent shadow anywhere. `--glow-accent` is a 1px line here.
- **Theme.** Light is the default. Dark is complete and remembered once chosen.
- **Type.** Inter for headings, labels and buttons. JetBrains Mono is for code only.
- **Accent phrase.** Instrument Serif italic, once, in the landing headline. It has no Cyrillic, so
  Russian and Ukrainian use the fallback serif at a smaller size.
- **App samples.** The app window and document samples stay in English and are hidden from assistive
  technology, with a translated description. The app window is dark in both themes.
- **Scenery.** The stroke horizon (`app-stroke-field`) replaces pictures and gradients. It uses
  `--field-1` to `--field-3` and one `--accent` bar.
- **Motion.** Everything that follows the scroll listens to `ScrollMotion`. The page scrolls natively,
  and reduced motion shows the finished state.
- **Translucency.** The folded header is the only translucent surface.
- **Reading pages.** Use `page`, `page__head`, `page__title` and `page__lede` from `_page.scss`. Body text
  is 16 to 17px. No label above a page title and no coloured side stripe.
- **Anchors.** `<base href="/">` sends a bare `#anchor` to the landing page, so in-page links carry the path.
- **Hover.** Buttons rise 2px with a neutral shadow, footer links shift 4px. No underline on buttons,
  in the footer or on standalone links. Links inside running text keep theirs on hover.
- **Language.** A dropdown in the footer, built from real links so every locale stays crawlable.
