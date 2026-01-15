import { test } from "@playwright/test";
import { LoginPage } from "../../pages/mifx/LoginPage";
import { ProductsPage } from "../../pages/mifx/ProductsPage";
import { CREDS } from "../../constants/env";

test(
  "P-01 Login with valid credentials",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = `${CREDS.USERNAME}`;
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
  },
);

test(
  "P-02 Login using keyboard (Enter key)",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = `${CREDS.USERNAME}`;
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await page.keyboard.press("Enter");
  },
);

test(
  "P-03 Verify dashboard page title",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const username = `${CREDS.USERNAME}`;
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await productsPage.verifyProductsTitle();
  },
);

test(
  "P-04 Verify URL after login",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const username = `${CREDS.USERNAME}`;
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await productsPage.verifyProductsUrl();
  },
);

test(
  "P-05 Verify logout option visible",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const username = `${CREDS.USERNAME}`;
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await productsPage.clickMenu();
    await productsPage.verifyLogout();
    await productsPage.clickLogout();
    await loginPage.verifyPageLoaded();
  },
);

test(
  "N-06/07 Invalid username & password",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = `test`;
    const password = `1234`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await loginPage.verifyErrMsgInvalidCreds();
  },
);

test(
  "N-08 Empty username",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const password = `${CREDS.PASSWORD}`;

    await loginPage.open();
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await loginPage.verifyErrMsgEmptyUsername();
  },
);

test(
  "N-09 Empty password",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = `${CREDS.USERNAME}`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.clickLogin();
    await loginPage.verifyErrMsgEmptyPassword();
  },
);

test(
  "N-10 Invalid credentials",
  {
    tag: "@mifx",
  },
  async ({ page }) => {
    const loginPage = new LoginPage(page);
    const username = `test`;
    const password = `1234`;

    await loginPage.open();
    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickLogin();
    await loginPage.verifyPageLoaded();
  },
);
