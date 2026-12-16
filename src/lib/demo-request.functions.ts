import { createServerFn } from "@tanstack/react-start";

import { demoSubmissionSchema } from "./demo-request";
import { submitDemoRequest } from "./demo-request.server";

/** Public endpoint behind the demo request form. Input is re-validated here, on the server. */
export const sendDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => demoSubmissionSchema.parse(input))
  .handler(async ({ data }) => submitDemoRequest(data));
