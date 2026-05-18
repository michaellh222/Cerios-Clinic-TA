import { Page, expect } from "@playwright/test";

export type AppointmentData = {
  patientName: string;
  patientEmail: string;
  doctorName: string;
  date: Date
  time: string; // e.g. "12:00"
  notes: string;
};

export class DoctorAppointmentsPage {
  constructor(private readonly page: Page) {}

  /* ---------- Navigation ---------- */

  async goto() {
    await this.page.goto("/appointments");
    await expect(
      this.page.getByRole("textbox", { name: /search patient/i })
    ).toBeVisible();
  }

  /* ---------- List actions ---------- */

  async searchPatient(name: string) {
    const searchBox = this.page.getByRole("textbox", {
      name: /search patient/i,
    });

    await searchBox.click();
    await searchBox.fill(name);
  }

  async sortByDateTime() {
    await this.page
      .getByRole("columnheader", { name: /date & time/i })
      .click();
  }

  async openAppointmentScheduled(data: AppointmentData) {
    const dateText = data.date.toLocaleDateString("en-GB");
    const timeText = data.time;

    const rows = this.page
      .getByRole("row")
      .filter({ hasText: data.patientName })
      .filter({ hasText: dateText })
      .filter({ hasText: timeText })
      .filter({ hasText: /scheduled/i });

    await expect(rows).not.toHaveCount(0);

    await rows
      .first()
      .getByRole("link", { name: /view/i })
      .click();
  }

   async openAppointmentConfirmed(data: AppointmentData) {
    const dateText = data.date.toLocaleDateString("en-GB");
    const timeText = data.time;

    const rows = this.page
      .getByRole("row")
      .filter({ hasText: data.patientName })
      .filter({ hasText: dateText })
      .filter({ hasText: timeText })
      .filter({ hasText: /confirmed/i });

    await expect(rows).not.toHaveCount(0);

    await rows
      .first()
      .getByRole("link", { name: /view/i })
      .click();
  }
}