# applye.dev (marketing website)

What differs from [`MASTER.md`](../MASTER.md) for `apps/web`. Approved by the maintainer on
2026-12-26 in [`docs/designs/website-redesign`](../../docs/designs/website-redesign/README.md).
The desktop app keeps following `MASTER.md`.

- **Values.** `apps/web/src/styles/_theme.scss` gives the shared token names quieter values. Use the
  tokens as usual; do not add hex values elsewhere.
- **No glow.** No blurred accent shadow anywhere. `--glow-accent` is a 1px line here.
- **Theme.** Light is the default. Dark is complete and remembered once chosen.
- **Type.** Inter for headings, labels and buttons. JetBrains Mono is for code only.
- **Scenery.** The stroke horizon (`app-stroke-field`) replaces pictures and gradients. It uses
  `--field-1` to `--field-3` and one `--accent` bar.
- **Motion.** Everything that follows the scroll listens to `ScrollMotion`. The page scrolls natively,
  and reduced motion shows the finished state.
- **Translucency.** The folded header is the only translucent surface.
