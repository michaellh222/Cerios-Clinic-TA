import { test } from "@playwright/test";
import { LoginPage } from "../../page-objects/Assistant pages/login.page";
import { DashboardPage } from "../../page-objects/Assistant pages/dashboard.page"; 
import { assistantUser } from "../../helpers/auth.helpers";
import type { NavigationItemKey } from "../../page-objects/Assistant pages/dashboard.page";

const assistantNavigation: { label: string; key: NavigationItemKey }[] = [
  { label: "Dashboard", key: "Dashboard" },
  { label: "Appointments", key: "Appointments" },
  { label: "Patients", key: "Patients" },
  { label: "Prescriptions", key: "Prescriptions" },
  { label: "Reviews", key: "Reviews" },
];


test("@smoke Assistant logins, views navigation items and logout", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(assistantUser.email, assistantUser.password);
  await dashboardPage.waitUntilLoaded();
  await dashboardPage.verifyNavigation(assistantNavigation);
  await dashboardPage.signOut();  
});