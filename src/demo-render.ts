/**
 * Renders one demo step as HTML. Used at build time for the static (no-JS)
 * frame and in the browser by the player, so both always match.
 */
import { config } from './config';
import type { CaseRecord, Message, Panel, Step } from './demo-script';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function record(r: CaseRecord) {
  const rows: [string, string][] = [
    ['Customer', r.customer],
    ['Owner', r.owner],
    ['When', r.day],
  ];
  return `
    <p class="dc-kicker">Case</p>
    <p class="dc-case-no">${esc(r.number)}</p>
    <p class="dc-subject">${esc(r.subject)}</p>
    <p class="dc-status" data-tone="${r.tone}">${esc(r.status)}</p>
    <dl class="dc-fields">${rows
      .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
      .join('')}</dl>`;
}

function message(m: Message, isNew: boolean) {
  return `<li class="dc-msg" data-from="${m.from}"${isNew ? ' data-new' : ''}>
    <span class="dc-author">${esc(m.author)}</span>
    <p>${esc(m.text)}</p>
  </li>`;
}

function panel(p: Panel) {
  switch (p.kind) {
    case 'watching':
      return `<p class="dc-panel-state"><span class="dc-dot" aria-hidden="true"></span>Watching resolved cases</p>
        <p class="dc-muted">No lesson for this case yet.</p>`;
    case 'signals':
      return `<p class="dc-panel-state" data-tone="bad">Failure detected</p>
        <ul class="dc-signals">${p.signals.map((s) => `<li data-new>${esc(s)}</li>`).join('')}</ul>`;
    case 'draft':
      return `<p class="dc-panel-state"${p.approved ? ' data-tone="good"' : ''}>${
        p.approved ? 'Lesson approved' : 'Lesson drafted'
      }</p>
        <div class="dc-lesson">
          <p class="dc-lesson-id">L-142</p>
          <p class="dc-lesson-title">Top-up from someone else’s bank account not showing</p>
          <p class="dc-muted"><b>Cause:</b> compliance hold on third-party funding. Waiting won’t release it.</p>
          <p class="dc-muted"><b>Safe to tell customer:</b> ask for a statement showing the payer.</p>
          ${
            p.approved
              ? `<p class="dc-approved" data-new>Approved by support lead</p>`
              : `<p class="dc-review"><span>Waiting for support lead</span><span class="dc-fake-btn" aria-hidden="true">Approve</span></p>`
          }
        </div>`;
    case 'searching':
      return `<p class="dc-panel-state"><span class="dc-dot" aria-hidden="true"></span>Agent is checking for lessons</p>
        <code class="dc-code">find_lessons("${esc(p.query)}")</code>`;
    case 'served':
      return `<p class="dc-panel-state" data-tone="good" data-served>L-142 served to the AI agent</p>
        <div class="dc-lesson">
          <p class="dc-lesson-id">L-142 · match</p>
          <p class="dc-lesson-title">Top-up from someone else’s bank account not showing</p>
          <div class="dc-conf"><span>Confidence</span><b>${esc(p.confidence)}</b></div>
          <div class="dc-bar" aria-hidden="true"><i style="width:${Number(p.confidence) * 100}%"></i></div>
          <p class="dc-muted">Different words, same problem. Only the customer-safe text is sent.</p>
        </div>`;
  }
}

/** `prev` is the previous step, used to mark newly added items for animation. */
export function renderStep(step: Step, prev?: Step) {
  const prevCount = prev && prev.record.number === step.record.number ? prev.messages.length : 0;
  return {
    record: record(step.record),
    transcript: step.messages.map((m, i) => message(m, i >= prevCount)).join(''),
    panel: panel(step.panel),
  };
}

export const panelTitle = config.name;
