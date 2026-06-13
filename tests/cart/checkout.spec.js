import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Checkout flow', { tag: ['@smoke', '@critical'] }, async ({ page, productPage, cartPage }) => {

  await page.goto('/');

  await productPage.openProduct(products.keyboard);

  await productPage.addToCart();

  await cartPage.openCart();

  await cartPage.checkout();

  // Heading + city selector confirms we're on the real checkout form
  await expect(
    page.getByRole('heading', { name: /checkout/i }).first()
  ).toBeVisible();

  await expect(page.getByRole('combobox').first()).toBeVisible();

  // Product carried over from cart into checkout summary
  await expect(page.getByText(products.keyboard).first()).toBeVisible();

});
