import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Filter products by category', { tag: ['@smoke'] }, async ({ page, productPage }) => {

  await page.goto('/');

  await productPage.filterCategory('Accessories');

  // A product in the Accessories category should appear
  await expect(
    page.getByRole('img', { name: new RegExp(products.keyboard, 'i') }).first()
  ).toBeVisible();

  // Laptop is a different category — should be hidden after filter
  await expect(
    page.getByRole('img', { name: new RegExp(products.laptop, 'i') })
  ).not.toBeVisible();

});
