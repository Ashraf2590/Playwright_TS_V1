import { Page, expect } from "playwright/test";

export class AlertsPage {

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(
      "https://the-internet.herokuapp.com/javascript_alerts"
    );
  }

  async handleAlert() {

    this.page.once("dialog", async dialog => {
      await dialog.accept();
    });

    await this.page.getByRole("button", {
      name: "Click for JS Alert"
    }).click();

    await expect(
      this.page.locator("#result")
    ).toHaveText("You successfully clicked an alert");
  }

  async handleConfirm() {

    this.page.once("dialog", async dialog => {
      await dialog.dismiss();
    });

    await this.page.getByRole("button", {
      name: "Click for JS Confirm"
    }).click();

    await expect(
      this.page.locator("#result")
    ).toHaveText("You clicked: Cancel");
  }

  async handlePrompt() {

    this.page.once("dialog", async dialog => {
      await dialog.accept("Ashraf");
    });

    await this.page.getByRole("button", {
      name: "Click for JS Prompt"
    }).click();

    await expect(
      this.page.locator("#result")
    ).toHaveText("You entered: Ashraf");
  }
}