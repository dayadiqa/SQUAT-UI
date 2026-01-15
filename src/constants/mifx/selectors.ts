import type { Page } from "@playwright/test";

export const LOGIN_SELECTORS = {
  username__inp: (page: Page) => page.getByTestId("username"),
  password__inp: (page: Page) => page.getByTestId("password"),
  login__btn: (page: Page) => page.getByTestId("login-button"),
  err__txt: (page: Page) => page.getByTestId("error"),
};

export const PRODUCTS_SELECTORS = {
  products__txt: (page: Page) => page.getByTestId("title"),
  menu__btn: (page: Page) => page.getByRole("button", { name: "Open Menu" }),
  logout__btn: (page: Page) => page.getByTestId("logout-sidebar-link"),
};
