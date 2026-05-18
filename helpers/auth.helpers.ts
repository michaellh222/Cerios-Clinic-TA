import type { Page } from "@playwright/test";
import { LoginPage as AssistantLoginPage } from "../page-objects/Assistant pages/login.page";
import { DashboardPage as AssistantDashboardPage } from "../page-objects/Assistant pages/dashboard.page";
import { LoginPage as DoctorLoginPage } from "../page-objects/Doctor pages/login.page";
import { DashboardPage as DoctorDashboardPage } from "../page-objects/Doctor pages/dashboard.page";
import { LoginPage } from "../page-objects/Patient pages/login.page";
import { DashboardPage } from "../page-objects/Patient pages/dashboard.page";

export async function loginAsAssistant(page: Page, user: { email: string; password: string }) {
  const loginPage = new AssistantLoginPage(page);
  const dashboardPage = new AssistantDashboardPage(page);

  await loginPage.goto();
  await loginPage.login(user.email, user.password);
  await dashboardPage.waitUntilLoaded();

  return dashboardPage;
}

export async function loginAsPatient(page: Page, user: { email: string; password: string }) {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(user.email, user.password);
  await dashboardPage.waitUntilLoaded();

  return dashboardPage;
}

export async function loginAsDoctor(page: Page, user: { email: string; password: string }) {
  const loginPage = new DoctorLoginPage(page);
  const dashboardPage = new DoctorDashboardPage(page);

  await loginPage.goto();
  await loginPage.login(user.email, user.password);
  await dashboardPage.waitUntilLoaded();

  return dashboardPage;
}

export const assistantUser = {
  email: "assistant.brown@clinic.local",
  password: "Clinic1234!",
  firstName: "Emily",
}

export const patientUser = {
  email: "patient.wilson@example.com",
  password: "Patient1234!",
  firstName: "Alice",
}

export const doctorUser = {
  email: "dr.smith@clinic.local",
  password: "Clinic1234!",
  firstName: "James Smith",
};