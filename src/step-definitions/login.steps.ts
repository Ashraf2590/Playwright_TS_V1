import {
  Given,
  When,
  Then
} from "@cucumber/cucumber";

import { logger } from "../utilities/Logger";
import { CustomWorld } from "../support/world";
import { LoginPage } from "../pages/LoginPage";
import { ExcelReader } from "../utilities/ExcelReader";

let loginPage: LoginPage;

Given("I navigate to the login page",
  async function (this: CustomWorld) {
    logger.info("Login test started");
    loginPage = new LoginPage(this.page);
    await loginPage.navigate();
    logger.info("Navigated to login page");

  });

When("I enter valid credentials from Excel",
  async function () {
    logger.info("Reading login credentials from Excel");

    const data = ExcelReader.getLoginData("TC01");

    await loginPage.enterUsername(data.Username);
    await loginPage.enterPassword(data.Password);
    logger.info("Entered login credentials");

  });

When("I click on login",
  async function () {
    try {
      await loginPage.clickLogin();

      logger.info("Login button clicked successfully");

    } catch (error) {
      logger.error("Login failed", error);
      throw error;
    }
});

Then("I should see successful login message",
  async function () {

    await loginPage.verifyLoginSuccess();
    logger.info("Verified successful login message");

  });

Then("I should see logout button",
  async function () {

    await loginPage.verifyLogoutButton();
    logger.info("Verified logout button");

  });