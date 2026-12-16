import { describe, expect, it } from "vitest";

import { organizationTypes, validateDemoRequest, type DemoRequestInput } from "@/lib/demo-request";

const valid: DemoRequestInput = {
  fullName: "Priya Shah",
  workEmail: "priya@citygeneral.example",
  organization: "City General Hospital",
  organizationType: "Hospital",
  phone: "+91 98765 43210",
  message: "We would like to see the appointments module.",
};

describe("demo request validation", () => {
  it("accepts a complete request", () => {
    expect(validateDemoRequest(valid).ok).toBe(true);
  });

  it("offers exactly the four organization types", () => {
    expect(organizationTypes).toEqual(["Hospital", "Clinic", "Healthcare group", "Other"]);
    for (const organizationType of organizationTypes) {
      expect(validateDemoRequest({ ...valid, organizationType }).ok).toBe(true);
    }
  });

  it("rejects an organization type outside the list", () => {
    const result = validateDemoRequest({ ...valid, organizationType: "Pharmacy" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.organizationType).toBe("Select an organization type.");
  });

  it("requires name, email, organization, organization type, and phone", () => {
    const result = validateDemoRequest({
      fullName: " ",
      workEmail: "",
      organization: "",
      organizationType: "",
      phone: "",
      message: "",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(
        ["fullName", "organization", "organizationType", "phone", "workEmail"].sort(),
      );
    }
  });

  it("allows the message to be left empty", () => {
    expect(validateDemoRequest({ ...valid, message: "" }).ok).toBe(true);
  });

  it("rejects a malformed email", () => {
    const result = validateDemoRequest({ ...valid, workEmail: "priya@" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.workEmail).toBe("Enter a valid email address.");
  });

  it("rejects a phone number with letters", () => {
    expect(validateDemoRequest({ ...valid, phone: "call me" }).ok).toBe(false);
  });

  it("rejects a message over 1,000 characters", () => {
    expect(validateDemoRequest({ ...valid, message: "a".repeat(1001) }).ok).toBe(false);
  });
});
