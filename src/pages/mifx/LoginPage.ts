import { Locator, expect, type Page } from "@playwright/test";
import { LOGIN_SELECTORS } from "../../constants/mifx/selectors";
import { ENV } from "../../constants/env";

export class LoginPage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get username__inp(): Locator {
    return LOGIN_SELECTORS.username__inp(this.page);
  }
  get password__inp(): Locator {
    return LOGIN_SELECTORS.password__inp(this.page);
  }
  get login__btn(): Locator {
    return LOGIN_SELECTORS.login__btn(this.page);
  }
  get err__txt(): Locator {
    return LOGIN_SELECTORS.err__txt(this.page);
  }

  async open() {
    await this.page.goto(`${ENV.BASE_URL}`);
  }
  async verifyPageLoaded() {
    await expect(this.login__btn).toHaveText("Login");
  }

  async fillUsername(value: string) {
    await this.username__inp.fill(value);
  }
  async fillPassword(value: string) {
    await this.password__inp.fill(value);
  }
  async clickLogin() {
    await this.login__btn.click();
  }

  async verifyErrMsgEmptyUsername() {
    await expect(this.err__txt).toHaveText(
      "Epic sadface: Username is required",
    );
  }
  async verifyErrMsgEmptyPassword() {
    await expect(this.err__txt).toHaveText(
      "Epic sadface: Password is required",
    );
  }
  async verifyErrMsgInvalidCreds() {
    await expect(this.err__txt).toHaveText(
      "Epic sadface: Username and password do not match any user in this service",
    );
  }
}
