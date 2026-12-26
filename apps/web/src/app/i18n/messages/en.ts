import { Messages } from '../messages';

/** English is the source of truth; every other locale translates from here. */
export const en: Messages = {
  meta: {
    title: 'Applye: Drafting is automated. Submitting is not.',
    description:
      'Applye Desktop is a free, local-first job-search app. A Career Intelligence web platform is in development, not available yet.',
  },

  nav: {
    how: 'How it works',
    methodology: 'Methodology',
    docs: 'Docs',
    changelog: 'Changelog',
    sourceSoon: 'Source: soon',
    menu: 'Menu',
    language: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
  },

  footer: {
    docs: 'Docs',
    manifesto: 'Manifesto',
    methodology: 'Methodology',
    compare: 'Compare',
    blog: 'Blog',
    changelog: 'Changelog',
    press: 'Press',
    privacy: 'Privacy',
    cookies: 'Cookies',
    sustain: 'Sustain',
    groupProduct: 'Product',
    groupProject: 'Project',
    groupLegal: 'Legal',
    groupConnect: 'Connect',
    contact: 'Contact',
    licence: 'MIT licensed',
    builtBy: 'Built by',
  },

  consent: {
    body: 'A cookieless counter already tallies visits without storing anything or identifying anyone. Google Analytics would additionally show what gets read and clicked, and it loads only if you allow it. No cookies either way. Applye Desktop sends no telemetry of its own.',
    learnMore: 'What is collected',
    decline: 'Decline',
    allow: 'Allow analytics',
  },

  docsInEnglishNote:
    'The app ships in six languages. The documentation is currently English only - translating it properly takes time, and a machine-translated manual would be worse than an honest link.',

  hero: {
    titleTop: 'Drafting is automated.',
    titleAccent: 'Submitting is not.',
    sub: 'Applye reads a job the way a recruiter would, drafts the CV for it, and stops there. It runs on your computer, and your data stays on it.',
    exampleAlt:
      'Example: a pasted job for a Fullstack Engineer gets a recruiter fit score of 72 and one missing requirement, German B2.',
    readDocs: 'Read the docs',
    download: 'Download',
    downloadSoon: 'Download: coming soon',
    downloadSoonWhy:
      'Signed installers ship with the first public release. Until then the app is built from source - the docs walk you through it.',
    viewSource: 'View source on GitHub',
    sourceSoon: 'Source: coming soon',
  },

  statement:
    'Applye is a desktop app for the whole job search. It checks the fit, drafts the documents and keeps every application in one place.',

  facts: {
    intro:
      'Free, open source, and built so that you never have to hand your job search to someone else’s server.',
    link: 'Read the data guarantee',
    labels: [
      'Applye accounts to create',
      'Languages for your CVs and cover letters',
      'SQLite file on your disk holds everything',
      'License for the free desktop core',
    ],
  },

  scene: {
    title: 'Paste one posting and watch where the machine stops.',
    alt: 'The Applye app: a pasted job is scored 72, one CV line is rewritten for review, and the last step, submitting, is left to you.',
  },

  engines: {
    title: 'Works with the AI you already pay for.',
    note: 'Independent trademarks of their owners. No affiliation or endorsement implied.',
  },

  work: {
    title: 'Four jobs it takes off you',
    items: [
      {
        nav: 'Reading the posting',
        title: 'Reads the posting like a recruiter',
        body: 'You get a fit score, the keywords you are missing and the red flags. The same job is never scored twice, so you do not pay for it twice.',
      },
      {
        nav: 'Rewriting the CV',
        title: 'Rewrites the CV, then argues with it',
        body: 'One pass rewrites, the next criticises, the last builds a clean PDF that an ATS can parse. You read every line before it becomes a file.',
      },
      {
        nav: 'Keeping track',
        title: 'Remembers every application',
        body: 'Drag a role from applied to interview to offer. Dates are filled in for you, and an overdue follow-up gets a badge.',
      },
      {
        nav: 'Local paperwork',
        title: 'Prepares the local paperwork',
        body: 'In Germany the Agentur für Arbeit asks for proof that you are applying. Applye builds that report from the applications you already track.',
      },
    ],
    reportAlt:
      'German job-search activity report made by Applye, listing five applications with status and date',
  },

  line: {
    title: 'There is a line, and Applye stays on its side',
    you: 'You',
    rows: [
      { applye: 'Reads and scores the job', you: 'Decide if it is worth applying' },
      { applye: 'Drafts the CV and cover letter', you: 'Check every line' },
      { applye: 'Does nothing here', you: 'Submit' },
      { applye: 'Dates the stages and reminds you', you: 'Talk to the people' },
    ],
  },

  closing: {
    title: 'The last click is yours',
    sub: 'Everything before it can be faster.',
    platforms: 'macOS, Windows and Linux',
  },

  faq: {
    title: 'Straight answers.',
    items: [
      {
        q: 'How does the scoring work?',
        a: 'You paste a job description; code extracts the requirements and Applye asks your AI to read it the way a recruiter or ATS would: a fit score, the missing keywords, and the red flags. The same job is never scored twice: results are cached against a hash of the text, so you do not pay tokens to re-read it.',
      },
      {
        q: 'Is it really free?',
        a: 'The Applye desktop core is MIT-licensed and free, and it works without an Applye subscription. Optional web or hosted services may have separate paid plans as they are introduced; the local desktop workflow remains usable without them.',
      },
      {
        q: 'What AI do I need?',
        a: 'Either a direct API key (Anthropic or DeepSeek), or a CLI subscription you already have - Claude Code or Codex - bridged so it costs you zero extra API tokens. Codex is how OpenAI models are reached; there is no OpenAI API-key mode. Google is not supported at all: Gemini CLI was withdrawn for personal accounts in June 2026. AI is opt-in: nothing calls a model until you ask it to.',
      },
      {
        q: 'Is my data private?',
        a: 'Applye Desktop is private by default. Your profile, jobs, and documents live in a local SQLite database, with no Applye account and no automatic cloud sync. Data leaves the machine only when you explicitly call an AI provider you configured. A future web product will store its own data on a server. It is not available today, and a web account would not upload desktop data by itself. Discover still fetches public feeds to your machine.',
      },
      {
        q: 'Does it auto-apply for me?',
        a: 'Never. This is the line the whole app is built around. Applye scores, drafts, and suggests, then hands control back to you. You read every word and you click submit yourself. A recruiter is a person, and the relationship is yours, not a bot’s.',
      },
      {
        q: 'Does it work outside Germany?',
        a: 'Yes, everywhere. Nothing in the core loop assumes a country: you paste a job, it is scored against your profile, you tailor and track it. What varies by market is the paperwork around it, and Applye handles that where it exists - German applications get an Agentur für Arbeit Eigenbemühungen report and German-language documents, cross-border applicants get visa and Blue Card awareness. Those are extras, never requirements.',
      },
    ],
  },
};
