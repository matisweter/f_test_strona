/*
# Create podcast series table

1. New Tables
- `podcast_series`
  - `id` (uuid, primary key)
  - `title` (text, series name)
  - `description` (text, short blurb shown on the card)
  - `image_url` (text, square cover image)
  - `sort_order` (int, controls display order)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on `podcast_series`.
- Grant SELECT to `anon` and `authenticated` so the public site can list series.
- Read-only public policy: the table is intentionally public showcase content. No write policies exist, so writes from the browser are blocked.

3. Notes
- Content is managed directly in the database; the site has no sign-in.
*/

CREATE TABLE IF NOT EXISTS podcast_series (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE podcast_series ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON podcast_series TO anon, authenticated;

DROP POLICY IF EXISTS "public_select_podcast_series" ON podcast_series;
CREATE POLICY "public_select_podcast_series" ON podcast_series
  FOR SELECT
  TO anon, authenticated
  USING (true);
