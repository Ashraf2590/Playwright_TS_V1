import { Page, expect } from "playwright/test";

export class WindowsPage {

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(
      "https://the-internet.herokuapp.com/windows"
    );
  }

  async handleNewWindow() {

    const [newPage] = await Promise.all([

      this.page.context().waitForEvent("page"),

      this.page.getByRole("link", {
        name: "Click Here"
      }).click()

    ]);

    await newPage.waitForLoadState();

    await expect(newPage).toHaveURL(/\/windows\/new/);

    await expect(
      newPage.getByRole("heading", {
        name: "New Window"
      })
    ).toBeVisible();

    await newPage.close();

    await expect(
      this.page.getByRole("heading", {
        name: "Opening a new window"
      })
    ).toBeVisible();
  }
}