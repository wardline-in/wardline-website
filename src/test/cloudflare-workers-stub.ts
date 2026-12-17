// Vitest runs in jsdom, not workerd. Tests exercise processDemoRequest with injected deps and
// never reach the bindings; this stub only lets demo-request.server.ts resolve its import.
export const env = {};
