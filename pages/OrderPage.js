export class OrderPage {

  constructor(page) {
    this.page = page;
  }

  async openOrders() {
    await this.page.getByRole('link', { name: /my orders/i }).click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async downloadInvoice() {
    // Clicking "Download Invoice" opens a preview modal; the actual file download
    // is triggered by the "Download PDF" button inside that modal.
    await this.page.getByRole('button', { name: /download invoice/i }).first().click();
    // Set up listener before clicking the real download trigger so the event is never missed
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('button', { name: /download pdf/i }).click();
    return downloadPromise;
  }

  async placeOrder() {
    // SPA: the URL stays at /checkout; page content updates in-place after order placement.
    // Wait for the order confirmation heading so tests that navigate away immediately
    // (e.g. openOrders()) don't race with the server persisting the order.
    await this.page.getByRole('button', { name: /place order/i }).first().click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
    await this.page
      .getByRole('heading', { name: /order summary/i })
      .first()
      .waitFor({ state: 'visible', timeout: 15000 });
  }
}
