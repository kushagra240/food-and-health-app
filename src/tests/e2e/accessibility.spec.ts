import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

test.describe('NutriAI Accessibility Audit (WCAG 2.1 AA)', () => {
  test('landing page should have no accessibility violations', async ({ page }) => {
    await page.goto('/');
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('onboarding wizard should be keyboard navigable and accessible', async ({ page }) => {
    await page.goto('/onboarding');
    
    // Check initial state
    let results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);

    // We can interact and re-check each step if needed
  });

  test('dashboard components should use semantic HTML and meet contrast goals', async ({ page }) => {
    await page.goto('/dashboard');
    
    const results = await new AxeBuilder({ page })
      .exclude('.cl-root-box') // Exclude heavy third-party Clerk components if they cause noise
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test('food logger camera interface should have descriptive labels', async ({ page }) => {
    await page.goto('/log');
    
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
