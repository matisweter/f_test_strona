import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { PlaylistEpisode, PlaylistEpisodes } from '@/types/podcast';

export type PlaylistEpisodesState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; playlist: PlaylistEpisodes };

const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 1500;

const isPlaylistEpisode = (row: unknown): row is PlaylistEpisode => {
  if (typeof row !== 'object' || row === null) return false;
  const candidate = row as Record<string, unknown>;
  return (
    typeof candidate.videoId === 'string' &&
    /^[\w-]{6,20}$/.test(candidate.videoId) &&
    typeof candidate.title === 'string' &&
    typeof candidate.published === 'string'
  );
};

const isPlaylistEpisodes = (body: unknown): body is PlaylistEpisodes => {
  if (typeof body !== 'object' || body === null) return false;
  const candidate = body as Record<string, unknown>;
  return (
    typeof candidate.title === 'string' &&
    Array.isArray(candidate.episodes) &&
    candidate.episodes.every(isPlaylistEpisode)
  );
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function usePlaylistEpisodes(playlistId: string): PlaylistEpisodesState {
  const [state, setState] = useState<PlaylistEpisodesState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setState({ status: 'loading' });

      for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        const { data, error } = await supabase.functions.invoke<unknown>('podcast-episodes', {
          body: { playlist_id: playlistId },
        });

        if (cancelled) return;

        if (!error && isPlaylistEpisodes(data)) {
          setState({ status: 'success', playlist: data });
          return;
        }

        console.error(`podcast-episodes attempt ${attempt} failed:`, error, data);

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
  }, [playlistId]);

  return state;
}