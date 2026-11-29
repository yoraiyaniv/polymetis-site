/**
 * All page copy lives here so it can be edited (or translated) without touching
 * components. The product name comes from config.ts; don't type it in here.
 *
 * Rules (see README.md): no testimonials, logos, customer names or invented
 * metrics. Any number must be labelled as coming from the simulated demo.
 * Banned phrases: "seamless integration", "revolutionary", "game-changing",
 * "10x", and "AI-powered" as a selling point.
 */
import { config } from './config';

const name = config.name;

export const content = {
  meta: {
    title: `${name}: your support agents stop repeating the same mistake`,
    ogLine: 'Approved lessons from solved cases, shared with every AI support agent over MCP.',
    description: `${name} is a shared memory of solved cases for AI support agents. Lessons come from tickets your team already resolved, a support lead approves them, and any agent can use them over MCP.`,
  },

  nav: {
    links: [
      { href: '#how-it-works', label: 'How it works' },
      { href: '#demo', label: 'Demo' },
      { href: '#trust', label: 'Trust' },
      { href: '#design-partners', label: 'Design partners' },
    ],
    cta: 'Book a call',
    menu: 'Menu',
  },

  hero: {
    eyebrow: 'For teams running AI support agents',
    headline: 'Your support agents stop repeating the same mistake.',
    subhead: `${name} turns the fixes your team already made into approved lessons, so every AI agent answers right the first time.`,
    primaryCta: 'Book a 30-minute call',
    secondaryCta: 'See how it works',
    visual: {
      label: 'A customer question answered before and after a lesson exists',
      question: 'I topped up from my partner’s account. Why isn’t it in my balance?',
      before: {
        tag: 'Before',
        answer: 'Bank transfers can take up to 3 business days. Please wait.',
        outcome: 'Reopened next day · escalated',
      },
      lesson: 'Lesson L-142 approved',
      after: {
        tag: 'After',
        answer:
          'It’s on a compliance hold because it came from someone else’s account. Send a statement from that account and we’ll release it.',
        outcome: 'Resolved first time',
      },
    },
  },

  problem: {
    id: 'problem',
    eyebrow: 'The problem',
    title: 'The fix stays buried in one ticket.',
    cards: [
      {
        step: '01',
        title: 'The AI answers wrong',
        body: 'The agent gives a confident answer that doesn’t fit the case, and closes it.',
      },
      {
        step: '02',
        title: 'A human fixes it',
        body: 'The customer comes back. Someone on Tier 2 finds the real cause and solves it.',
      },
      {
        step: '03',
        title: 'The fix is lost',
        body: 'The answer lives in that one ticket. The next customer gets the same wrong answer.',
      },
    ],
    costsLabel: 'What it costs you',
    costs: ['Repeat contacts', 'Escalations', 'Lost trust'],
    why: {
      title: 'Why it keeps happening',
      body: 'KB updates, prompt rules and vendor memory all depend on someone noticing the mistake and writing it down. Most of the time, nobody does.',
    },
  },

  statement: {
    line1: 'Your team already knows the answers.',
    line2: 'Your agents don’t.',
  },

  howItWorks: {
    id: 'how-it-works',
    eyebrow: 'How it works',
    title: 'Watch. Detect. Learn. Reuse.',
    intro: `${name} reads the cases your team resolves and turns real fixes into lessons every agent can use.`,
    steps: [
      {
        key: 'watch',
        name: 'Watch',
        line: 'Reads resolved cases from your helpdesk.',
        detail: 'Transcripts, internal notes and how each case actually ended.',
      },
      {
        key: 'detect',
        name: 'Detect',
        line: 'Flags the cases where the AI got it wrong.',
        detail:
          'Signals: the customer came back, the case was escalated, or a human fix contradicts what the AI said.',
      },
      {
        key: 'learn',
        name: 'Learn',
        line: 'Writes a lesson that a support lead approves.',
        detail:
          'Symptom, cause, fix steps and what is safe to tell the customer. Nothing is used until a person approves it.',
      },
      {
        key: 'reuse',
        name: 'Reuse',
        line: 'Serves it to any agent through MCP.',
        detail:
          'Before answering, an agent calls find_lessons. Lessons are ranked by whether they actually helped.',
      },
    ],
    visuals: {
      watchCases: [
        { id: '00048213', label: 'Top-up not received', state: 'Resolved by Tier 2' },
        { id: '00048190', label: 'Card declined abroad', state: 'Resolved by AI' },
        { id: '00048201', label: 'Change phone number', state: 'Resolved by AI' },
      ],
      detectSignals: ['Repeat contact in 24h', 'Escalated to Tier 2', 'Human fix contradicts AI'],
      learnTitle: 'L-142 · Top-up from someone else’s account',
      learnStatus: 'Waiting for support lead',
      learnApprove: 'Approve',
      reuseCall: 'find_lessons("money from my wife’s bank not in balance")',
      reuseResult: 'L-142 · confidence 0.91',
      reuseNote: 'From the simulated demo',
    },
  },

  demo: {
    id: 'demo',
    eyebrow: 'Demo',
    title: 'One mistake, fixed once, never repeated.',
    intro:
      'A scripted replay of our demo story. Mia’s case goes wrong, a human fixes it, the lesson is approved, and a week later Omer gets the right answer first time.',
    badge: 'Simulated data',
    tabs: { interactive: 'Interactive', video: 'Video' },
    controls: {
      play: 'Play',
      pause: 'Pause',
      back: 'Previous step',
      next: 'Next step',
      restart: 'Restart',
      progress: 'Demo progress',
      stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
    },
    noJs: 'JavaScript is off, so this shows the final frame. The steps are listed below.',
    video: {
      placeholderTitle: 'Demo video',
      placeholderBody: 'The video walkthrough is coming soon.',
      caption: 'Simulated data. No real company or customer.',
    },
  },

  lesson: {
    id: 'lesson',
    eyebrow: 'What a lesson looks like',
    title: 'Specific, approved, and safe to use.',
    intro:
      'Lessons come from real resolved cases, not from a page someone has to keep up to date. This is L-142 from the demo.',
    explainLabel: 'What is this?',
    card: {
      id: 'L-142',
      title: 'Top-up from someone else’s bank account not showing',
      status: 'Approved',
      fields: [
        {
          key: 'symptom',
          label: 'Symptom',
          value:
            '“I topped up from my partner’s account and it isn’t in my balance.” Often after the customer was told to wait 3 business days.',
          explain:
            'How customers describe the problem, in their own words. Agents match on meaning, so different wording still finds it.',
        },
        {
          key: 'cause',
          label: 'Cause',
          value:
            'Top-ups from a bank account in another person’s name go on a compliance hold. Waiting doesn’t release them.',
          explain: 'What was actually going on, as found by the person who fixed the case.',
        },
        {
          key: 'fix',
          label: 'Fix steps',
          list: [
            'Check the funding source name against the account holder.',
            'If they differ, explain the compliance hold.',
            'Ask for a statement from the funding account showing the payer.',
            'Don’t tell the customer to keep waiting.',
          ],
          explain: 'What to do, in order. Taken from what the human did to resolve it.',
        },
        {
          key: 'safe',
          label: 'Safe to tell the customer',
          value:
            'Your top-up came from an account in another person’s name, so it’s on a compliance hold. Please send a statement from that account showing the payer’s name and we’ll release it.',
          explain: 'The only part a customer-facing bot may use. Written to be shared as-is.',
        },
        {
          key: 'internal',
          label: 'Internal only',
          value:
            'Compliance queue CMP-3. Holds over 5 days go to the risk team. Don’t mention screening rules.',
          explain: 'Context for your team and internal agents. It never reaches a customer-facing bot.',
          internal: true,
          internalNote: 'Hidden from customer-facing agents',
        },
      ],
      approvedLabel: 'Approved by',
      approvedBy: 'Support lead',
      approvedDate: 'Day 2 of the demo',
      sourceLabel: 'Source case',
      sourceCase: '00048213',
      sourceHref: '#demo',
      explainApproved: 'Nothing is served until a support lead approves it.',
      explainSource: 'Every lesson links back to the case it came from, so you can check it.',
    },
  },

  stack: {
    id: 'stack',
    eyebrow: 'How it fits your stack',
    title: 'Works next to what you already run.',
    intro: `${name} doesn’t replace your helpdesk or your bot. It gives them a memory.`,
    left: {
      title: 'Where cases come from',
      items: ['Intercom Fin (via custom MCP)', 'Salesforce', 'Zendesk', 'Glassix', 'In-house agents'],
    },
    middle: {
      title: name,
      lines: ['Resolved cases in', 'Approved lessons out'],
    },
    right: {
      title: 'Who uses the lessons',
      items: ['Customer-facing AI agents', 'Internal copilots', 'Your support team'],
    },
    connector: 'find_lessons',
    notes: ['Runs on your servers if you want', 'Works with any model', 'Sensitive data redacted'],
    disclaimer:
      'Product names are listed to show what we work alongside. No partnership or endorsement is implied.',
  },

  trust: {
    id: 'trust',
    eyebrow: 'Trust and control',
    title: 'You stay in charge of what agents learn.',
    points: [
      {
        title: 'Humans approve',
        body: 'A support lead approves every lesson before any agent can use it.',
      },
      {
        title: 'Customer-safe output only',
        body: 'Customer-facing bots only ever see the text marked safe to tell the customer.',
      },
      {
        title: 'Redaction',
        body: 'Sensitive data is removed before a lesson is written or stored.',
      },
      {
        title: 'Your servers, your model',
        body: 'Run it on your own infrastructure with the model you choose.',
      },
    ],
  },

  status: {
    id: 'status',
    eyebrow: 'Where we are',
    title: 'What works today, and what we’re building with you.',
    todayTitle: 'Working today',
    buildingTitle: 'Building with design partners',
  },

  program: {
    id: 'design-partners',
    eyebrow: 'Design-partner program',
    title: 'Start with a free shadow audit.',
    intro:
      'We replay your past tickets and show which repeat mistakes would have been avoided. No changes to your live setup.',
    askTitle: 'We ask',
    getTitle: 'You get',
    getItems: [
      'A free shadow audit: we replay your past tickets and show which repeat mistakes would have been avoided',
      'Direct influence on the roadmap',
    ],
    runTitle: 'How it runs',
    runSteps: [
      { label: 'Shadow audit', body: 'We replay your resolved tickets and share what we find.' },
      { label: 'Live, with approval', body: 'Lessons go live with a support lead approving each one.' },
    ],
  },

  cta: {
    id: 'apply',
    title: 'Book a 30‑minute call',
    body: 'We’ll pick a set of tickets together for your free shadow audit.',
    button: 'Book a 30-minute call',
    or: 'Or apply as a design partner',
    form: {
      name: 'Name',
      email: 'Work email',
      company: 'Company',
      role: 'Role',
      tools: 'Helpdesk and AI agents in use',
      toolsHint: 'Pick all that apply.',
      toolOptions: ['Intercom Fin', 'Zendesk', 'Salesforce', 'Glassix', 'In-house AI agent', 'Other'],
      otherLabel: 'Other tool',
      volume: 'Monthly ticket volume (rough)',
      volumeOptions: ['Under 1,000', '1,000–10,000', '10,000–50,000', 'Over 50,000'],
      volumePlaceholder: 'Choose a range',
      mistake: 'A mistake your AI agent keeps repeating',
      mistakeHint: 'Optional. One or two sentences is plenty.',
      submit: 'Apply as a design partner',
      sending: 'Sending…',
      privacy:
        'We only use this to reply to you about the design-partner program. We don’t share it or add you to a mailing list.',
      success: {
        title: 'Thanks, we got it.',
        body: 'We’ll reply by email to set up a call.',
      },
      error: {
        title: 'That didn’t go through.',
        body: `Please try again, or email us at ${config.contactEmail}.`,
      },
      errors: {
        required: 'This field is required.',
        email: 'Enter a work email, like name@company.com.',
        tools: 'Pick at least one option.',
        other: 'Tell us which tool.',
      },
      noJs: `JavaScript is off. You can also email us at ${config.contactEmail}.`,
    },
  },

  faq: {
    id: 'faq',
    eyebrow: 'FAQ',
    title: 'Questions we get asked',
    items: [
      {
        q: 'How is this different from a knowledge base?',
        a: 'Nobody has to write or maintain it by hand. Lessons come from cases your team already resolved, a support lead approves them, and they’re ranked by whether they actually helped.',
      },
      {
        q: 'Does it replace Fin or our bot?',
        a: `No. ${name} works alongside Intercom Fin, your in-house agent or your helpdesk. Your agent checks for a matching lesson before it answers. ${name} doesn’t block or gate what the agent does.`,
      },
      {
        q: 'What data do you need and where does it go?',
        a: 'For the shadow audit, 20–50 anonymized resolved tickets. Sensitive data is redacted before anything is stored. If you prefer, everything runs on your own servers and never leaves them.',
      },
      {
        q: 'Can it run on our servers?',
        a: 'Yes. It ships as Docker containers and can run fully on-prem.',
      },
      {
        q: 'Which models?',
        a: 'Any model. Use your current provider or a model you host yourself.',
      },
      {
        q: 'What does it cost?',
        a: 'Free for design partners.',
      },
    ],
  },

  footer: {
    simulatedNote: 'The demo on this page uses simulated data. No real company or customer is shown.',
    privacy: 'Privacy',
    terms: 'Terms',
  },
} as const;
