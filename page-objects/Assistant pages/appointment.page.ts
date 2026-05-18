import { Page, Locator, expect } from "@playwright/test";
import { fillTextarea } from "../../helpers/form.helpers";

export type AppointmentData = {
  patientName: string;
  patientEmail: string;
  doctorName: string;
  date: Date
  time: string; // e.g. "12:00"
  notes: string;
};

export class AppointmentsPage {
  readonly page: Page;
  readonly newAppointmentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newAppointmentButton = page.getByRole("button", {
      name: /\+?\s*new appointment/i,
    });
  }

  /* ---------- Page load ---------- */

  async waitUntilLoaded() {
    await expect(this.newAppointmentButton).toBeVisible();
  }

  async clickNewAppointment() {
    await expect(this.newAppointmentButton).toBeEnabled();
    await this.newAppointmentButton.click();
    await expect(
      this.page.getByRole("heading", { name: /new appointment/i })
    ).toBeVisible();
  }

  /* ---------- Appointment creation ---------- */

  async createAppointment(data: AppointmentData) {
    await this.selectPatient(data.patientName, data.patientEmail);
    await this.selectDoctor(data.doctorName);
    await this.selectDateAndTime(data.date, data.time);
    await this.fillNotes(data.notes);
    await this.submitAppointment();
    await this.expectAppointmentVisible(data);
  }

  /* ---------- Private helpers ---------- */

private async expectAppointmentVisible(data: AppointmentData) {
  const dateTime = this.formatDateTime(data.date, data.time);
  const maxPages = 10;

  const rows = this.page.getByRole("row");

  // ✅ Initial render wait (header + at least 1 data row)
  await expect(rows.nth(1)).toBeVisible({ timeout: 10_000 });

  for (let page = 0; page < maxPages; page++) {
    // Search for the appointment on the CURRENT page
    const matchingRows = rows
      .filter({ hasText: dateTime })
      .filter({ hasText: /scheduled/i });

    if (await matchingRows.count() > 0) {
      const row = matchingRows.first();

      await row.scrollIntoViewIfNeeded();
      await expect(row).toContainText(
        new RegExp(
          `${dateTime}.*${data.patientName}.*${data.doctorName}.*SCHEDULED`,
          "i"
        )
      );

      //  Found → stop immediately
      return;
    }

    // Not found → check pagination
    const nextButton = this.page.getByRole("button", { name: /next/i });

    if ((await nextButton.count()) === 0 || !(await nextButton.isEnabled())) {
      break;
    }

    // Capture table state BEFORE clicking Next
    const firstDataRow = rows.nth(1);
    const previousText = await firstDataRow.textContent();

    // Go to next page
    await nextButton.click();

    // Wait until table content actually changes
    await expect(firstDataRow).not.toHaveText(previousText ?? "");
  }

  // Not found after all pages
  throw new Error(
    `Appointment not found for ${data.patientName} with ${data.doctorName} at ${dateTime}`
  );
}

  private formatDateTime(date: Date, time: string): string {
  return `${date.toLocaleDateString("en-GB")} ${time}`;
}

  private async selectPatient(name: string, email: string) {
  const patientSelect = this.page.getByRole("combobox").first();

  await patientSelect.click();
  await patientSelect.fill(name);

  await this.page
    .getByRole("option", { name: new RegExp(name, "i") })
    .click();

  // ensure dropdown option is gone
  await expect(
    this.page.getByRole("option", { name: new RegExp(name, "i") })
  ).toHaveCount(0);

  // assert selected value (exact, unique)
  await expect(
    this.page.getByText(`${name} — ${email}`, { exact: true })
  ).toBeVisible();
}


  private async selectDoctor(doctorName: string) {
  const doctorSelect = this.page.getByRole("combobox").nth(1);

  await doctorSelect.click();
  await doctorSelect.fill(doctorName);

  await this.page
    .getByRole("option", { name: new RegExp(doctorName, "i") })
    .click();

  // wait until dropdown closes (no more options)
  await expect(
    this.page.getByRole("option", { name: new RegExp(doctorName, "i") })
  ).toHaveCount(0);

  // assert selected value (strict‑mode safe)
  await expect(
    this.page.getByText(
      new RegExp(`^${doctorName} —`, "i"),
      { exact: true }
    )
  ).toBeVisible();
}

  private async selectDateAndTime(date: Date, time: string) {
  await this.selectDate(date);
  await this.page.getByRole("option", { name: time }).click();
}

  
  private async fillNotes(notes: string) {
  const notesField = this.page.locator('textarea[name="notes"]');
  await fillTextarea(notesField, notes);
}


  private async submitAppointment() {
  const submitButton = this.page.getByRole("button", {
      name: /create appointment/i,
    });

    await expect(submitButton).toBeEnabled();
    await submitButton.click();

    await expect(
      this.page.getByText(/appointment created!/i)
    ).toBeVisible();
  }

  private async selectDate(date: Date) {
  const dateInput = this.page.getByRole("textbox", { name: /date/i });
  await dateInput.click();

  const datePicker = this.page.locator(".react-datepicker");
  await expect(datePicker).toBeVisible();

  const targetMonthYear = date.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const currentMonth = this.page.locator(
    ".react-datepicker__current-month"
  );

  const nextMonthButton = this.page.locator(
    ".react-datepicker__navigation--next"
  );

  // Move calendar forward until correct month/year is visible
  while ((await currentMonth.textContent())?.trim() !== targetMonthYear) {
    await nextMonthButton.click();
    await expect(currentMonth).not.toHaveText("");
  }

  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();
  const weekday = date.toLocaleString("en-US", { weekday: "long" });

  const ariaLabelRegex = new RegExp(
    `Choose ${weekday}, ${month} ${day}(st|nd|rd|th), ${year}`,
    "i"
  );

  await this.page
    .getByRole("gridcell", { name: ariaLabelRegex })
    .click();
}

}

