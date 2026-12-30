import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { PodcastSeries } from '@/types/podcast';

export type PodcastSeriesState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; series: PodcastSeries[] };

const isPodcastSeries = (row: unknown): row is PodcastSeries => {
  if (typeof row !== 'object' || row === null) return false;
  const candidate = row as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.hosts === 'string' &&
    typeof candidate.image_url === 'string' &&
    typeof candidate.playlist_id === 'string' &&
    typeof candidate.accent_color === 'string'
  );
};

const LAST_SERIES_ID = '46c36a4c-2709-48de-9ab2-4fb3efa75356';

export function usePodcastSeries(): PodcastSeriesState {
  const [state, setState] = useState<PodcastSeriesState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from('podcast_series')
        .select('id, title, description, hosts, image_url, playlist_id, accent_color')
        .order('sort_order', { ascending: true });

      if (cancelled) return;

      if (error || !Array.isArray(data) || !data.every(isPodcastSeries)) {
        setState({ status: 'error' });
        return;
      }

      setState({
         status: 'success',
         series: [...data].sort((a, b) => {
           const aLast = a.id === LAST_SERIES_ID;
           const bLast = b.id === LAST_SERIES_ID;
           if (aLast !== bLast) return aLast ? 1 : -1;
            return a.title.localeCompare(b.title, 'pl');
         }),
        });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
