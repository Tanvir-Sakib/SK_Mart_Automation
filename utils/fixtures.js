import { test as base, expect } from '@playwright/test';
import { LoginPage }    from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ProductPage }  from '../pages/ProductPage';
import { CartPage }     from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderPage }    from '../pages/OrderPage';
import { ProfilePage }  from '../pages/ProfilePage';
import { AdminPage }    from '../pages/AdminPage';

export const test = base.extend({
  loginPage:    async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  productPage:  async ({ page }, use) => use(new ProductPage(page)),
  cartPage:     async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  orderPage:    async ({ page }, use) => use(new OrderPage(page)),
  profilePage:  async ({ page }, use) => use(new ProfilePage(page)),
  adminPage:    async ({ page }, use) => use(new AdminPage(page)),
});

export { expect } from '@playwright/test';
