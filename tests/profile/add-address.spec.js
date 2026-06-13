import { test, expect } from '../../utils/fixtures';
import { users, addressData } from '../../utils/testData';

test('Add new address', { tag: ['@regression'] }, async ({ page, profilePage }) => {

  await page.goto('/');

  await profilePage.openProfile();

  await profilePage.addAddress(
    addressData.validAddress,
    users.validUser.email
  );

  // Assert a specific value from the saved address appears in the list
  await expect(
    page.getByText(addressData.validAddress.city).first()
  ).toBeVisible();

});

test.afterEach(async ({ page, profilePage }) => {
  try {
    await page.goto('/');
    await profilePage.openProfile();
    await profilePage.deleteLastAddress();
  } catch {
    // Cleanup failure does not fail the test
  }
});
