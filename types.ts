export interface Video {
  id: string;
  title: string;
  channelName: string;
  thumbnailUrl: string; // We will generate this using picsum based on ID
  duration: string;
  description: string;
  color: string; // For the background card accent
  views: string;
  videoUrl?: string; // Optional: URL for real video playback (MP4 or Embed)
}

export enum CategoryType {
  RECOMMENDED = 'Recomendados',
  SHOWS = 'Desenhos',
  MUSIC = 'Música',
  LEARNING = 'Aprender',
  EXPLORE = 'Explorar',
  GAMING = 'Jogos'
}

export interface Category {
  id: CategoryType;
  label: string;
  color: string;
  icon: string;
}

export type AppView = 'home' | 'watch' | 'search';