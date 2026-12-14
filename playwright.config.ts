import { defineConfig, devices } from "@playwright/test";

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

/**
 * E2E_STAND_IN=1 (set by CI, Issue #21): serve a production build against the read-only local
 * stand-in of the Supabase REST API (tests/e2e/support/postgrest-stand-in.mjs). The Supabase URL
 * must then point at that stand-in on this machine, so the tests can never reach a real project.
 */
const STAND_IN = process.env.E2E_STAND_IN === "1";
const STAND_IN_PORT = 54390;

if (STAND_IN) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  if (url !== `http://127.0.0.1:${STAND_IN_PORT}`) {
    throw new Error(
      `E2E_STAND_IN=1 requires NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:${STAND_IN_PORT} (the local stand-in).`,
    );
  }
}

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: STAND_IN
    ? [
        {
          command: `node tests/e2e/support/postgrest-stand-in.mjs ${STAND_IN_PORT}`,
          url: `http://127.0.0.1:${STAND_IN_PORT}/rest/v1/practices?select=slug`,
          reuseExistingServer: false,
          timeout: 30_000,
        },
        {
          // Builds here, so the stand-in URL checked above is the one baked into the build.
          command: `npm run build && npm run start -- -p ${PORT}`,
          url: BASE_URL,
          reuseExistingServer: false,
          timeout: 300_000,
        },
      ]
    : {
        command: "npm run dev",
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
