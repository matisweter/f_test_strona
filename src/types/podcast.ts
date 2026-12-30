export type PodcastSeries = {
  id: string;
  title: string;
  description: string;
  hosts: string;
  image_url: string;
  playlist_id: string;
  accent_color: string | null;
};

export type LatestVideo = {
  videoId: string;
  title: string;
  published: string;
  description: string;
};

export type PlaylistEpisode = {
  videoId: string;
  title: string;
  published: string;
};

export type PlaylistEpisodes = {
  title: string;
  episodes: PlaylistEpisode[];
};
