
import { test, expect } from '@playwright/test';

test('Register, add product, checkout and place order', async ({ page }) => {
  test.setTimeout(120000);

  // Generate a unique email for every test run
  const email = `kanchan.qa.${Date.now()}@example.com`;

  // STEP 1: Open Signup / Login page
  await page.goto('https://www.automationexercise.com/login', {
    waitUntil: 'domcontentloaded'
  });

  // STEP 2: Register a new user
  await expect(
    page.locator('[data-qa="signup-name"]')
  ).toBeVisible({ timeout: 20000 });

  await page.locator('[data-qa="signup-name"]').fill('Kanchan');
  await page.locator('[data-qa="signup-email"]').fill(email);
  await page.locator('[data-qa="signup-button"]').click();

  // STEP 3: Verify account information page
  await expect(
    page.getByText('ENTER ACCOUNT INFORMATION')
  ).toBeVisible({ timeout: 20000 });

  // Fill account information
  await page.locator('#id_gender1').check();
  await page.locator('#password').fill('Test@12345');

  await page.locator('#days').selectOption('1');
  await page.locator('#months').selectOption('1');
  await page.locator('#years').selectOption('1995');

  await page.locator('#newsletter').check();
  await page.locator('#optin').check();

  // Fill address information
  await page.locator('#first_name').fill('Kanchan');
  await page.locator('#last_name').fill('Kumar');
  await page.locator('#company').fill('QA Testing');
  await page.locator('#address1').fill('123 Test Street');
  await page.locator('#address2').fill('Test Area');

  await page.locator('#country').selectOption({ label: 'India' });
  await page.locator('#state').fill('Delhi');
  await page.locator('#city').fill('New Delhi');
  await page.locator('#zipcode').fill('110001');
  await page.locator('#mobile_number').fill('9876543210');

  // STEP 4: Create account
  await expect(
    page.locator('[data-qa="create-account"]')
  ).toBeVisible({ timeout: 15000 });

  await page.locator('[data-qa="create-account"]').click();

  await expect(
    page.locator('[data-qa="account-created"]')
  ).toBeVisible({ timeout: 20000 });

  console.log('Account created successfully');

  await page.locator('[data-qa="continue-button"]').click();

  // Verify user is logged in
  await expect(
    page.locator('a[href="/delete_account"]')
  ).toBeVisible({ timeout: 20000 });

  console.log('User logged in successfully');

  // STEP 5: Open Products page
  await page.goto('https://www.automationexercise.com/products');

  await expect(
    page.locator('#search_product')
  ).toBeVisible({ timeout: 20000 });

  // STEP 6: Search for Blue Top
  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  const product = page.locator('.product-image-wrapper')
    .filter({ hasText: 'Blue Top' })
    .first();

  await expect(product).toBeVisible();

  // STEP 7: Add product to cart
  await product.locator('.productinfo a.add-to-cart').click();

  await expect(
    page.getByText('Your product has been added to cart')
  ).toBeVisible({ timeout: 15000 });

  console.log('Product added to cart');

  await page.getByRole('button', {
    name: 'Continue Shopping'
  }).click();

  // STEP 8: Open Cart
  await page.goto('https://www.automationexercise.com/view_cart');

  await expect(page).toHaveURL(/view_cart/);

  await expect(
    page.locator('#cart_info')
  ).toContainText('Blue Top');

  console.log('Product verified in cart');

  // STEP 9: Proceed to Checkout
  await page.locator('a.check_out').click();

  await expect(
    page.locator('#address_delivery')
  ).toContainText('Kanchan', { timeout: 20000 });

  await expect(
    page.getByText('Review Your Order')
  ).toBeVisible();

  console.log('Checkout page opened successfully');

  // STEP 10: Add order comment
  await page.locator('textarea[name="message"]')
    .fill('Please deliver the order carefully.');


  
  // STEP 11: Click Place Order
  await page.locator('a[href="/payment"]').click();

  // Wait until the payment page opens
  await page.waitForURL(/\/payment$/, { timeout: 20000 });

  await expect(
    page.locator('input[name="name_on_card"]')
  ).toBeVisible({ timeout: 20000 });

  console.log('Payment page opened successfully');

  // STEP 12: Enter demo payment details
  await page.locator('input[name="name_on_card"]')
    .fill('Kanchan Kumar');

  await page.locator('input[name="card_number"]')
    .fill('4111111111111111');

  await page.locator('input[name="cvc"]')
    .fill('123');

  await page.locator('input[name="expiry_month"]')
    .fill('12');

  await page.locator('input[name="expiry_year"]')
    .fill('2030');

  // STEP 13: Pay and confirm order
  await page.locator('[data-qa="pay-button"]').click();

  // Wait for order confirmation page
  await page.waitForURL(/payment_done/, { timeout: 20000 });

  await expect(
    page.getByText('Congratulations! Your order has been confirmed!')
  ).toBeVisible({ timeout: 20000 });

  console.log('ORDER PLACED SUCCESSFULLY');

  // STEP 14: Delete the demo account
  await expect(
    page.locator('a[href="/delete_account"]')
  ).toBeVisible();

  await page.locator('a[href="/delete_account"]').click();

  // Wait for account deletion page
  await page.waitForURL(/delete_account/, { timeout: 20000 });

  await expect(
    page.locator('[data-qa="account-deleted"]')
  ).toBeVisible({ timeout: 20000 });

  console.log('Demo account deleted successfully');

  // Continue after account deletion
  await page.locator('[data-qa="continue-button"]').click();

  console.log('CHECKOUT TEST COMPLETED SUCCESSFULLY');
});
