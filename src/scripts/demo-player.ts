import { content } from '../content';
import { demoSteps } from '../demo-script';
import { renderStep } from '../demo-render';

const STEP_MS = 3200;

export function mountDemo(root: HTMLElement) {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const record = $('[data-demo-record]');
  const transcript = $('[data-demo-transcript]');
  const panel = $('[data-demo-panel]');
  const bar = $('[data-demo-bar]');
  const progress = $('[data-demo-progress]');
  const count = $('[data-demo-count]');
  const caption = $('[data-demo-caption]');
  const play = $<HTMLButtonElement>('[data-demo-play]');
  const items = [...root.querySelectorAll<HTMLElement>('[data-demo-step]')];
  const total = demoSteps.length;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = 0;
  let timer: number | undefined;

  const show = (i: number) => {
    const prev = demoSteps[index];
    index = Math.max(0, Math.min(total - 1, i));
    const step = demoSteps[index]!;
    const html = renderStep(step, i > 0 ? prev : undefined);
    record.innerHTML = html.record;
    transcript.innerHTML = html.transcript;
    panel.innerHTML = html.panel;
    transcript.scrollTop = transcript.scrollHeight;
    bar.style.width = `${((index + 1) / total) * 100}%`;
    progress.setAttribute('aria-valuenow', String(index + 1));
    count.textContent = content.demo.controls.stepOf(index + 1, total);
    caption.textContent = step.caption;
    root.dataset.step = String(index);
    items.forEach((li, n) =>
      n === index ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'),
    );
  };

  const setPlaying = (on: boolean) => {
    window.clearInterval(timer);
    timer = undefined;
    play.textContent = on ? play.dataset.labelPause! : play.dataset.labelPlay!;
    play.setAttribute('aria-pressed', String(on));
    if (!on) return;
    if (index === total - 1) show(0);
    timer = window.setInterval(() => {
      if (index >= total - 1) return setPlaying(false);
      show(index + 1);
    }, STEP_MS);
  };
  const playing = () => timer !== undefined;

  play.addEventListener('click', () => setPlaying(!playing()));
  $('[data-demo-next]').addEventListener('click', () => {
    setPlaying(false);
    show(index + 1);
  });
  $('[data-demo-back]').addEventListener('click', () => {
    setPlaying(false);
    show(index - 1);
  });
  $('[data-demo-restart]').addEventListener('click', () => {
    setPlaying(false);
    show(0);
  });
  root.addEventListener('demo:pause', () => setPlaying(false));

  show(0);

  // Autoplay once when the console is mostly on screen (not with reduced motion).
  if (!reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          if (index === 0) setPlaying(true);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(root);
  }
  // Pause when it scrolls out of view so it doesn't run unseen.
  new IntersectionObserver((entries) => {
    if (entries.some((e) => !e.isIntersecting)) setPlaying(false);
  }).observe(root);
}
