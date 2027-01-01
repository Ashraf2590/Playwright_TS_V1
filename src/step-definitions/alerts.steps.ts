import {
  Given,
  When,
  Then
} from "@cucumber/cucumber";

import { CustomWorld } from "../support/world";
import { AlertsPage } from "../pages/AlertsPage";
import { logger } from "../utilities/Logger";

let alertsPage: AlertsPage;

Given("I navigate to JavaScript alerts page",
  async function (this: CustomWorld) {

    logger.info("Navigating to JavaScript alerts page");
    alertsPage = new AlertsPage(this.page);
    await alertsPage.navigate();
    logger.info("Navigated to JavaScript alerts page");

  });

When("I accept JavaScript alert",
  async function () {

    await alertsPage.handleAlert();
    logger.info("Accepted JavaScript alert");

  });

When("I dismiss JavaScript confirmation",
  async function () {

    await alertsPage.handleConfirm();
    logger.info("Dismissed JavaScript confirmation");

  });

When("I enter text in JavaScript prompt",
  async function () {

    await alertsPage.handlePrompt();
    logger.info("Entered text in JavaScript prompt");

  });

Then("I should see the correct alert results",
  async function () {

    // Results are validated in the page methods.
    logger.info("Verified JavaScript alert results");

  });