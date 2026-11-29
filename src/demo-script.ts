/**
 * The scripted demo story (simulated data). Each step is a complete snapshot of
 * what the console shows, so stepping back and forward is just picking a step.
 * Copy is edited here; the product name comes from config.ts.
 */
import { config } from './config';

export type Message = {
  from: 'customer' | 'ai' | 'agent' | 'note' | 'system';
  author: string;
  text: string;
};

export type Panel =
  | { kind: 'watching' }
  | { kind: 'signals'; signals: string[] }
  | { kind: 'draft'; approved: boolean }
  | { kind: 'searching'; query: string }
  | { kind: 'served'; confidence: string };

export type CaseRecord = {
  number: string;
  customer: string;
  subject: string;
  status: string;
  owner: string;
  day: string;
  tone: 'neutral' | 'bad' | 'good';
};

export type Step = {
  caption: string;
  record: CaseRecord;
  messages: Message[];
  panel: Panel;
  /** Marks the step where the lesson is served (used by tests and the progress bar). */
  served?: boolean;
};

const caseA = {
  number: '00048213',
  customer: 'Mia',
  subject: 'Top-up by bank transfer not received',
};
const caseB = {
  number: '00048377',
  customer: 'Omer',
  subject: 'Money from wife’s bank account missing',
};

const mia1: Message = {
  from: 'customer',
  author: 'Mia',
  text: 'I topped up from my partner’s account by bank transfer two days ago. It’s still not in my balance.',
};
const ai1: Message = {
  from: 'ai',
  author: 'AI agent',
  text: 'Bank transfers can take up to 3 business days. Please wait and it will arrive. I’ve closed this case for now.',
};
const mia2: Message = {
  from: 'customer',
  author: 'Mia',
  text: 'It’s the next day and still nothing. Where is my money?',
};
const sys1: Message = { from: 'system', author: 'System', text: 'Case reopened. Escalated to Tier 2.' };
const note1: Message = {
  from: 'note',
  author: 'Dana Levi · Tier 2 · internal note',
  text: 'Funding account is in another person’s name, so it’s on a compliance hold. Waiting won’t release it. Need a statement showing the payer.',
};
const dana1: Message = {
  from: 'agent',
  author: 'Dana Levi · Tier 2',
  text: 'Your top-up is on a compliance hold because it came from an account in another person’s name. Please send a statement from that account showing the payer’s name, and we’ll release it.',
};

const omer1: Message = {
  from: 'customer',
  author: 'Omer',
  text: 'Sent money to my wallet from my wife’s bank on Monday. Balance is still zero. Why?',
};
const ai2: Message = {
  from: 'ai',
  author: 'AI agent',
  text: 'That top-up came from an account in another person’s name, so it’s on a compliance hold. Please send a statement from that account showing the payer’s name, and we’ll release it.',
};

export const demoSteps: Step[] = [
  {
    caption: 'Mia writes in: her bank-transfer top-up from her partner’s account hasn’t arrived.',
    record: { ...caseA, status: 'New', owner: 'AI agent', day: 'Day 1', tone: 'neutral' },
    messages: [mia1],
    panel: { kind: 'watching' },
  },
  {
    caption: 'The AI agent tells her to wait 3 business days and closes the case.',
    record: { ...caseA, status: 'Closed by AI', owner: 'AI agent', day: 'Day 1', tone: 'neutral' },
    messages: [mia1, ai1],
    panel: { kind: 'watching' },
  },
  {
    caption: 'Mia reopens it the next day. The case is escalated to Dana Levi on Tier 2.',
    record: {
      ...caseA,
      status: 'Reopened · escalated',
      owner: 'Dana Levi (Tier 2)',
      day: 'Day 2',
      tone: 'bad',
    },
    messages: [mia1, ai1, mia2, sys1],
    panel: { kind: 'watching' },
  },
  {
    caption: 'Dana finds a compliance hold and asks Mia for a statement.',
    record: {
      ...caseA,
      status: 'Resolved by Tier 2',
      owner: 'Dana Levi (Tier 2)',
      day: 'Day 2',
      tone: 'good',
    },
    messages: [mia1, ai1, mia2, sys1, note1, dana1],
    panel: { kind: 'watching' },
  },
  {
    caption: `${config.name} flags the case from three signals.`,
    record: {
      ...caseA,
      status: 'Resolved by Tier 2',
      owner: 'Dana Levi (Tier 2)',
      day: 'Day 2',
      tone: 'good',
    },
    messages: [mia1, ai1, mia2, sys1, note1, dana1],
    panel: {
      kind: 'signals',
      signals: [
        'Repeat contact within 24 hours',
        'Escalated to Tier 2',
        'Human fix contradicts the AI answer',
      ],
    },
  },
  {
    caption: 'Lesson L-142 is drafted from Dana’s fix.',
    record: {
      ...caseA,
      status: 'Resolved by Tier 2',
      owner: 'Dana Levi (Tier 2)',
      day: 'Day 2',
      tone: 'good',
    },
    messages: [mia1, ai1, mia2, sys1, note1, dana1],
    panel: { kind: 'draft', approved: false },
  },
  {
    caption: 'The support lead reviews L-142 and approves it.',
    record: {
      ...caseA,
      status: 'Resolved by Tier 2',
      owner: 'Dana Levi (Tier 2)',
      day: 'Day 2',
      tone: 'good',
    },
    messages: [mia1, ai1, mia2, sys1, note1, dana1],
    panel: { kind: 'draft', approved: true },
  },
  {
    caption: 'A week later, Omer asks the same thing in different words.',
    record: { ...caseB, status: 'New', owner: 'AI agent', day: 'Day 8', tone: 'neutral' },
    messages: [omer1],
    panel: { kind: 'searching', query: 'money from wife’s bank not in balance' },
  },
  {
    caption: 'L-142 is served to the AI agent at 0.91 confidence.',
    record: { ...caseB, status: 'New', owner: 'AI agent', day: 'Day 8', tone: 'neutral' },
    messages: [omer1],
    panel: { kind: 'served', confidence: '0.91' },
    served: true,
  },
  {
    caption: 'The AI agent answers right the first time.',
    record: { ...caseB, status: 'Resolved first contact', owner: 'AI agent', day: 'Day 8', tone: 'good' },
    messages: [omer1, ai2],
    panel: { kind: 'served', confidence: '0.91' },
    served: true,
  },
];
