import { test } from "@playwright/test";
import { LoginPage } from "../../page-objects/Doctor pages/login.page";
import { DashboardPage } from "../../page-objects/Doctor pages/dashboard.page";
import { doctorUser } from "../../helpers/auth.helpers";
import type { NavigationItemKey } from "../../page-objects/Doctor pages/dashboard.page";

const doctorNavigation: { label: string; key: NavigationItemKey }[] = [
  { label: "Dashboard", key: "Dashboard" },
  { label: "Appointments", key: "Appointments" },
  { label: "Prescriptions", key: "Prescriptions" },
  { label: "Availability", key: "Availability" },
  { label: "Reviews", key: "Reviews" },
];

test("@smoke Doctor logins, views navigation items and logout", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(doctorUser.email, doctorUser.password);
  await dashboardPage.waitUntilLoaded();
  await dashboardPage.expectWelcomeMessage(doctorUser.firstName);
  await dashboardPage.verifyNavigation(doctorNavigation);
  await dashboardPage.signOut();
});