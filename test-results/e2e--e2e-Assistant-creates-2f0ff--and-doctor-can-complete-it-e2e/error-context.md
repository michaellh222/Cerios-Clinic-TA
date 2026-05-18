# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\e2e\e2e.spec.ts >> @e2e Assistant creates appointment, patient can see it and doctor can complete it
- Location: tests\e2e\e2e.spec.ts:72:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('input[type="datetime-local"]')
Expected: "2026-05-21T12:00"
Received: "2026-05-21T10:00"
Timeout:  5000ms

Call log:
  - Expect "soft toHaveValue" with timeout 5000ms
  - waiting for locator('input[type="datetime-local"]')
    9 × locator resolved to <input class="form-input" type="datetime-local" value="2026-05-21T10:00"/>
      - unexpected value "2026-05-21T10:00"

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - generic [ref=e7]: D
    - heading "Doctor Portal" [level=1] [ref=e8]
    - paragraph [ref=e9]: Powered by Cerios Clinic
  - generic [ref=e10]:
    - heading "Welcome back" [level=2] [ref=e11]
    - paragraph [ref=e12]: Authorized medical staff only. Sign in with your clinic credentials.
    - button "Sign in" [ref=e13] [cursor=pointer]
  - paragraph [ref=e14]: Contact your administrator if you need help accessing your account.
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | import { toAppointmentDateTime, toDoctorPortalDateTime } from "../../test-data/appointment.data";
  3  | import type { AppointmentData } from "../Assistant pages/appointment.page";
  4  | import { fillTextarea } from "../../helpers/form.helpers";
  5  | 
  6  | export class DoctorAppointmentDetailsPage {
  7  |   constructor(private readonly page: Page) {}
  8  | 
  9  |   async waitUntilLoaded() {
  10 |     await expect(this.page.getByRole("main")).toBeVisible();
  11 |   }
  12 | 
  13 |   async expectPatientName(name: string) {
  14 |     await expect(this.page.getByRole("main")).toContainText(name);
  15 |   }
  16 | 
  17 |   async expectNotesContain(text: string) {
  18 |     await expect(this.page.locator("textarea")).toContainText(text);
  19 |   }
  20 | 
  21 |   async expectScheduledAt(data: AppointmentData) {
  22 |   const appointmentDateTime = toAppointmentDateTime(data.date, data.time);
  23 |   const expectedValue = toDoctorPortalDateTime(appointmentDateTime);
  24 | 
  25 |   const scheduledAtInput = this.page.locator('input[type="datetime-local"]');
  26 | 
  27 |     await expect(scheduledAtInput).toBeVisible();
> 28 |     await expect.soft(scheduledAtInput).toHaveValue(expectedValue);
     |                                         ^ Error: expect(locator).toHaveValue(expected) failed
  29 | }
  30 | 
  31 |   async changeStatusToCancelled() {
  32 |     await this.page.getByRole("combobox").selectOption("CANCELLED");
  33 | 
  34 |     await this.page
  35 |       .getByRole("button", { name: /save changes/i })
  36 |       .click();
  37 | 
  38 |     await expect(
  39 |       this.page.getByRole("list")
  40 |     ).toContainText(/scheduled → cancelled/i);
  41 |   }
  42 | 
  43 |   async changeStatusToConfirmed() {
  44 |     await this.page.getByRole("combobox").selectOption("CONFIRMED");
  45 | 
  46 |     await this.page
  47 |       .getByRole("button", { name: /save changes/i })
  48 |       .click();
  49 | 
  50 |     await expect(
  51 |       this.page.getByRole("list")
  52 |     ).toContainText(/scheduled → confirmed/i);
  53 |   }
  54 | 
  55 |     async changeStatusToCompleted() {
  56 |     await this.page.getByRole("combobox").selectOption("COMPLETED");
  57 | 
  58 |     await this.page
  59 |       .getByRole("button", { name: /save changes/i })
  60 |       .click();
  61 | 
  62 |     await expect(
  63 |       this.page.getByRole("list")
  64 |     ).toContainText(/confirmed → completed/i);
  65 |   }
  66 | 
  67 |     
  68 |   async fillPrescription(data: {
  69 |     notes: string;
  70 |     medication: string;
  71 |     dosage: string;
  72 |     frequency: string;
  73 |     duration: string;
  74 |     instructions?: string;
  75 |     }) {
  76 |     const card = this.page.locator(".card", {
  77 |     hasText: "Create Prescription",
  78 |   });
  79 | 
  80 |   await fillTextarea(
  81 |     card.getByPlaceholder("General prescription notes..."),
  82 |     data.notes
  83 |   );
  84 | 
  85 |   await card.getByPlaceholder("Medication name *").fill(data.medication);
  86 |   await card.getByPlaceholder("Dosage *").fill(data.dosage);
  87 |   await card.getByPlaceholder("Frequency *").fill(data.frequency);
  88 |   await card.getByPlaceholder("Duration *").fill(data.duration);
  89 | 
  90 |   if (data.instructions) {
  91 |     await card
  92 |       .getByPlaceholder("Instructions (optional)")
  93 |       .fill(data.instructions);
  94 |   }
  95 | 
  96 |   await card.getByRole("button", { name: "Create prescription" }).click();
  97 | }}
  98 | 
```