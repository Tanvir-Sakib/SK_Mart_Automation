import { test, expect } from '../../utils/fixtures';

// Register a fresh dynamic user so the shared validUser account is never mutated.
// The user object is created inside the test so Date.now() runs at execution time,
// not at module-import time — avoiding email collisions when workers share the module cache.
test.use({ storageState: { cookies: [], origins: [] } });

test('User can change account password and login with new credentials', { tag: ['@regression'] }, async ({ page, loginPage, registerPage, profilePage }) => {

  const ts = Date.now();
  const testUser = {
    name: `Sakib${ts}`,
    email: `sakib${ts}@test.com`,
    password: 'sakib123',
    newPassword: 'sakib1234',
  };

  // Set up — register a throwaway account
  await loginPage.goto();
  await registerPage.register(testUser);

  // Change the password
  await page.goto('/');
  await profilePage.openProfile();
  await profilePage.changePassword(testUser.password, testUser.newPassword);

  // Verify the new password works for login
  await loginPage.logout();
  await loginPage.goto();
  await loginPage.login(testUser.email, testUser.newPassword);

  await expect(loginPage.logoutBtn).toBeVisible();

});
