import { Page, Locator, expect } from "@playwright/test";
import { BaseDashboardPage } from   "../base.dashboard.page";

export class AssistantDashboardPage extends BaseDashboardPage {
  async waitUntilLoaded() {
    await expect(
      this.page.getByRole("heading", { name: /Dashboard/i })
    ).toBeVisible();
  }
}

export type NavigationItemKey =
  | "Dashboard"
  | "Appointments"
  | "Patients"
  | "Prescriptions"
  | "Reviews";

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly navigation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 });
    this.navigation = page.getByRole("navigation");
  }

  // Public API (used by tests)

  async waitUntilLoaded() {
    await expect(this.heading).toContainText(`Dashboard`);
  }

  async signOut() {
    const signOutButton = this.page.getByRole("button", {
      name: "Sign out",
    });

    await expect(signOutButton).toBeVisible();
    await expect(signOutButton).toBeEnabled();
    await signOutButton.click();

    await expect(this.page).toHaveTitle(/Assistant Portal/i);
  }

  async goToAppointments() {
    await this.clickNavigation("Appointments");
    await expect(
    this.page.getByRole("heading", { name: /Appointments/i })
    ).toBeVisible();
  }

  async verifyNavigation(
    items: { label: string; key: NavigationItemKey }[]
  ) {
    for (const item of items) {
      await this.clickNavigation(item.label);
      await this.expectNavigationContent(item.key);
    }
  }

  // Private helpers (internal only)

  private async clickNavigation(label: string) {
    const link = this.navigation.getByRole("link", {
      name: label,
      exact: true,
    });

    await expect(link).toBeEnabled();
    await link.click();
  }

  private async expectNavigationContent(key: NavigationItemKey) {
    switch (key) {
      case "Dashboard":
        await expect(
          this.page.getByRole("heading", { name: /Dashboard/i })
        ).toBeVisible();
        break;

      case "Appointments":
        await expect(
          this.page.getByRole("heading", { name: /Appointments/i })
        ).toBeVisible();
  
        await expect(
          this.page.getByPlaceholder("Search patient or doctor")
        ).toBeVisible();
        break;

      case "Patients":
        await expect(
          this.page.getByRole("heading", { name: /Patients/i })
        ).toBeVisible();

        await expect(
          this.page.getByPlaceholder("Search by name or email")
        ).toBeVisible();
        break;

      case "Prescriptions":
        await expect(
          this.page.getByRole("heading", { name: /Prescriptions/i })
        ).toBeVisible();

        await expect(
          this.page.getByText("Select a patient...")
        ).toBeVisible();

        break;

      case "Reviews":
        await expect(
          this.page.getByRole("heading", { name: /Reviews/i })
        ).toBeVisible();

        await expect(
          this.page.getByText("Select a doctor")
        ).toBeVisible();
	      break;
    }}}