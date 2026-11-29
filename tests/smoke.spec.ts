import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { config } from '../src/config';
import { content } from '../src/content';

const SECTION_IDS = [
  'top',
  'problem',
  'how-it-works',
  'demo',
  'lesson',
  'stack',
  'trust',
  'status',
  'design-partners',
  'apply',
  'faq',
];

test('page loads with the hero and every section', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(content.meta.title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.hero.headline);
  await expect(page.getByText(content.statement.line2)).toBeVisible();
  for (const id of SECTION_IDS) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('header nav')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toContainText(config.contactEmail);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
});

test('nav anchors scroll to their sections', async ({ page, isMobile }) => {
  await page.goto('/');
  for (const link of content.nav.links) {
    if (isMobile) await page.getByLabel(content.nav.menu).click();
    await page
      .locator(isMobile ? '[data-mobile-menu]' : 'header nav ul')
      .getByRole('link', { name: link.label })
      .click();
    await expect(page).toHaveURL(new RegExp(`${link.href}$`));
    await expect(page.locator(link.href)).toBeInViewport();
  }
});

test('interactive demo plays through to L-142 being served', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('[data-demo]');
  await demo.scrollIntoViewIfNeeded();
  await expect(page.getByTestId('simulated-badge')).toBeVisible();

  // Player loaded and reset to the first step.
  await expect(demo).toHaveAttribute('data-step', /\d+/);
  await page.getByRole('button', { name: content.demo.controls.restart }).click();
  await expect(demo).toHaveAttribute('data-step', '0');
  await expect(demo.locator('[data-demo-transcript]')).toContainText('Mia');

  // Play advances on its own; Pause stops it.
  await page.getByRole('button', { name: content.demo.controls.play }).click();
  await expect(demo).toHaveAttribute('data-step', '1', { timeout: 6000 });
  await page.getByRole('button', { name: content.demo.controls.pause }).click();

  // Step through the rest of the story.
  const next = page.getByRole('button', { name: content.demo.controls.next });
  for (let i = 0; i < 12; i++) {
    if ((await demo.getAttribute('data-step')) === '9') break;
    await next.click();
  }
  await expect(demo.locator('[data-served]')).toContainText('L-142 served');
  await expect(demo.locator('[data-demo-panel]')).toContainText('0.91');
  await expect(demo.locator('[data-demo-record]')).toContainText('00048377');
  await expect(demo.locator('[data-demo-caption]')).toHaveText(/right the first time/);
  await expect(page.getByTestId('simulated-badge')).toBeVisible();

  // Video tab shows the video slot.
  await page.getByRole('tab', { name: content.demo.tabs.video }).click();
  await expect(page.getByTestId('video-placeholder')).toBeVisible();
});

test('form validates and shows success with the no-op provider', async ({ page }) => {
  await page.goto('/#apply');
  const form = page.locator('[data-apply-form]');
  const f = content.cta.form;
  await form.getByRole('button', { name: f.submit }).click();
  await expect(form.getByLabel(f.name)).toHaveAttribute('aria-invalid', 'true');
  await expect(form.getByText(f.errors.tools)).toBeVisible();
  await expect(form.getByLabel(f.name)).toBeFocused();

  await form.getByLabel(f.name).fill('Test Person');
  await form.getByLabel(f.email).fill('not-an-email');
  await form.getByRole('button', { name: f.submit }).click();
  await expect(form.getByText(f.errors.email)).toBeVisible();

  await form.getByLabel(f.email).fill('test@example.com');
  await form.getByLabel(f.company).fill('Example Co');
  await form.getByLabel(f.role).fill('Head of Support');
  await form.getByLabel('Zendesk').check();
  await form.getByLabel('Other', { exact: true }).check();
  await form.getByRole('button', { name: f.submit }).click();
  await expect(form.getByText(f.errors.other)).toBeVisible();
  await form.getByLabel(f.otherLabel).fill('Freshdesk');
  await form.getByLabel(f.volume).selectOption(f.volumeOptions[1]);
  await form.getByRole('button', { name: f.submit }).click();
  await expect(form.getByText(f.success.title)).toBeVisible();
  await expect(form.getByText(f.error.title)).toBeHidden();
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('renders all content without animation', async ({ page }) => {
    await page.goto('/');
    const hidden = await page.$$eval(
      '[data-reveal], .hv-before, .hv-after, .hv-lesson span, .hv-outcome',
      (els) =>
        els.filter((el) => {
          const s = getComputedStyle(el);
          return s.opacity !== '1' || s.animationName !== 'none' || s.clipPath !== 'none';
        }).length,
    );
    expect(hidden).toBe(0);
    await expect(page.getByText(content.hero.visual.after.answer)).toBeVisible();
    // No autoplay with reduced motion: the demo waits on step 1.
    await page.locator('[data-demo]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(4000);
    await expect(page.locator('[data-demo]')).toHaveAttribute('data-step', '0');
  });
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('all sections readable; demo shows static frame and video slot', async ({ page }) => {
    await page.goto('/');
    for (const id of SECTION_IDS) await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator('[data-served]')).toBeVisible();
    await expect(page.getByTestId('video-placeholder')).toBeVisible();
    await expect(page.getByText(content.faq.items[0]!.q)).toBeVisible();
  });
});

test('copy rules: banned phrases and no hard-coded product name', async ({ page }) => {
  await page.goto('/');
  const text = (await page.locator('body').innerText()).toLowerCase();
  for (const phrase of [
    'seamless integration',
    'revolutionary',
    'game-changing',
    'game changing',
    '10x',
    'ai-powered',
    'trusted by',
    'testimonial',
  ])
    expect(text, phrase).not.toContain(phrase);

  // A rename is one config change: the name may only appear in config.ts.
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (p !== join('src', 'config.ts') && readFileSync(p, 'utf8').includes(config.name))
        offenders.push(p);
    }
  };
  walk('src');
  expect(offenders).toEqual([]);
});
