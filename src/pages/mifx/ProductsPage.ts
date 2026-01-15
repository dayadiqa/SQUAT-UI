import { LoginPage } from "./LoginPage";
import { Locator, expect } from "@playwright/test";
import { PRODUCTS_SELECTORS } from "../../constants/mifx/selectors";

export class ProductsPage extends LoginPage {
  get products__txt(): Locator {
    return PRODUCTS_SELECTORS.products__txt(this.page);
  }
  get menu__btn(): Locator {
    return PRODUCTS_SELECTORS.menu__btn(this.page);
  }
  get logout__btn(): Locator {
    return PRODUCTS_SELECTORS.logout__btn(this.page);
  }

  async clickMenu() {
    await this.page.waitForLoadState("networkidle");
    await this.menu__btn.click();
  }
  async clickLogout() {
    await this.logout__btn.click();
    await this.page.waitForLoadState("networkidle");
  }

  async verifyProductsTitle() {
    await expect(this.products__txt).toHaveText("Products");
  }
  async verifyLogout() {
    await expect(this.logout__btn).toBeVisible();
  }
  async verifyProductsUrl() {
    await expect(this.page).toHaveURL(
      "https://www.saucedemo.com/inventory.html",
    );
  }
}
