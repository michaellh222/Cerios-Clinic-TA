import { Page, expect } from "@playwright/test";

export abstract class BaseDashboardPage {
  constructor(protected readonly page: Page) {}

  async signOut() {
    const signOutControl = this.page
      .getByRole("button", { name: /sign out|log out/i })
      .or(
        this.page.getByRole("link", { name: /sign out|log out/i })
      );

    await expect(signOutControl).toBeVisible();
    await signOutControl.click();

    // Generic assertion: user is back on login page
    await expect(this.page).toHaveURL(/login/i);
  }
}