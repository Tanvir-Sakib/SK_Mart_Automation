import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Add product to cart', { tag: ['@smoke', '@critical'] }, async ({ page, productPage, cartPage }) => {

  await page.goto('/');

  await productPage.openProduct(products.keyboard);

  await productPage.addToCart();

  await cartPage.openCart();

  await expect(
    page.getByRole('heading', { name: /Random Keyboard/i }).first()
  ).toBeVisible();

  // Quantity controls confirm item is active in cart (not just a heading match)
  await expect(page.getByRole('button', { name: '+' }).first()).toBeVisible();

});
