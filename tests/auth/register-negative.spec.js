import { test, expect } from '../../utils/fixtures';
import { users } from '../../utils/testData';

// Fresh session — these tests verify registration validation
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Register - negative cases', () => {

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await page.getByRole('link', { name: /register/i }).first().click();
  });

  test('Register with already existing email keeps user unauthenticated', { tag: ['@regression'] }, async ({ page, loginPage, registerPage }) => {
    page.once('dialog', dialog => dialog.accept());
    await registerPage.attemptRegister({
      name: 'Test User',
      email: users.validUser.email,
      password: 'test123'
    });
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 5000 });
  });

  test('Register with password shorter than 6 characters is blocked', { tag: ['@regression'] }, async ({ page, loginPage, registerPage }) => {
    page.once('dialog', dialog => dialog.accept());
    await registerPage.attemptRegister({
      name: 'Test User',
      email: 'newuser@test.com',
      password: 'abc'
    });
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 5000 });
  });

  test('Register with mismatched passwords keeps user unauthenticated', { tag: ['@regression'] }, async ({ page, loginPage, registerPage }) => {
    page.once('dialog', dialog => dialog.accept());
    await registerPage.attemptRegister({
      name: 'Test User',
      email: 'newuser2@test.com',
      password: 'pass123',
      confirmPassword: 'different456'
    });
    await expect(loginPage.logoutBtn).not.toBeVisible({ timeout: 5000 });
  });

});
