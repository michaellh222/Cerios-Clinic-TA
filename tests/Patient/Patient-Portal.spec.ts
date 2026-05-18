import { test } from "@playwright/test";
import { LoginPage } from "../../page-objects/Patient pages/login.page";
import { DashboardPage } from "../../page-objects/Patient pages/dashboard.page";
import { patientUser } from "../../helpers/auth.helpers";
import type { NavigationItemKey } from "../../page-objects/Patient pages/dashboard.page";

const patientNavigation: { label: string; key: NavigationItemKey }[] = [
  { label: "My Appointments", key: "appointments" },
  { label: "Medical History", key: "medicalHistory" },
  { label: "Prescriptions", key: "prescriptions" },
  { label: "Profile", key: "profile" },
];

test("@smoke Patient logins, views navigation items and logout", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(patientUser.email, patientUser.password);
  await dashboardPage.waitUntilLoaded();
  await dashboardPage.expectWelcomeMessage(patientUser.firstName);
  await dashboardPage.verifyNavigation(patientNavigation, {
    email: patientUser.email,
  });
  await dashboardPage.signOut();
});