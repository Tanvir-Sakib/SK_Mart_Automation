import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

test('Admin can update product stock', { tag: ['@smoke', '@admin'] }, async ({ page, adminPage }) => {

  await page.goto('/admin');

  // Reset both products to 100 so order-placing tests don't deplete stock across runs
  await adminPage.editProductStock(products.keyboard, 100);
  await adminPage.editProductStock(products.laptop, 100);

  await expect(
    page.getByRole('heading', { name: /manage products/i })
  ).toBeVisible();

  await expect(
    page.getByRole('row').filter({ hasText: products.keyboard })
  ).toContainText('100');

  await expect(
    page.getByRole('row').filter({ hasText: products.laptop })
  ).toContainText('100');

});
