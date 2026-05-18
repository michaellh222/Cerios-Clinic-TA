import { defineConfig } from "@playwright/test";

export default defineConfig({
  
//  workers: 1,
//  repeatEach: 50,

  projects: [
    {
      name: "patient",
      testDir: "tests/patient",
      use: {
        baseURL: "http://localhost:5173",
      },
    },
    {
      name: "assistant",
      testDir: "tests/assistant",
      use: {
        baseURL: "http://localhost:5175",
      },
    },
    {
      name: "doctor",
      testDir: "tests/doctor",
      use: {
        baseURL: "http://localhost:5174",
      },
    },
      {
      name: "e2e",
      testDir: "tests/e2e",
      use: {
        baseURL: "http://localhost:5175",
      },
    },],
});