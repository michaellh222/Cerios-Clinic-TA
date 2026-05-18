// patient-appointments.page.ts
import { Page, expect } from "@playwright/test";
import type { AppointmentData } from "../Assistant pages/appointment.page";

export class PatientAppointmentsPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto("/appointments");
    await expect(
      this.page.getByRole("heading", { name: /appointments/i })
    ).toBeVisible();
  }

    async expectAppointmentVisible(data: AppointmentData) {
    const dateText = data.date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

    const timeText = data.time;

  await expect
    .poll(async () => {
      const cards = this.page
        .getByRole("link") // appointment cards are <a>
        .filter({ hasText: data.doctorName })
        .filter({ hasText: dateText })
        .filter({ hasText: timeText })
        .filter({ hasText: /scheduled/i });

      return cards.count();
    })
    .toBeGreaterThan(0);
}}