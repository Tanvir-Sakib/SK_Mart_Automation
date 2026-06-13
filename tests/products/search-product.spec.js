import { test, expect } from '../../utils/fixtures';

test('Search product', { tag: ['@smoke'] }, async ({ page, productPage }) => {

  await page.goto('/');

  await productPage.searchProduct('keyboard');

  await expect(
    page.getByRole('img', { name: /keyboard/i }).first()
  ).toBeVisible();

  // Non-matching products should be filtered out
  await expect(page.getByRole('img', { name: /laptop/i })).not.toBeVisible();

});
