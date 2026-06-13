export class LoginPage {
  constructor(page) {
    this.page = page;

    // email inputs expose the textbox role; password inputs do not — type selector is appropriate
    this.email    = page.getByRole('textbox', { name: /email/i });
    this.password = page.locator('input[type="password"]');

    this.loginBtn  = page.getByRole('button', { name: /login/i });
    this.logoutBtn = page.getByRole('button', { name: /logout/i });
  }

  async goto() {
    await this.page.goto('/');
    // Navigate to the login form — the trigger may be a link or a button depending on auth state
    const loginLink = this.page
      .getByRole('link', { name: /login/i })
      .or(this.page.getByRole('button', { name: /login/i }));
    await loginLink.first().click({ timeout: 3000 }).catch(() => {});
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
    await this.page.waitForURL(url => !url.toString().includes('/login'), { timeout: 30000 });
  }

  // Fill and submit without waiting for navigation — used by negative tests
  async attempt(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async logout() {
    await this.logoutBtn.click();
  }
}
