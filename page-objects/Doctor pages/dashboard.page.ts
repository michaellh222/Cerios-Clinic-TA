import { Page, Locator, expect } from "@playwright/test";
import { BaseDashboardPage } from "../base.dashboard.page";

export class DoctorDashboardPage extends BaseDashboardPage {
  async waitUntilLoaded() {
    await expect(
      this.page.getByRole("heading", { name: /Dashboard/i })
    ).toBeVisible();
  }}


export type NavigationItemKey =
  | "Dashboard"
  | "Appointments"
  | "Prescriptions"
  | "Reviews"
  | "Availability";


export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly navigation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 });
    this.navigation = page.getByRole("navigation");
  }

  // ✅ Public API (used by tests)

async goToAppointments() {
    await this.clickNavigation("Appointments");
    await expect(
    this.page.getByRole("link", { name: /Appointments/i })
    ).toBeVisible();
  }
  
    async waitUntilLoaded() {
    await expect(this.heading).toBeVisible();
  }

async expectWelcomeMessage(name: string) {
    await expect(this.heading).toContainText('Dashboard');
  }

  async signOut() {
    const signOutButton = this.page.getByRole("button", {
      name: "Sign out",
    });

    await expect(signOutButton).toBeVisible();
    await expect(signOutButton).toBeEnabled();
    await signOutButton.click();

    await expect(this.page).toHaveTitle(/Doctor Portal/i);
  }

  async verifyNavigation(
    items: { label: string; key: NavigationItemKey }[],
  ) {
    for (const item of items) {
      await this.clickNavigation(item.label);
      await this.expectNavigationContent(item.key); 
    }
  }

  // 🔒 Private helpers (internal only)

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
          this.page.getByPlaceholder("Search patient...")
        ).toBeVisible();
        break;

      case "Prescriptions":
        await expect(
          this.page.getByRole("heading", { name: /Prescriptions/i })
        ).toBeVisible();
        break;

      case "Availability":
        await expect(
          this.page.getByRole("link", { name: /Availability/i })
        ).toBeVisible();

        await expect(
          this.page.getByText("Add time off")
        ).toBeVisible();

        break;

      case "Reviews":
        await expect(
          this.page.getByRole("heading", { name: /Reviews/i })
        ).toBeVisible();

        await expect(
          this.page.getByText("Patient Reviews")
        ).toBeVisible();
	      break;
    }}

    private async expectProfileEmail(email: string) {
    const emailLabel = this.page.getByText("Email address");
    await expect(emailLabel).toBeVisible();

    const emailCard = emailLabel.locator("..");
    await expect(emailCard.getByText(email)).toBeVisible();
  }
}