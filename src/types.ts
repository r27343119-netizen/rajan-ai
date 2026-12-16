export interface Scene {
  id: string;
  title: string;
  narration: string;
  visualQuery: string;
  visualType: 'video' | 'image';
  mediaUrl: string;
  thumbnailUrl?: string;
  duration: number; // in seconds
  transition: 'fade' | 'slide' | 'zoom' | 'cut';
  captionStyle: 'standard' | 'karaoke' | 'minimal' | 'pop';
}

export interface Project {
  id: string;
  title: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  voiceId: string;
  backgroundMusicId: string;
  musicVolume: number;
  scenes: Scene[];
  updatedAt: string;
  status: 'draft' | 'rendering' | 'ready';
  thumbnailUrl: string;
}

export interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  accent: string;
  language: string;
  sampleText: string;
  style: string;
  avatarUrl: string;
}

export interface Template {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnailUrl: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  defaultPrompt: string;
  scenesCount: number;
}

export interface StockMedia {
  id: string;
  title: string;
  type: 'video' | 'image';
  url: string;
  thumbnailUrl: string;
  duration?: number;
  category: string;
}
