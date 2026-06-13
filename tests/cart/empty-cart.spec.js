import { test, expect } from '../../utils/fixtures';

// Fresh session — a newly-registered user has an empty cart guaranteed,
// avoiding the shared-cart race condition with parallel tests
test.use({ storageState: { cookies: [], origins: [] } });

test('Checkout is blocked when cart is empty', { tag: ['@regression'] }, async ({ page, loginPage, registerPage }) => {

  const ts = Date.now();
  const freshUser = {
    name: `Cart${ts}`,
    email: `cart${ts}@test.com`,
    password: 'cart123',
  };

  await loginPage.goto();
  await registerPage.register(freshUser);

  // Cart page should show the empty state with a "Continue Shopping" button
  await page.goto('/cart');
  await expect(
    page.getByRole('button', { name: /continue shopping/i })
  ).toBeVisible();

  // Navigating to /checkout with no items should not present the Place Order button
  await page.goto('/checkout');
  await expect(
    page.getByRole('button', { name: /place order/i })
  ).not.toBeVisible({ timeout: 5000 });

});
