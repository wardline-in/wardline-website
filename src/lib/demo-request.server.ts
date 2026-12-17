import type { DemoSubmission, DemoSubmissionResult } from "./demo-request";

export type DemoRequestRow = {
  request_id: string;
  full_name: string;
  work_email: string;
  organization: string;
  organization_type: string;
  phone: string;
  message: string;
  suspected_spam: boolean;
};

export type DemoRequestDeps = {
  /** Stores the row. "duplicate" means a row with this request_id is already stored. */
  insert: (row: DemoRequestRow) => Promise<"stored" | "duplicate" | "failed">;
  /** Tells the project's owner about a newly stored request. Must never throw. */
  notify: (row: DemoRequestRow) => Promise<void>;
};

/**
 * Stores one validated demo request, then notifies the owner. The visitor's answer comes from
 * the insert alone: a repeat of a stored submission succeeds without a second row or email, and
 * a submission that filled the spam trap is stored flagged and not emailed.
 */
export async function processDemoRequest(
  data: DemoSubmission,
  deps: DemoRequestDeps,
): Promise<DemoSubmissionResult> {
  const row: DemoRequestRow = {
    request_id: data.requestId,
    full_name: data.fullName,
    work_email: data.workEmail.toLowerCase(),
    organization: data.organization,
    organization_type: data.organizationType,
    phone: data.phone,
    message: data.message,
    suspected_spam: data.website.trim().length > 0,
  };

  const outcome = await deps.insert(row);
  if (outcome === "failed") return { ok: false };
  if (outcome === "stored" && !row.suspected_spam) await deps.notify(row);
  return { ok: true };
}

const INSERT_DEMO_REQUEST = `INSERT INTO demo_requests
  (request_id, full_name, work_email, organization, organization_type, phone, message, suspected_spam)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (request_id) DO NOTHING`;

/**
 * Production wiring: Cloudflare D1 (binding DB) for storage, Email Service (binding EMAIL) for the
 * owner notification, and a per-IP rate limit (binding DEMO_RATE_LIMITER) in front of both.
 * Bindings are imported lazily so the core above stays testable outside workerd.
 */
export async function submitDemoRequest(data: DemoSubmission): Promise<DemoSubmissionResult> {
  const { env } = await import("cloudflare:workers");
  const { getRequest } = await import("@tanstack/react-start/server");

  const clientIp = getRequest().headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await env.DEMO_RATE_LIMITER.limit({ key: `demo-request:${clientIp}` });
  if (!success) {
    console.warn("demo request rate-limited");
    return { ok: false };
  }

  return processDemoRequest(data, {
    insert: async (row) => {
      try {
        const result = await env.DB.prepare(INSERT_DEMO_REQUEST)
          .bind(
            row.request_id,
            row.full_name,
            row.work_email,
            row.organization,
            row.organization_type,
            row.phone,
            row.message,
            row.suspected_spam ? 1 : 0,
          )
          .run();
        return result.meta.changes > 0 ? "stored" : "duplicate";
      } catch (error) {
        console.error("demo request insert failed", error);
        return "failed";
      }
    },
    notify: async (row) => {
      if (!env.DEMO_NOTIFY_TO) {
        console.error("demo request notification skipped: DEMO_NOTIFY_TO is not set");
        return;
      }
      try {
        await env.EMAIL.send({
          to: env.DEMO_NOTIFY_TO,
          from: { email: env.DEMO_NOTIFY_FROM, name: "Wardline website" },
          replyTo: row.work_email,
          subject: "New Wardline demo request",
          text: [
            `Name: ${row.full_name}`,
            `Work email: ${row.work_email}`,
            `Organization: ${row.organization} (${row.organization_type})`,
            `Phone: ${row.phone}`,
            "",
            row.message || "(no message)",
          ].join("\n"),
        });
      } catch (error) {
        console.error("demo request notification failed", error);
      }
    },
  });
}
