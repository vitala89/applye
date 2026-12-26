/**
 * The translatable surface of the site: the shell (nav, footer, consent bar)
 * and the landing page. Everything else is English by design - see locales.ts.
 *
 * The interface is exhaustive on purpose: adding a string here breaks every
 * locale file until it is translated, which is the point. No silent fallback
 * to English inside a page, because a half-translated page reads as broken.
 */
export interface Messages {
  /** Page <title> and meta description for this locale's landing page. */
  meta: { title: string; description: string };

  nav: {
    /** Jumps to the product section of the landing page. */
    how: string;
    methodology: string;
    docs: string;
    changelog: string;
    sourceSoon: string;
    /** Accessible name of the small-screen menu button. */
    menu: string;
    language: string;
    themeToLight: string;
    themeToDark: string;
  };

  footer: {
    docs: string;
    manifesto: string;
    methodology: string;
    compare: string;
    blog: string;
    changelog: string;
    press: string;
    privacy: string;
    cookies: string;
    sustain: string;
    /** Column headings, and the label on the mailto link under Connect. */
    groupProduct: string;
    groupProject: string;
    groupLegal: string;
    groupConnect: string;
    contact: string;
    licence: string;
    builtBy: string;
  };

  consent: { body: string; learnMore: string; decline: string; allow: string };

  /** Shown on non-English landing pages, above the fold of the docs links. */
  docsInEnglishNote: string;

  hero: {
    titleTop: string;
    titleAccent: string;
    sub: string;
    /** Text alternative for the pasted-job example. */
    exampleAlt: string;
    /**
     * Primary call to action. Until installers exist there is nothing to
     * download, so the hero's one live action is the documentation.
     */
    readDocs: string;
    download: string;
    downloadSoon: string;
    /** Tooltip on the "coming soon" download state, so it reads as deliberate. */
    downloadSoonWhy: string;
    viewSource: string;
    sourceSoon: string;
  };

  /** One sentence that lights up word by word below the hero. */
  statement: string;

  /** Labels for 0 accounts, 6 languages, 1 file and the MIT licence, in that order. */
  facts: { intro: string; link: string; labels: string[] };

  /** The app window that plays one job through. Its own text stays English. */
  scene: { title: string; alt: string };

  /** Engine names are proper nouns and live in landing.ts. */
  engines: { title: string; note: string };

  /** Four features, paired with their pictures by index. */
  work: {
    title: string;
    items: { nav: string; title: string; body: string }[];
    reportAlt: string;
  };

  /** What Applye does against what the person does. Row three is submitting. */
  line: { title: string; you: string; rows: { applye: string; you: string }[] };

  closing: { title: string; sub: string; platforms: string };

  faq: { title: string; items: { q: string; a: string }[] };
}
