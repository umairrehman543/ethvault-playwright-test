import { test, expect } from '@playwright/test';

test('Deposit button is present and clickable on the dashboard', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.getByRole('heading', { name: 'Actions' })).toBeVisible();

  const depositButton = page.locator('main >> text=Deposit').first();
  await expect(depositButton).toBeVisible();
  await depositButton.click();

  await page.waitForTimeout(2000); // Let UI respond to click
});
