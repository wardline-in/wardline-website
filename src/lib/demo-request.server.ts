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

/** Production wiring: Lovable Cloud database plus the owner notification email. */
export async function submitDemoRequest(data: DemoSubmission): Promise<DemoSubmissionResult> {
  return processDemoRequest(data, {
    insert: async (row) => {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.from("demo_requests").insert(row);
        if (!error) return "stored";
        if (error.code === "23505") return "duplicate";
        console.error("demo request insert failed", error.code, error.message);
        return "failed";
      } catch (error) {
        console.error("demo request insert failed", error);
        return "failed";
      }
    },
    notify: async (row) => {
      try {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        await notifyOwner(
          {
            subject: "New Wardline demo request",
            text: [
              `Name: ${row.full_name}`,
              `Work email: ${row.work_email}`,
              `Organization: ${row.organization} (${row.organization_type})`,
              `Phone: ${row.phone}`,
              "",
              row.message || "(no message)",
            ].join("\n"),
            replyTo: row.work_email,
          },
          {
            apiKey: process.env["LOVABLE_API_KEY"],
            idempotencyKey: `demo-request-${row.request_id}`,
          },
        );
      } catch (error) {
        console.error("demo request notification failed", error);
      }
    },
  });
}
