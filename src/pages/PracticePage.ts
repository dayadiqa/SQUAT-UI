import { Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ENV } from "../constants/env";
import { ROUTES } from "../constants/routes";
import { PRACTICE_SELECTORS } from "../constants/selectors";

export class PracticePage extends BasePage {
  get practice__txt(): Locator {
    return PRACTICE_SELECTORS.practice__txt(this.page);
  }

  get test_login_page__btn(): Locator {
    return PRACTICE_SELECTORS.test_login_page__btn(this.page);
  }

  async open() {
    await this.navigate(`${ENV.BASE_URL}${ROUTES.PRACTICE}`);
  }

  async verifyPageLoaded() {
    await expect(this.practice__txt).toHaveText("Practice");
  }

  async clickTestLogin() {
    await this.test_login_page__btn.click();
  }
}
