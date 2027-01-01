import { Page, expect } from "playwright/test";

export class LoginPage {

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(
      "https://the-internet.herokuapp.com/login"
    );
  }

  async enterUsername(username: string) {
    await this.page.locator("#username").fill(username);
  }

  async enterPassword(password: string) {
    await this.page.locator("#password").fill(password);
  }

  async clickLogin() {
    await this.page.getByRole("button", {
      name: "Login"
    }).click();
  }

  async verifyLoginSuccess() {
    await expect(
      this.page.locator("#flash")
    ).toContainText("You logged into a secure area!");
  }

  async verifyLogoutButton() {
    await expect(
      this.page.getByRole("link", { name: "Logout" })
    ).toBeVisible();
  }
}