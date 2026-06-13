export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.placeOrderButton = page.getByRole('button', { name: /place order/i });
  }

  async goto() {
    await this.page.goto('/checkout');
  }

  async fillShippingDetails({ city } = {}) {
    const combobox = this.page.getByRole('combobox').first();
    // Options are saved addresses like "Sakib - Basabo, Dhaka" — not bare city names
    const optionTexts = await combobox.locator('option').allTextContents();
    const match = city && optionTexts.find(t => t.includes(city));
    if (match) {
      await combobox.selectOption({ label: match });
    } else {
      // Fall back to first non-placeholder option
      await combobox.selectOption({ index: 1 });
    }
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}
