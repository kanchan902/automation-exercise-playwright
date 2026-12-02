
import { test, expect } from '@playwright/test';

test('Add Blue Top product to cart', async ({ page }) => {

  // Open website
  await page.goto('https://www.automationexercise.com/');

  // Open Products page
  await page.getByRole('link', { name: 'Products' }).click();

  // Search for Blue Top
  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  // Find Blue Top
  const product = page.locator('.product-image-wrapper')
    .filter({ hasText: 'Blue Top' })
    .first();

  await expect(product).toBeVisible();

  // Click Add to cart
  await product.getByText('Add to cart', { exact: true }).click();

  // Verify success message
  await expect(page.getByText('Your product has been added to cart'))
    .toBeVisible();

  // Click Continue Shopping
  await page.getByRole('button', { name: 'Continue Shopping' }).click();

  // Open cart
  await page.getByRole('link', { name: 'Cart' }).click();

  // Verify product appears in cart
  await expect(page.locator('#cart_info'))
    .toContainText('Blue Top');

});
