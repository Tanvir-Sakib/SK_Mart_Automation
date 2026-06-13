import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('View product details', { tag: ['@regression'] }, async ({ page, productPage }) => {

  await page.goto('/');

  await productPage.openProduct(products.keyboard);

  await expect(
    page.getByRole('button', { name: /add to cart/i }).first()
  ).toBeVisible();

  await expect(
    page.getByText(/keyboard/i).first()
  ).toBeVisible();

});
