export class ProductPage {

  constructor(page) {
    this.page = page;
  }

  async openProduct(productName) {
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    // Handle transient "Error Loading Products" (Vercel cold-start) by retrying once
    if (await this.page.getByRole('heading', { name: /error loading products/i }).isVisible()) {
      await this.page.getByRole('button', { name: /try again/i }).click();
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    }
    // Homepage shows a limited number of products; fall back to search if not visible
    if (await this.page.getByRole('img', { name: productName }).count() === 0) {
      await this.searchProduct(productName);
    }
    await this.page.getByRole('img', { name: productName }).click();
  }

  async addToCart() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.page.getByRole('button', { name: /add to cart/i }).click();
    const dialog = await dialogPromise;
    if (/out of stock|unavailable/i.test(dialog.message())) {
      await dialog.dismiss();
      throw new Error(`addToCart failed — product unavailable: "${dialog.message()}"`);
    }
    await dialog.accept();
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async searchProduct(name) {
    await this.page.getByRole('textbox', { name: /search products/i }).fill(name);
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async filterCategory(category) {
    await this.page.getByRole('button', { name: category }).click();
  }
}
