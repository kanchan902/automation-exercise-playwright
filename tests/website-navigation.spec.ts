import { test, expect } from '@playwright/test';

test('Open Automation Exercise website and navigate to Products', async ({ page }) => {

  // Open the website
  await page.goto('https://www.automationexercise.com/');

  // Verify homepage
  await expect(page).toHaveTitle(/Automation Exercise/);

  // Click Products
  await page.getByRole('link', { name: 'Products' }).click();

  // Verify products page
  await expect(page).toHaveURL(/products/);

  // Verify product list is visible
  await expect(page.locator('.features_items')).toBeVisible();

});
