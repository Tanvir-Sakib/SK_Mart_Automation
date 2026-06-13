import { test, expect } from '../../utils/fixtures';

test('User logout', { tag: ['@smoke'] }, async ({ page, loginPage }) => {

  await page.goto('/');

  await loginPage.logout();

  await expect(loginPage.loginBtn).toBeVisible();

});
