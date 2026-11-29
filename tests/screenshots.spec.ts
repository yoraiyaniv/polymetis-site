import { test } from '@playwright/test';

// Screenshots of every section for PR review (375 px via the mobile project, 1440 px via desktop).
// Run with: SCREENSHOTS=1 npx playwright test screenshots
test.skip(!process.env.SCREENSHOTS, 'Set SCREENSHOTS=1 to capture screenshots');
test.use({ reducedMotion: 'reduce', deviceScaleFactor: 1 });

const SECTIONS = [
  'header',
  '#top',
  '#problem',
  'section[aria-label="Statement"]',
  '#how-it-works',
  '#demo',
  '#lesson',
  '#stack',
  '#trust',
  '#status',
  '#design-partners',
  '#apply',
  '#faq',
  'footer.border-t',
];

for (const scheme of ['dark', 'light'] as const) {
  test(`sections (${scheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await page.locator('[data-demo]').scrollIntoViewIfNeeded();
    // Show the demo mid-story (lesson approved) rather than the first frame.
    for (let i = 0; i < 6; i++) await page.getByRole('button', { name: 'Next step' }).click();
    const width = page.viewportSize()!.width;
    for (const [i, sel] of SECTIONS.entries()) {
      // After the header itself, unstick it so it doesn't cover other sections.
      if (i === 1) await page.addStyleTag({ content: 'header{position:static!important}' });
      const name = sel.replace(/[^a-z-]/gi, '').replace(/^-+/, '') || 'section';
      await page
        .locator(sel)
        .first()
        .screenshot({ path: `screenshots/${width}/${scheme}/${String(i + 1).padStart(2, '0')}-${name}.png` });
    }
  });
}
