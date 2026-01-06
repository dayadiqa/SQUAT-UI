import { test } from "@playwright/test";
import { PracticePage } from "../pages/PracticePage";

test.describe("Practice Page", () => {
  test(
    "User can open practice page and navigate to Test Login",
    {
      tag: "@test",
    },
    async ({ page }) => {
      const practicePage = new PracticePage(page);

      await practicePage.open();
      await practicePage.verifyPageLoaded();
      await practicePage.clickTestLogin();
    },
  );
});
