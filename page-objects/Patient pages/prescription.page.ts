// patient-appointments.page.ts
import { Page, expect } from "@playwright/test";
import type { AppointmentData } from "../Assistant pages/appointment.page";

export class PrescriptionsPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto("/prescriptions");
    await expect(
      this.page.getByRole("heading", { name: /prescriptions/i })
    ).toBeVisible();
  }

  async expectPrescriptionVisible(data: {
  doctor: string;
  notes: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}) {
  // 1️⃣ Anchor card by NOTES (always visible)
  const card = this.page.locator(".card", {
    hasText: data.notes,
  });

  await expect(card).toBeVisible();

  // 2️⃣ Assert doctor name
  await expect(card).toContainText(data.doctor);

  // 3️⃣ Expand medications ONLY if collapsed
  const toggleButton = card.getByRole("button", {
    name: /show medications/i,
  });

  if (await toggleButton.isVisible()) {
    await toggleButton.click();
  }

  // 4️⃣ Assert medication details (now rendered)
  await expect(card).toContainText(data.medication);
  await expect(card).toContainText(`Dosage: ${data.dosage}`);
  await expect(card).toContainText(`Frequency: ${data.frequency}`);
  await expect(card).toContainText(`Duration: ${data.duration}`);

  if (data.instructions) {
    await expect(card).toContainText(data.instructions);
  }
}
}

