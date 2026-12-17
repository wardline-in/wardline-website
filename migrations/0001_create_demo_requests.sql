-- Demo requests from the /contact form. Written only by the Worker (binding DB); never exposed.
-- request_id is the browser's one-time id: a retried submission hits the UNIQUE constraint.
CREATE TABLE demo_requests (
  id INTEGER PRIMARY KEY,
  request_id TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  organization TEXT NOT NULL,
  organization_type TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  suspected_spam INTEGER NOT NULL DEFAULT 0 CHECK (suspected_spam IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX demo_requests_created_at_idx ON demo_requests (created_at DESC);
