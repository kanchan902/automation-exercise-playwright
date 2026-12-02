
import { test, expect } from '@playwright/test';

test('Add Blue Top product to cart', async ({ page }) => {

  test.setTimeout(90000);

  // Open Products page directly
  await page.goto('https://www.automationexercise.com/products');

  // Verify Products page
  await expect(page).toHaveURL(/products/);

  // Wait for search box
  const searchBox = page.locator('#search_product');
  await expect(searchBox).toBeVisible({ timeout: 20000 });

  // Search for Blue Top
  await searchBox.fill('Blue Top');
  await page.locator('#submit_search').click();

  await page.waitForTimeout(3000);

  // Find Blue Top
  const product = page.locator('.product-image-wrapper')
    .filter({ hasText: 'Blue Top' })
    .first();

  await expect(product).toBeVisible();

  // Pause so you can see the product
  await page.waitForTimeout(3000);

  // Click Add to cart
  await product.locator('.productinfo a.add-to-cart').click();

  // Verify success message
  await expect(
    page.getByText('Your product has been added to cart')
  ).toBeVisible();

  // Keep confirmation visible for 5 seconds
  await page.waitForTimeout(5000);

  // Continue shopping
  await page.getByRole('button', {
    name: 'Continue Shopping'
  }).click();

  await page.waitForTimeout(2000);

  // Open shopping cart
  await page.locator('a[href="/view_cart"]').first().click();

  // Verify product in cart
  await expect(page.locator('#cart_info_table'))
    .toContainText('Blue Top');

  // Keep cart visible for 10 seconds
  await page.waitForTimeout(10000);

});
