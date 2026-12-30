/*
# Add accent color to podcast series

1. Modified Tables
- `podcast_series`
  - `accent_color` (text, hex color taken from each series' cover art, used for accents on its card)

2. Data
- Each existing series receives its accent color, keyed by its YouTube playlist ID.

3. Security
- No changes to RLS or grants.

4. Notes
- The column is required after the existing rows are filled in.
*/

ALTER TABLE podcast_series ADD COLUMN IF NOT EXISTS accent_color text;

UPDATE podcast_series SET accent_color = '#1fb5a0' WHERE playlist_id = 'PLLqM-DCzskIgOdkTnFkjyj_wcYwrFHg6T';
UPDATE podcast_series SET accent_color = '#6abf4b' WHERE playlist_id = 'PLLqM-DCzskIigF9S-7NqB3sFT1g4gvJAF';
UPDATE podcast_series SET accent_color = '#e8a417' WHERE playlist_id = 'PLY-IdL7yPCV8';
UPDATE podcast_series SET accent_color = '#3f7fe0' WHERE playlist_id = 'PLLqM-DCzskIi7-PXZS4c_rYhh-qXh_zYG';
UPDATE podcast_series SET accent_color = '#c44fa0' WHERE playlist_id = 'PLLqM-DCzskIgdrsn6B-SsxeMJq_cGPuDS';
UPDATE podcast_series SET accent_color = '#e5484d' WHERE playlist_id = 'PLLqM-DCzskIgEVw75yv_lqc4EyMbHh0NK';

ALTER TABLE podcast_series ALTER COLUMN accent_color SET NOT NULL;
