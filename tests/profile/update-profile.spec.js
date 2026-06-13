import { test, expect } from '../../utils/fixtures';
import { users } from '../../utils/testData';

test('Update profile information', { tag: ['@regression'] }, async ({ page, profilePage }) => {

  await page.goto('/');

  await profilePage.openProfile();

  await profilePage.updatePhone(users.validUser.name);

  // After networkidle the profile form should show the updated value
  const profileForm = page
    .locator('form')
    .filter({ has: page.getByRole('button', { name: /update profile/i }) });

  await expect(profileForm.getByRole('textbox').first()).toHaveValue(users.validUser.name);

});
