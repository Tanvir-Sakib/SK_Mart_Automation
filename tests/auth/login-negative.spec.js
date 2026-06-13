import { test, expect } from '../../utils/fixtures';
import { users } from '../../utils/testData';

// Fresh session — these tests verify login failure behaviour
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login - negative cases', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('Login with wrong password keeps user unauthenticated', { tag: ['@regression'] }, async ({ page, loginPage }) => {
    page.once('dialog', dialog => dialog.accept());
    await loginPage.attempt(users.validUser.email, 'wrongpassword123');
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 5000 });
  });

  test('Login with non-existent email keeps user unauthenticated', { tag: ['@regression'] }, async ({ page, loginPage }) => {
    page.once('dialog', dialog => dialog.accept());
    await loginPage.attempt('nobody@nowhere.com', 'anypassword');
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 5000 });
  });

  test('Login with empty fields does not authenticate', { tag: ['@regression'] }, async ({ page, loginPage }) => {
    await loginPage.loginBtn.click();
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 3000 });
  });

});
