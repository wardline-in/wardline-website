import { describe, expect, it } from "vitest";

import { noindexOffCanonicalHost } from "@/lib/robots-header";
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

describe("trailing slash redirect", () => {
  const redirectOf = async (url: string) => {
    const response = await worker.fetch(new Request(url), {}, {});
    return [response.status, response.headers.get("location")];
  };

  it("drops trailing slashes permanently and keeps the query", async () => {
    expect(await redirectOf("https://wardline.in/platform/?ref=ad")).toEqual([
      301,
      "https://wardline.in/platform?ref=ad",
    ]);
  });

  it("combines with the www redirect in one hop", async () => {
    expect(await redirectOf("http://www.wardline.in/platform/")).toEqual([
      301,
      "https://wardline.in/platform",
    ]);
  });

  it("never leaves the site for a path that looks like another host", async () => {
    expect(await redirectOf("https://wardline.in//example.com/")).toEqual([
      301,
      "https://wardline.in//example.com",
    ]);
  });
});

describe("noindex on copies of the site", () => {
  const robotsTag = (url: string) =>
    noindexOffCanonicalHost(new Request(url), new Response("")).headers.get("x-robots-tag");

  it("never touches the live site", () => {
    expect(robotsTag("https://wardline.in/")).toBeNull();
    expect(robotsTag("https://wardline.in/platform?ref=ad")).toBeNull();
  });

  it("covers workers.dev and branch previews", () => {
    expect(robotsTag("https://wardline-website.wardline-in.workers.dev/")).toBe("noindex");
    expect(robotsTag("https://x-wardline-website.wardline-in.workers.dev/about")).toBe("noindex");
  });
});
