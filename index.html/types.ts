
export enum LogStatus {
  RESOLVED = 'RESOLVED',
  DEBUGGING = 'DEBUGGING',
  INVESTIGATING = 'INVESTIGATING',
  MONITORING = 'MONITORING'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  status: LogStatus;
  title: string;
  description: string;
  tags: string[];
}

export interface VlogEntry {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  views: string;
  date: string;
  videoUrl: string;
}

export interface KBArticle {
  id: string;
  category: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: string;
  comments: string;
  date: string;
}

export type ViewType = 'logs' | 'vlogs' | 'db' | 'ai' | 'networking' | 'instagram';
