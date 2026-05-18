import { Locator, expect } from "@playwright/test";

export async function fillTextarea(
  field: Locator,
  value: string
) {
  await expect(field).toBeVisible();
  await field.fill(value);
}
