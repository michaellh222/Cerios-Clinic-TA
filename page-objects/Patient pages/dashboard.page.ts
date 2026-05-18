import { Page, Locator, expect } from "@playwright/test";
import { BaseDashboardPage } from "../base.dashboard.page";

export class PatientDashboardPage extends BaseDashboardPage {
  async waitUntilLoaded() {
    await expect(
      this.page.getByRole("heading", { name: /Good/i })
    ).toBeVisible();
  }}


export type NavigationItemKey =
  | "appointments"
  | "medicalHistory"
  | "prescriptions"
  | "profile";

type NavigationContext = {
  email?: string;
};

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
    await this.clickNavigation("My Appointments");
    await expect(
    this.page.getByRole("heading", { name: /Appointments/i })
    ).toBeVisible();
  }
  
  async waitUntilLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async expectWelcomeMessage(name: string) {
    await expect(this.heading).toContainText(`Good day, ${name}`);
  }

  async signOut() {
    const signOutButton = this.page.getByRole("button", {
      name: "Sign out",
    });

    await expect(signOutButton).toBeVisible();
    await expect(signOutButton).toBeEnabled();
    await signOutButton.click();

    await expect(this.page).toHaveTitle(/Patient Portal/i);
  }

  async verifyNavigation(
    items: { label: string; key: NavigationItemKey }[],
    context: NavigationContext
  ) {
    for (const item of items) {
      await this.clickNavigation(item.label);
      await this.expectNavigationContent(item.key, context.email);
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

  private async expectNavigationContent(
    key: NavigationItemKey,
    email?: string
  ) {
    switch (key) {
      case "appointments":
        await expect(
          this.page.getByRole("heading", { name: /my appointments/i })
        ).toBeVisible();

        await expect(
          this.page.getByPlaceholder("Search by doctor name...")
        ).toBeVisible();
        break;

      case "medicalHistory":
        await expect(
          this.page.getByRole("heading", { name: /medical history/i })
        ).toBeVisible();
        break;

      case "prescriptions":
        await expect(
          this.page.getByRole("heading", { name: /my prescriptions/i })
        ).toBeVisible();
        break;

      case "profile":
        await expect(
          this.page.getByRole("heading", { name: /my profile/i })
        ).toBeVisible();

        if (!email) {
          throw new Error("Email is required for profile assertions");
        }

        await this.expectProfileEmail(email);
        break;
    }
  }

  private async expectProfileEmail(email: string) {
    const emailLabel = this.page.getByText("Email address");
    await expect(emailLabel).toBeVisible();

    const emailCard = emailLabel.locator("..");
    await expect(emailCard.getByText(email)).toBeVisible();
  }
}