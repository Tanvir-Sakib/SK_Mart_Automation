import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Update cart quantity', { tag: ['@regression'] }, async ({ page, productPage, cartPage }) => {

  await page.goto('/');
  await productPage.openProduct(products.keyboard);
  await productPage.addToCart();
  await cartPage.openCart();

  const decreaseBtn = page
    .getByRole('heading', { name: new RegExp(products.keyboard, 'i') })
    .first()
    .locator('xpath=ancestor::div[.//button[normalize-space()="Remove"]][1]//button[normalize-space()="-"]');

  await cartPage.increaseQuantity(products.keyboard);
  await page.waitForLoadState('networkidle');

  // After increasing, the "-" button must be enabled (qty ≥ 2)
  await expect(decreaseBtn).toBeEnabled();

  await cartPage.decreaseQuantity(products.keyboard);
  await page.waitForLoadState('networkidle');

  // Keyboard still present in cart after decrease
  await expect(page.getByText(products.keyboard).first()).toBeVisible();

});
