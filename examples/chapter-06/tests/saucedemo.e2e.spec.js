const { test, expect } = require('@playwright/test');
const { login } = require('../../../tests/shared/login');

test('E2E: standard_user สามารถซื้อสินค้าได้ครบ flow', async ({ page }) => {
  await login(page);
  const cards = page.getByTestId('product-card');
  await expect(cards).toHaveCount(4);

  const prices = page.getByTestId('product-price');
  const originalPrices = (await prices.allTextContents()).map(text => Number(text.replace('$', '')));
  expect(originalPrices.every(Number.isFinite)).toBe(true);
  const sortedPrices = [...originalPrices].sort((a, b) => a - b);
  await page.getByTestId('product-sort').selectOption('lohi');
  await expect(prices).toHaveText(sortedPrices.map(price => `$${price.toFixed(2)}`));

  const backpack = cards.filter({ hasText: 'Sauce Labs Backpack' });
  await backpack.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await expect(page.getByTestId('cart-badge')).toHaveText('1');

  await page.getByTestId('cart-link').click();
  await expect(page.getByRole('heading', { name: 'Your cart', exact: true })).toBeVisible();
  await expect(page.getByTestId('cart-item')).toContainText('Sauce Labs Backpack');

  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await page.getByLabel('First name', { exact: true }).fill('Dana');
  await page.getByLabel('Last name', { exact: true }).fill('Tester');
  await page.getByLabel('Postal code', { exact: true }).fill('10110');
  await page.getByRole('button', { name: 'Finish', exact: true }).click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order');

  await page.goto('/inventory.html');
  await page.getByRole('button', { name: 'Logout', exact: true }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
});

test('Negative: locked_out_user ไม่สามารถเข้าสู่ระบบได้', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Username').fill('locked_out_user');
  await page.getByLabel('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.getByTestId('error')).toContainText(/locked out/i);
});

test('Smoke: performance_glitch_user เข้าสู่ Products ได้', async ({ page }) => {
  await login(page, 'performance_glitch_user');
  await expect(page.getByRole('heading', { name: 'Products', exact: true })).toBeVisible();
});

test('Sanity: การ์ดสินค้าและปุ่มควรมองเห็นในทุก browser', async ({ page }) => {
  await login(page);
  const firstItem = page.getByTestId('product-card').first();
  await expect(firstItem.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
});
