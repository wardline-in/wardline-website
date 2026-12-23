// Fixed locale and time zone: the server and the browser must render the same text.
const longDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-23" as "23 December 2026". */
export const formatDate = (isoDate: string) => longDate.format(new Date(`${isoDate}T00:00:00Z`));
