import { test, expect } from '../../utils/fixtures';

test('Admin can update shipping fee for a city', { tag: ['@regression', '@admin'] }, async ({ page, adminPage }) => {

  await page.goto('/admin');

  await adminPage.updateCityShippingFee('Dhaka', 100);

  const dhakaRow = page.getByRole('row').filter({ hasText: /^Dhaka/ }).first();

  // Row stays in edit mode after Enter — assert the spinbutton value directly
  await expect(dhakaRow.getByRole('spinbutton')).toHaveValue('100');

});
