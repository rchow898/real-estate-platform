// client/tests/a11y.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility & Keyboard Compliance Gate', () => {
  test('should have zero WCAG 2.1 AA violations on the main listing page', async ({ page }) => {
    await page.goto('http://localhost');
    // Wait for property cards to finish rendering
    await expect(page.locator('article').first()).toBeVisible();

    // Run automated axe-core scan against WCAG 2.1 Level A & AA rules
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    // Fail the build and print exact violations if any exist
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('should allow keyboard navigation across property cards', async ({ page }) => {
    await page.goto('http://localhost');
    await expect(page.locator('article').first()).toBeVisible();

    // Tab into the first interactive control on the page (first property card favorite button)
    await page.keyboard.press('Tab');
    const firstFavoriteBtn = page.locator('article').first().getByRole('button');
    await expect(firstFavoriteBtn).toBeFocused();
  });
});
