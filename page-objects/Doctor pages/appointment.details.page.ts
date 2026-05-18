import { expect, Page } from "@playwright/test";
import { toAppointmentDateTime, toDoctorPortalDateTime } from "../../test-data/appointment.data";
import type { AppointmentData } from "../Assistant pages/appointment.page";
import { fillTextarea } from "../../helpers/form.helpers";

export class DoctorAppointmentDetailsPage {
  constructor(private readonly page: Page) {}

  async waitUntilLoaded() {
    await expect(this.page.getByRole("main")).toBeVisible();
  }

  async expectPatientName(name: string) {
    await expect(this.page.getByRole("main")).toContainText(name);
  }

  async expectNotesContain(text: string) {
    await expect(this.page.locator("textarea")).toContainText(text);
  }

  async expectScheduledAt(data: AppointmentData) {
  const appointmentDateTime = toAppointmentDateTime(data.date, data.time);
  const expectedValue = toDoctorPortalDateTime(appointmentDateTime);

  const scheduledAtInput = this.page.locator('input[type="datetime-local"]');

    await expect(scheduledAtInput).toBeVisible();
    await expect.soft(scheduledAtInput).toHaveValue(expectedValue);
}

  async changeStatusToCancelled() {
    await this.page.getByRole("combobox").selectOption("CANCELLED");

    await this.page
      .getByRole("button", { name: /save changes/i })
      .click();

    await expect(
      this.page.getByRole("list")
    ).toContainText(/scheduled → cancelled/i);
  }

  async changeStatusToConfirmed() {
    await this.page.getByRole("combobox").selectOption("CONFIRMED");

    await this.page
      .getByRole("button", { name: /save changes/i })
      .click();

    await expect(
      this.page.getByRole("list")
    ).toContainText(/scheduled → confirmed/i);
  }

    async changeStatusToCompleted() {
    await this.page.getByRole("combobox").selectOption("COMPLETED");

    await this.page
      .getByRole("button", { name: /save changes/i })
      .click();

    await expect(
      this.page.getByRole("list")
    ).toContainText(/confirmed → completed/i);
  }

    
  async fillPrescription(data: {
    notes: string;
    medication: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
    }) {
    const card = this.page.locator(".card", {
    hasText: "Create Prescription",
  });

  await fillTextarea(
    card.getByPlaceholder("General prescription notes..."),
    data.notes
  );

  await card.getByPlaceholder("Medication name *").fill(data.medication);
  await card.getByPlaceholder("Dosage *").fill(data.dosage);
  await card.getByPlaceholder("Frequency *").fill(data.frequency);
  await card.getByPlaceholder("Duration *").fill(data.duration);

  if (data.instructions) {
    await card
      .getByPlaceholder("Instructions (optional)")
      .fill(data.instructions);
  }

  await card.getByRole("button", { name: "Create prescription" }).click();
}}
