import { z } from "zod";

export const organizationTypes = ["Hospital", "Clinic", "Healthcare group", "Other"] as const;

/** Validation rules for the demo request form. */
export const demoRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  workEmail: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .max(255, "Email must be 255 characters or fewer.")
    .email("Enter a valid email address."),
  organization: z
    .string()
    .trim()
    .min(1, "Enter your organization's name.")
    .max(150, "Organization name must be 150 characters or fewer."),
  organizationType: z.enum(organizationTypes, { message: "Select an organization type." }),
  phone: z
    .string()
    .trim()
    .min(1, "Enter a phone number.")
    .max(20, "Phone number must be 20 characters or fewer.")
    .regex(/^\+?[0-9\s().-]{7,20}$/, "Enter a valid phone number."),
  message: z.string().trim().max(1000, "Message must be 1,000 characters or fewer."),
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;

/**
 * What the browser sends to the server: the validated request, a one-time id that makes a retry
 * of the same submission safe, and the hidden spam-trap field a person leaves empty.
 */
export const demoSubmissionSchema = demoRequestSchema.extend({
  requestId: z.uuid(),
  website: z.string().max(200),
});
export type DemoSubmission = z.infer<typeof demoSubmissionSchema>;

/** The server's answer. Success is reported only after the request has been stored. */
export type DemoSubmissionResult = { ok: true } | { ok: false };
export type DemoRequestField = keyof DemoRequest;

export type DemoRequestInput = Record<DemoRequestField, string>;

export const emptyDemoRequest: DemoRequestInput = {
  fullName: "",
  workEmail: "",
  organization: "",
  organizationType: "",
  phone: "",
  message: "",
};

/** Validates form input; returns the parsed request or the first message for each invalid field. */
export function validateDemoRequest(
  input: DemoRequestInput,
):
  | { ok: true; data: DemoRequest }
  | { ok: false; errors: Partial<Record<DemoRequestField, string>> } {
  const result = demoRequestSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };

  const errors: Partial<Record<DemoRequestField, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as DemoRequestField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}
