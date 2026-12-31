import { test, expect } from '@playwright/test';

test('visit every stage and reopen a deep link', async ({ page }) => {
  const errors = [];
  page.on('response', r => { if (!r.ok() && r.status() !== 304) errors.push([r.status(), r.url()]); });
  await page.goto('/selab_lab6_402111345-pages/');
  for (const [link, heading] of [
    ['Verify', 'Catch defects early'],
    ['Release', 'Ship the tested image'],
    ['Recover', 'Restore a healthy version']
  ]) {
    await page.getByRole('link', { name: link }).click();
    await expect(page.locator('h1')).toHaveText(heading);
    await expect(page.locator('article')).toHaveCount(3);
  }
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Restore a healthy version');
  expect(errors).toEqual([]);
});
