import { test, expect } from '../../utils/fixtures';
import { products, addressData } from '../../utils/testData';

test('Place order with selected delivery city', { tag: ['@regression'] }, async ({ page, productPage, cartPage, checkoutPage, orderPage }) => {

  await page.goto('/');
  await productPage.openProduct(products.keyboard);
  await productPage.addToCart();
  await cartPage.openCart();
  await cartPage.checkout();

  await checkoutPage.fillShippingDetails({ city: addressData.validAddress.city });

  await orderPage.placeOrder();

  await orderPage.openOrders();

  await expect(
    page.getByRole('heading', { name: /my orders/i })
  ).toBeVisible();

});
