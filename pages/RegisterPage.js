export class RegisterPage {
  constructor(page) {
    this.page = page;
  }

  // Fill and submit without waiting for navigation — used by negative tests
  async attemptRegister({ name = '', email = '', password = '', confirmPassword } = {}) {
    await this.page.getByRole('textbox', { name: /full name/i }).fill(name);
    await this.page.getByRole('textbox', { name: /^email$/i }).fill(email);
    await this.page.getByRole('textbox', { name: /password \(min 6 characters\)/i }).fill(password);
    await this.page.getByRole('textbox', { name: /confirm password/i }).fill(
      confirmPassword !== undefined ? confirmPassword : password
    );
    await this.page.getByRole('button', { name: /register/i }).click();
  }

  async register(user) {

    // Click the first matching register link to avoid strict-mode collisions
    await this.page.getByRole('link', { name: /register/i }).first().click();

    await this.page.getByRole('textbox', {
      name: /full name/i
    }).fill(user.name);

    await this.page.getByRole('textbox', {
      name: /^email$/i
    }).fill(user.email);

    await this.page.getByRole('textbox', {
      name: /password \(min 6 characters\)/i
    }).fill(user.password);

    await this.page.getByRole('textbox', {
      name: /confirm password/i
    }).fill(user.password);

    await this.page.getByRole('button', {
      name: /register/i
    }).click();
    await this.page.waitForURL(url => !url.toString().includes('/register'), { timeout: 15000 });
  }
}