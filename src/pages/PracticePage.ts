import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ENV } from "../constants/env";
import { ROUTES } from "../constants/routes";
import { PRACTICE_SELECTORS } from "../constants/selectors";

export class PracticePage extends BasePage {
  readonly heading: Locator;
  readonly testLoginLink: Locator;
  readonly testExceptionsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator(PRACTICE_SELECTORS.heading);
    this.testLoginLink = page.locator(PRACTICE_SELECTORS.testLoginLink);
    this.testExceptionsLink = page.locator(
      PRACTICE_SELECTORS.testExceptionsLink,
    );
  }

  async open() {
    await this.navigate(`${ENV.BASE_URL}${ROUTES.PRACTICE}`);
  }

  async verifyPageLoaded() {
    await expect(this.heading).toHaveText("Practice");
  }

  async clickTestLogin() {
    await this.testLoginLink.click();
  }
}
