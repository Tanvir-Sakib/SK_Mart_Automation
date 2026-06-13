import { test, expect } from '../../utils/fixtures';

test('Admin can update order status to delivered', { tag: ['@regression', '@admin'] }, async ({ page, adminPage }) => {

  await page.goto('/admin');

  await adminPage.updateFirstOrderStatus('delivered');

  // Use the Page Object getter — selector stays in one place
  await expect(adminPage.firstOrderCombobox).toHaveValue('delivered');

});
