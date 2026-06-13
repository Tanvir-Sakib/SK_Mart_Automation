import { test, expect } from '../../utils/fixtures';
import { createDynamicUser } from '../../utils/testData';

// Override storageState — this test validates the registration flow itself
test.use({ storageState: { cookies: [], origins: [] } });

test('User registration', { tag: ['@regression'] }, async ({ loginPage, registerPage }) => {

  const user = createDynamicUser();

  await loginPage.goto();

  await registerPage.register(user);

  await expect(loginPage.logoutBtn).toBeVisible();

});
