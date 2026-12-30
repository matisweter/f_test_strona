import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { LatestVideo } from '@/types/podcast';

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 1500;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export type LatestVideosState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; videos: LatestVideo[] };

const isLatestVideo = (item: unknown): item is LatestVideo => {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.videoId === 'string' &&
    /^[\w-]{6,20}$/.test(candidate.videoId) &&
    typeof candidate.title === 'string' &&
    typeof candidate.published === 'string' &&
    typeof candidate.description === 'string'
  );
};

const isLatestVideosBody = (body: unknown): body is { videos: LatestVideo[] } => {
  if (typeof body !== 'object' || body === null) return false;
  const videos = (body as Record<string, unknown>).videos;
  return Array.isArray(videos) && videos.length > 0 && videos.every(isLatestVideo);
};

export function useLatestVideos(): LatestVideosState {
  const [state, setState] = useState<LatestVideosState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    (async () => {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const { data, error } = await supabase.functions.invoke<unknown>('latest-video', {
      method: 'GET',
    });

    if (cancelled) return;

    if (!error && isLatestVideosBody(data)) {
      setState({ status: 'success', videos: data.videos });
      return;
    }

    console.error(`latest-video attempt ${attempt} failed:`, error, data);

    if (attempt < MAX_ATTEMPTS) {
      await sleep(RETRY_DELAY_MS * attempt);
      if (cancelled) return;
    }
  }

  setState({ status: 'error' });
})();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
