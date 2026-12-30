import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useLatestVideos } from '@/hooks/useLatestVideos';
import { formatPolishDate } from '@/lib/format';

export function LatestEpisode() {
  const state = useLatestVideos();
  const [playing, setPlaying] = useState(false);

  if (state.status === 'loading') {
    return (
      <div className="flex flex-col gap-4">
        <div className="aspect-video w-full animate-pulse rounded-leaf bg-white/10" />
        <div className="h-6 w-2/3 animate-pulse rounded-leaf-sm bg-white/10" />
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="glass flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-leaf px-6 text-center">
        <p className="text-base font-bold text-white">Nie udało się wczytać najnowszego odcinka</p>
        <p className="text-sm text-white/70">Odśwież stronę za chwilę, spróbujemy ponownie.</p>
      </div>
    );
  }

  const [video, ...previousVideos] = state.videos;
  const youtubeUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

  return (
    <div className="flex flex-col gap-12">
      <article className="flex flex-col gap-6">
        <div className="relative aspect-video w-full overflow-hidden rounded-leaf bg-black shadow-2xl shadow-black/50 ring-1 ring-white/10">
          {playing ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full cursor-pointer"
              aria-label={`Odtwórz: ${video.title}`}
            >
              <img
                src={`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`}
                alt=""
                className="h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden="true" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent/60 shadow-2xl shadow-accent/40 backdrop-blur-md transition-all duration-700 ease-fluid group-hover:scale-110 group-hover:bg-accent">
                <Play className="icon-gradient-fill ml-1 h-8 w-8" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3">
                    <span
            className="h-4 min-w-0 flex-1 rounded-[0.375rem_0_0.375rem_0] bg-gradient-to-l from-accent/60 to-accent/1"
            aria-hidden="true"
          />
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Najnowszy odcinek
          </p>
          <h2 className="text-2xl text-white sm:text-3xl">{video.title}</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <time dateTime={video.published} className="text-sm text-white/70">
              {formatPolishDate(video.published)}
            </time>
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
              Obejrzyj na YouTube
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      {previousVideos.length > 0 && (
        <div className="flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Sprawdź także:</p>
          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {previousVideos.map((previous) => (
              <li key={previous.videoId}>
                <a
                  href={`https://www.youtube.com/watch?v=${previous.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3"
                >
                  <div className="relative aspect-video overflow-hidden rounded-leaf-sm bg-ink-soft ring-1 ring-white/10">
                    <img
                      src={`https://i.ytimg.com/vi/${previous.videoId}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-1000 ease-fluid group-hover:scale-105"
                    />
                  </div>
                  <h3 className="line-clamp-3 sm:line-clamp-2 text-sm text-white transition-colors duration-500 group-hover:text-accent">
                    {previous.title}
                  </h3>
                  <time dateTime={previous.published} className="text-xs text-white/65">
                    {formatPolishDate(previous.published)}
                  </time>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
