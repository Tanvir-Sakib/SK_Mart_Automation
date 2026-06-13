import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Remove item from cart', { tag: ['@regression'] }, async ({ page, productPage, cartPage }) => {

  await page.goto('/');
  await productPage.openProduct(products.laptop);
  await productPage.addToCart();
  await cartPage.openCart();

  const before = await page.getByRole('button', { name: 'Remove' }).count();
  await cartPage.removeItem(products.laptop);
  const after = await page.getByRole('button', { name: 'Remove' }).count();
  expect(after).toBeLessThan(before);

});
