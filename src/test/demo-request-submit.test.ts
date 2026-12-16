import { describe, expect, it, vi } from "vitest";

import { demoSubmissionSchema, type DemoSubmission } from "@/lib/demo-request";
import { processDemoRequest, type DemoRequestDeps } from "@/lib/demo-request.server";

const submission: DemoSubmission = {
  fullName: "Priya Shah",
  workEmail: "Priya@CityGeneral.example",
  organization: "City General Hospital",
  organizationType: "Hospital",
  phone: "+91 98765 43210",
  message: "",
  requestId: "3f2b8c1e-6c0a-4d55-9a3e-2f1d7b9c4e10",
  website: "",
};

function deps(outcome: "stored" | "duplicate" | "failed") {
  return {
    insert: vi.fn<DemoRequestDeps["insert"]>(async () => outcome),
    notify: vi.fn<DemoRequestDeps["notify"]>(async () => {}),
  };
}

describe("demo request submission", () => {
  it("confirms and notifies the owner once the request is stored", async () => {
    const d = deps("stored");
    expect(await processDemoRequest(submission, d)).toEqual({ ok: true });
    expect(d.insert).toHaveBeenCalledWith(
      expect.objectContaining({
        request_id: submission.requestId,
        work_email: "priya@citygeneral.example",
        suspected_spam: false,
      }),
    );
    expect(d.notify).toHaveBeenCalledTimes(1);
  });

  it("reports failure and sends no email when storing fails", async () => {
    const d = deps("failed");
    expect(await processDemoRequest(submission, d)).toEqual({ ok: false });
    expect(d.notify).not.toHaveBeenCalled();
  });

  it("treats a repeat of a stored submission as success without a second email", async () => {
    const d = deps("duplicate");
    expect(await processDemoRequest(submission, d)).toEqual({ ok: true });
    expect(d.notify).not.toHaveBeenCalled();
  });

  it("stores a spam-trap submission flagged and does not email it", async () => {
    const d = deps("stored");
    const result = await processDemoRequest({ ...submission, website: "http://spam.example" }, d);
    expect(result).toEqual({ ok: true });
    expect(d.insert).toHaveBeenCalledWith(expect.objectContaining({ suspected_spam: true }));
    expect(d.notify).not.toHaveBeenCalled();
  });
});

describe("demo request server validation", () => {
  it("accepts a complete submission", () => {
    expect(demoSubmissionSchema.safeParse(submission).success).toBe(true);
  });

  it("rejects missing required fields and an invalid email", () => {
    expect(demoSubmissionSchema.safeParse({ ...submission, fullName: " " }).success).toBe(false);
    expect(demoSubmissionSchema.safeParse({ ...submission, workEmail: "priya@" }).success).toBe(
      false,
    );
  });

  it("rejects oversized fields", () => {
    expect(
      demoSubmissionSchema.safeParse({ ...submission, message: "a".repeat(1001) }).success,
    ).toBe(false);
    expect(
      demoSubmissionSchema.safeParse({ ...submission, website: "a".repeat(201) }).success,
    ).toBe(false);
  });

  it("rejects a submission without a valid request id", () => {
    expect(demoSubmissionSchema.safeParse({ ...submission, requestId: "abc" }).success).toBe(false);
  });
});
