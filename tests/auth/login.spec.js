import { test, expect } from '../../utils/fixtures';
import { users } from '../../utils/testData';

// Override storageState — this test validates the login flow itself
test.use({ storageState: { cookies: [], origins: [] } });

test('User login', { tag: ['@smoke', '@critical'] }, async ({ loginPage }) => {

  await loginPage.goto();

  await loginPage.login(
    users.validUser.email,
    users.validUser.password
  );

  await expect(loginPage.logoutBtn).toBeVisible();

});
