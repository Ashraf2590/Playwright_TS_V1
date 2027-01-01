import { Before, After, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "playwright";
import { CustomWorld } from "./world";
import { logger } from "../utilities/Logger";

setDefaultTimeout(30 * 1000);

Before(async function (this: CustomWorld, scenario) {
  logger.info(`Starting scenario: ${scenario.pickle.name}`);
  this.browser = await chromium.launch({ headless: process.env.CI ? true : false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    logger.error(`Scenario failed: ${scenario.pickle.name}`);
  } else {
    logger.info(`Scenario passed: ${scenario.pickle.name}`);
  }
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});