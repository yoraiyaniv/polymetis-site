/**
 * Site-wide settings. Renaming the product, changing the domain, contact email,
 * booking link or form provider happens here, in one place.
 *
 * Every value marked `TODO: founders confirm` is a placeholder or a proposal.
 * The full list is in README.md under "Before launch".
 */

// import.meta.env is undefined outside Vite (e.g. when tests import this file).
const env: Record<string, string | undefined> = import.meta.env ?? {};

export const config = {
  // TODO: founders confirm (working name, not final)
  name: 'Polymetis',
  // TODO: founders confirm
  tagline: 'Your support agents stop repeating the same mistake.',
  // TODO: founders confirm (placeholder on the reserved .example domain)
  domain: 'https://polymetis.example',
  // TODO: founders confirm (placeholder)
  contactEmail: 'hello@polymetis.example',
  // TODO: founders confirm. Leave empty to fall back to an email link.
  schedulingUrl: (env.PUBLIC_SCHEDULING_URL as string | undefined) ?? '',

  /**
   * Where the design-partner form is sent. See README.md "Form provider".
   * - "console": no-op. Logs to the browser console and shows success. Default.
   * - "formspree": POST to a Formspree (or Tally/Basin-style) form endpoint.
   * - "webhook": POST JSON to any URL, e.g. your own serverless function.
   */
  form: {
    provider: ((env.PUBLIC_FORM_PROVIDER as string | undefined) || 'console') as
      'console' | 'formspree' | 'webhook',
    endpoint: (env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
  },

  /** Cookie-free analytics (Plausible-compatible). Off unless both are set. */
  analytics: {
    scriptSrc: (env.PUBLIC_ANALYTICS_SRC as string | undefined) ?? '',
    domain: (env.PUBLIC_ANALYTICS_DOMAIN as string | undefined) ?? '',
  },

  /** The 36-second demo video. TODO: founders confirm (supply the MP4 in public/). */
  demoVideo: {
    src: '', // e.g. '/demo.mp4'
    poster: '', // optional, e.g. '/demo-poster.jpg'
    durationLabel: '36 seconds',
  },

  // TODO: founders confirm (may change after the demo work lands)
  workingToday: [
    'MCP server',
    'Shared lessons across any AI client',
    'Web app',
    'Docker / on-prem deployment',
  ],
  // TODO: founders confirm
  buildingWithPartners: [
    'Automatic failure detection',
    'Lesson writing',
    'Review queue',
    'Helpdesk connectors',
  ],

  // TODO: founders confirm (proposals, not agreed terms)
  program: {
    ticketsAsk: '20–50 anonymized resolved tickets',
    contactAsk: 'One contact on your support team',
    callAsk: 'A weekly 15-minute call',
    auditWeek: 'Week 0',
    liveWeeks: 'Weeks 1–6',
    terms: 'Early-partner terms',
  },

  /** Leave empty until the pages exist; the footer only shows links that are set. */
  legal: {
    privacyUrl: '',
    termsUrl: '',
  },
} as const;

export const bookingHref =
  config.schedulingUrl ||
  `mailto:${config.contactEmail}?subject=${encodeURIComponent(`30-minute call about ${config.name}`)}`;
