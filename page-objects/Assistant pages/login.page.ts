import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly signInButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInButton = page.getByRole("button", { name: "Sign in" });
    this.emailInput = page.getByRole("textbox", { name: "Email" });
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
  }

  async goto() {
    await this.page.goto("/login");
    await expect(this.page).toHaveTitle(/Assistant Portal/i);
    await this.signInButton.click();
  }

  async login(email: string, password: string) {
    await expect(this.page.locator('#kc-page-title')).toContainText('Sign in to your account');
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    
  }
}
