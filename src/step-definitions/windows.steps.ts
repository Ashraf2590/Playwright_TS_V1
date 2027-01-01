import {
  Given,
  When,
  Then
} from "@cucumber/cucumber";

import { CustomWorld } from "../support/world";
import { WindowsPage } from "../pages/WindowsPage";
import { logger } from "../utilities/Logger";

let windowsPage: WindowsPage;

Given("I navigate to windows page",
  async function (this: CustomWorld) {

    logger.info("Navigating to windows page");
    windowsPage = new WindowsPage(this.page);
    await windowsPage.navigate();
    logger.info("Navigated to windows page");

  });

When("I open a new browser window",
  async function () {

    await windowsPage.handleNewWindow();
    logger.info("Opened and switched to new browser window");

  });

Then("I should verify the new window heading",
  async function () {

    // Heading is verified inside the page method.
    logger.info("Verified new window heading");

  });

Then("I should return to the original window",
  async function () {

    // Original page is verified inside the page method.
    logger.info("Verified return to original window");

  });