import { test, expect } from '../../utils/fixtures';
import { products } from '../../utils/testData';

// Run serially — each test places an order (clears the shared cart),
// so the next test starts clean. Serial execution prevents cart races.
test.describe.serial('Order flows', () => {

  test('Place order successfully', { tag: ['@smoke', '@critical'] }, async ({ page, productPage, cartPage, orderPage }) => {

    await page.goto('/');
    await productPage.openProduct(products.keyboard);
    await productPage.addToCart();
    await cartPage.openCart();
    await cartPage.checkout();
    await orderPage.placeOrder();

    await expect(
      page.getByRole('heading', { name: /order summary/i }).first()
    ).toBeVisible();

    await expect(page.getByText(/keyboard/i).first()).toBeVisible();

  });

  test('User can view order history', { tag: ['@regression'] }, async ({ page, productPage, cartPage, orderPage }) => {

    await page.goto('/');
    await productPage.openProduct(products.laptop);
    await productPage.addToCart();
    await cartPage.openCart();
    await cartPage.checkout();
    await orderPage.placeOrder();

    await orderPage.openOrders();

    await expect(
      page.getByRole('heading', { name: /my orders|order history/i }).first()
    ).toBeVisible();

    await expect(
      page.getByText(/order #/i).first()
    ).toBeVisible();

  });

  test('Download invoice PDF', { tag: ['@regression'] }, async ({ page, productPage, cartPage, orderPage }) => {

    await page.goto('/');
    await productPage.openProduct(products.keyboard);
    await productPage.addToCart();
    await cartPage.openCart();
    await cartPage.checkout();
    await orderPage.placeOrder();

    await orderPage.openOrders();

    const download = await orderPage.downloadInvoice();

    expect(download.suggestedFilename()).toContain('.pdf');

  });

});
