import { describe, expect, it } from "vitest";

import worker from "@/server";

describe("canonical host redirect", () => {
  it("sends www to the canonical origin with path and query, permanently", async () => {
    const response = await worker.fetch(
      new Request("https://www.wardline.in/platform?ref=ad"),
      {},
      {},
    );
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("https://wardline.in/platform?ref=ad");
    expect(response.headers.get("strict-transport-security")).toBe("max-age=31536000");
  });

  it("upgrades plain-http www requests straight to https on the canonical host", async () => {
    const response = await worker.fetch(new Request("http://www.wardline.in/"), {}, {});
    expect(response.headers.get("location")).toBe("https://wardline.in/");
  });
});
