/*
# Link podcast series to YouTube playlists and hosts

1. Modified Tables
- `podcast_series`
  - `playlist_id` (text, the YouTube playlist that holds every episode of the series)
  - `hosts` (text, the hosts' names shown under the series title)

2. Data
- Each existing series receives its playlist ID and host names by sort order.

3. Security
- No changes to RLS or grants. The table stays publicly readable and read-only from the browser.

4. Notes
- Both new columns are filled for all existing rows before they become required.
*/

ALTER TABLE podcast_series ADD COLUMN IF NOT EXISTS playlist_id text;
ALTER TABLE podcast_series ADD COLUMN IF NOT EXISTS hosts text;

UPDATE podcast_series SET playlist_id = 'PLLqM-DCzskIgOdkTnFkjyj_wcYwrFHg6T', hosts = 'Jarek Truchan i Mateusz Ziajło' WHERE sort_order = 1;
UPDATE podcast_series SET playlist_id = 'PLLqM-DCzskIigF9S-7NqB3sFT1g4gvJAF', hosts = 'Weronika Grudzień i Martyna Roga' WHERE sort_order = 2;
UPDATE podcast_series SET playlist_id = 'PLY-IdL7yPCV8', hosts = 'Dominik Lech i Szymon Budziński' WHERE sort_order = 3;
UPDATE podcast_series SET playlist_id = 'PLLqM-DCzskIi7-PXZS4c_rYhh-qXh_zYG', hosts = 'Kacper Szwedo i Kuba Małek' WHERE sort_order = 4;
UPDATE podcast_series SET playlist_id = 'PLLqM-DCzskIgdrsn6B-SsxeMJq_cGPuDS', hosts = 'Marcel Famuła i Szymon Markulis' WHERE sort_order = 5;
UPDATE podcast_series SET playlist_id = 'PLLqM-DCzskIgEVw75yv_lqc4EyMbHh0NK', hosts = 'Łukasz Rabczak i Filip Gubała' WHERE sort_order = 6;

ALTER TABLE podcast_series ALTER COLUMN playlist_id SET NOT NULL;
ALTER TABLE podcast_series ALTER COLUMN hosts SET NOT NULL;
