import { Page } from "@playwright/test";

export const PRACTICE_SELECTORS = {
  heading: "h1",
  testLoginLink: 'a[href*="practice-test-login"]',
  testExceptionsLink: 'a[href*="practice-test-exceptions"]',

  home__btn: (page: Page) => page.getByRole("listitem", { name: "Home" }),
  practice__btn: (page: Page) =>
    page.getByRole("listitem", { name: "Practice" }),
  courses__btn: (page: Page) => page.getByRole("listitem", { name: "Courses" }),
  blog__btn: (page: Page) => page.getByRole("listitem", { name: "Blog" }),
  contact__btn: (page: Page) => page.getByRole("listitem", { name: "Contact" }),
  practice__txt: (page: Page) =>
    page.getByRole("heading", { name: "Practice" }),
  test_login_page__btn: (page: Page) =>
    page.getByRole("link", { name: "Test Login Page" }),
  test_exceptions__btn: (page: Page) =>
    page.getByRole("link", { name: "Test Exceptions" }),
  test_table__btn: (page: Page) =>
    page.getByRole("link", { name: "Test Table" }),
  test_login_page__txt: (page: Page) =>
    page.locator(`(//*[@class="post-content"]/*/div/p)[2]`),
  test_exceptions__txt: (page: Page) =>
    page.locator(`(//*[@class="post-content"]/*/div/p)[4]`),
  test_table__txt: (page: Page) =>
    page.locator(`(//*[@class="post-content"]/*/div/p)[6]`),
};
