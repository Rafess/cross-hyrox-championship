import { describe, expect, it } from "vitest";

const baseUrl = process.env.TEST_BASE_URL;

if (!baseUrl) {
  throw new Error("TEST_BASE_URL must be set by the production test runner.");
}

describe("production HTTP routes", () => {
  it("returns 200 and shows Em Construção on the home page", async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "";
    const visibleHeading = heading
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");

    expect(response.status).toBe(200);
    expect(visibleHeading).toMatch(/em construção/i);
  });

  it("returns 404 for an address that does not exist", async () => {
    const response = await fetch(`${baseUrl}/__vitest_missing_route__`);

    expect(response.status).toBe(404);
  });
});
