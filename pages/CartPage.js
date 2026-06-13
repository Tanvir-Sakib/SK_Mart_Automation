export class CartPage {

  constructor(page) {
    this.page = page;
  }

  async openCart() {
    await this.page.goto('/cart');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async increaseQuantity(productName) {
    const btn = this.page
      .getByRole('heading', { name: new RegExp(productName, 'i') })
      .first()
      .locator('xpath=ancestor::div[.//button[normalize-space()="Remove"]][1]//button[normalize-space()="+"]');
    await btn.click();
  }

  async decreaseQuantity(productName) {
    const btn = this.page
      .getByRole('heading', { name: new RegExp(productName, 'i') })
      .first()
      .locator('xpath=ancestor::div[.//button[normalize-space()="Remove"]][1]//button[normalize-space()="-"]');
    await btn.click();
  }

  async removeItem(productName) {
    // Cart items have the product name as an h4; navigate up to the nearest ancestor div
    // that contains a Remove button, then click that specific button.
    const dialogPromise = this.page.waitForEvent('dialog').catch(() => null);
    const removeBtn = this.page
      .getByRole('heading', { name: new RegExp(productName, 'i') })
      .first()
      .locator('xpath=ancestor::div[.//button[normalize-space()="Remove"]][1]//button[normalize-space()="Remove"]');
    await removeBtn.click();
    const dialog = await dialogPromise;
    if (dialog) await dialog.accept();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async clearCart() {
    await this.page.goto('/cart');
    const removeBtn = this.page.getByRole('button', { name: 'Remove' });
    // Keep removing until no Remove buttons remain (handles accumulated state)
    while (await removeBtn.count() > 0) {
      const dialogPromise = this.page.waitForEvent('dialog').catch(() => null);
      await removeBtn.first().click();
      const dialog = await dialogPromise;
      if (dialog) await dialog.accept();
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    }
  }

  async checkout() {
    await this.page.getByRole('button', { name: /checkout/i }).first().click();
    await this.page.waitForURL(/checkout/, { timeout: 15000 });
  }
}