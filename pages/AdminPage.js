export class AdminPage {
  constructor(page) {
    this.page = page;

    // Nav links
    this.manageProductsLink = page.getByRole('link', { name: /manage products/i });
    this.manageOrdersLink   = page.getByRole('link', { name: /manage orders/i });
    this.shippingSettingsLink = page.getByRole('link', { name: /shipping settings/i });
    this.adminPanelLink     = page.getByRole('link', { name: /admin panel/i });
    this.logoutBtn          = page.getByRole('button', { name: /logout/i });
  }

  async gotoAdminPanel() {
    await this.page.goto('/admin');
  }

  // ── Products ─────────────────────────────────────────────────────────────

  async editProductStock(productName, stockValue) {
    await this.page.goto('/admin');
    await this.manageProductsLink.click();
    // Scope the edit click to the target product row so we don't rely on table ordering
    const row = this.page.getByRole('row').filter({ hasText: productName });
    await row.getByRole('button', { name: /edit/i }).click();

    // Edit form shows both Price and Stock inputs; use placeholder to target Stock specifically
    const stockInput = this.page.getByPlaceholder('Stock');
    await stockInput.clear();
    await stockInput.fill(String(stockValue));

    const dialogPromise = this.page.waitForEvent('dialog');
    await this.page.getByRole('button', { name: /save/i }).click();
    const dialog = await dialogPromise;
    await dialog.accept();
  }

  async deleteProduct(productName) {
    // Always start from /admin so the sidebar nav link is a proper <a> tag
    await this.page.goto('/admin');
    await this.manageProductsLink.click();
    const matchingRows = this.page.getByRole('row').filter({ hasText: productName });
    const count = await matchingRows.count();
    for (let i = 0; i < count; i++) {
      const dialogPromise = this.page.waitForEvent('dialog');
      await matchingRows.first().getByRole('button', { name: /delete/i }).click();
      const dialog = await dialogPromise;
      await dialog.accept();
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    }
  }

  // ── Orders ────────────────────────────────────────────────────────────────

  // Exposed as a getter so specs can assert the value without duplicating the selector
  get firstOrderCombobox() {
    return this.page
      .getByRole('row')
      .filter({ has: this.page.getByRole('combobox') })
      .first()
      .getByRole('combobox');
  }

  async updateFirstOrderStatus(status) {
    await this.manageOrdersLink.click();
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.firstOrderCombobox.selectOption(status);
    const dialog = await dialogPromise;
    await dialog.accept();
  }

  async addProduct({ name, price, stock, category, description = '', imagePath }) {
    await this.manageProductsLink.click();
    // Button label on the products page is exactly "+ Add Product"
    await this.page.getByRole('button', { name: '+ Add Product' }).click();

    // Form uses placeholder attributes, not accessible labels
    await this.page.getByPlaceholder('Title').fill(name);
    await this.page.getByPlaceholder('Price').fill(String(price));
    await this.page.getByPlaceholder('Stock').fill(String(stock));
    if (description) {
      await this.page.getByPlaceholder('Description').fill(description);
    }
    if (category) {
      await this.page.getByRole('combobox').selectOption(category);
    }
    if (imagePath) {
      await this.page.locator('input[type="file"]').setInputFiles(imagePath);
    }

    const dialogPromise = this.page.waitForEvent('dialog');
    await this.page.getByRole('button', { name: 'Save' }).click();
    const dialog = await dialogPromise;
    await dialog.accept();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    // SK Mart UI bug: accepting the save dialog stores the product but doesn't dismiss the modal.
    // Navigate back to /admin so the modal (React state) is destroyed and the list reloads fresh.
    await this.page.goto('/admin');
    await this.manageProductsLink.click();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  // ── Shipping ──────────────────────────────────────────────────────────────

  async updateCityShippingFee(cityName, feeValue) {
    await this.shippingSettingsLink.click();

    const row = this.page.getByRole('row').filter({ hasText: cityName });
    await row.getByRole('button', { name: /edit/i }).click();

    const feeInput = row.getByRole('spinbutton');
    await feeInput.clear();
    await feeInput.fill(String(feeValue));
    await feeInput.press('Enter');
  }
}
