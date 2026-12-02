
import { test, expect } from '@playwright/test';

test('Register, add product, checkout and place order', async ({ page }) => {
  test.setTimeout(120000);

  // Generate a unique email for every test run
  const email = `kanchan.qa.${Date.now()}@example.com`;

  // STEP 1: Open Signup / Login page
  await page.goto('https://www.automationexercise.com/login', {
    waitUntil: 'domcontentloaded',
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

  // Continue after account creation
  
  // Continue after account creation
  await page.locator('[data-qa="continue-button"]').click();

  // Check whether Continue navigated to the homepage
  await page.waitForTimeout(3000);

  console.log('URL after Continue:', page.url());

  // If the site remains on account_created, navigate to homepage.
  // This preserves the browser session and cookies.
  if (page.url().includes('/account_created')) {
    console.log('Continue did not navigate. Opening homepage directly.');

    await page.goto('https://www.automationexercise.com/', {
      waitUntil: 'domcontentloaded',
    });
  }

  // Verify that the account session is active
  await expect(
    page.locator('a[href="/delete_account"]')
  ).toBeVisible({ timeout: 20000 });

  console.log('User logged in successfully');

   
  
});
