
import { test, expect } from '@playwright/test';

test('Add Blue Top product to cart', async ({ page }) => {
  test.setTimeout(60000);

  // STEP 1: Open website
  await page.goto('https://www.automationexercise.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });

  // STEP 2: Open Products page
  await page.locator('a[href="/products"]').first().click();

  await expect(page.locator('#search_product'))
    .toBeVisible({ timeout: 20000 });

  // STEP 3: Search for Blue Top
  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  // STEP 4: Find Blue Top
  const product = page
    .locator('.product-image-wrapper')
    .filter({ hasText: 'Blue Top' })
    .first();

  await expect(product).toBeVisible({ timeout: 20000 });

  // STEP 5: Add product to cart
  await product.locator('a.add-to-cart').first().click();

  // STEP 6: Verify success message
  await expect(
    page.getByText('Your product has been added to cart')
  ).toBeVisible({ timeout: 20000 });

  console.log('Blue Top added to cart successfully');

  // STEP 7: Continue Shopping
  await page.getByRole('button', {
    name: 'Continue Shopping',
  }).click();

  // STEP 8: Open cart
  await page.locator('a[href="/view_cart"]').first().click();

  await expect(page).toHaveURL(/view_cart/, {
    timeout: 20000,
  });

  // STEP 9: Verify product in cart
  await expect(page.locator('#cart_info'))
    .toContainText('Blue Top', { timeout: 20000 });

  console.log('Blue Top verified in cart');
});
