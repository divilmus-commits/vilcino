/*
# Create leads table for the VILCINO landing page request form

1. New Tables
- `leads`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name from the form
  - `contact` (text, not null) — phone number or messenger handle
  - `created_at` (timestamp with time zone, defaults to now)
2. Security
- Enable RLS on `leads`.
- Grant INSERT to `anon` + `authenticated` only — the landing form is the only
  writer; nothing in the app reads leads back, so no SELECT grant.
- INSERT-only policy with length validation so empty or oversized payloads are rejected.
3. Notes
- Single-tenant marketing site with no sign-in, hence `TO anon, authenticated`.
- No UPDATE / DELETE / SELECT grants: visitors must never be able to read or
  tamper with other people's requests.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT leads_name_length CHECK (char_length(name) BETWEEN 1 AND 100),
  CONSTRAINT leads_contact_length CHECK (char_length(contact) BETWEEN 5 AND 200)
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, contact) ON leads TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND char_length(contact) BETWEEN 5 AND 200
);
