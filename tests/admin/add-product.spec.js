import { test, expect } from '../../utils/fixtures';
import path from 'path';

// Unique name per run so parallel runs don't collide in the product list
const newProduct = {
  name: `Test Product ${Date.now()}`,
  price: 999,
  stock: 5,
  category: 'Accessories',
  description: 'Created by automation',
  imagePath: path.resolve('tests/fixtures/test-product.png'),
};

test('Admin can add a new product', { tag: ['@regression', '@admin'] }, async ({ page, adminPage }) => {

  await page.goto('/admin');

  await adminPage.addProduct(newProduct);

  await expect(
    page.getByRole('heading', { name: /manage products/i })
  ).toBeVisible();

  // The newly added product should appear in the products table
  // (.first() handles cases where the server creates a duplicate row)
  await expect(
    page.getByRole('row').filter({ hasText: newProduct.name }).first()
  ).toBeVisible();

});

// Remove test products after each run to keep the product list clean
// and prevent accumulated test data from pushing real products off the homepage
test.afterEach(async ({ adminPage }) => {
  await adminPage.deleteProduct(newProduct.name);
});
