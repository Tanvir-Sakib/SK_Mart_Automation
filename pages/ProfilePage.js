export class ProfilePage {

  constructor(page) {
    this.page = page;
  }

  async openProfile() {
    await this.page.getByRole('link', { name: /my profile/i }).click();
  }

  async addAddress(address, email) {
    await this.page.getByRole('button', { name: /add new address/i }).click();

    await this.page.getByRole('textbox', { name: /full name/i }).fill(address.fullName);
    await this.page.getByRole('textbox', { name: /street address/i }).fill(address.street);
    await this.page.getByRole('textbox', { name: /city/i }).fill(address.city);
    await this.page.getByRole('textbox', { name: /postal code/i }).fill(address.postal);
    await this.page.getByRole('textbox', { name: /phone number/i }).fill(address.phone);
    await this.page.getByRole('textbox', { name: /^email$/i }).fill(email);

    // Scope checkbox to the address form to avoid matching unrelated checkboxes
    await this.page
      .locator('form')
      .filter({ has: this.page.getByRole('textbox', { name: /full name/i }) })
      .getByRole('checkbox')
      .check();

    await this.page.getByRole('button', { name: /save/i }).click();
  }

  async deleteLastAddress() {
    const deleteButtons = this.page.getByRole('button', { name: /delete/i });
    const count = await deleteButtons.count();
    if (count > 0) {
      const dialogPromise = this.page.waitForEvent('dialog', { timeout: 3000 }).catch(() => null);
      await deleteButtons.last().click();
      const dialog = await dialogPromise;
      if (dialog) await dialog.accept();
    }
  }

  async updatePhone(name) {
    // Scope to the profile update form so we don't accidentally fill an unrelated input
    const profileForm = this.page
      .locator('form')
      .filter({ has: this.page.getByRole('button', { name: /update profile/i }) });
    await profileForm.getByRole('textbox').first().fill(name);
    await profileForm.getByRole('button', { name: /update profile/i }).click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async changePassword(currentPassword, newPassword) {
    // Scope by the change password button — avoids fragile form index (forms[1])
    const changePasswordForm = this.page
      .locator('form')
      .filter({ has: this.page.getByRole('button', { name: /change password/i }) });

    await changePasswordForm.locator('input[name="currentPassword"]').fill(currentPassword);
    await changePasswordForm.locator('input[name="newPassword"]').fill(newPassword);
    await changePasswordForm.locator('input[name="confirmPassword"]').fill(newPassword);
    await changePasswordForm.getByRole('button', { name: /change password/i }).click();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }
}
