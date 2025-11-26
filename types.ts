export enum ContentType {
  VIDEO = 'VIDEO',
  PHOTO = 'PHOTO'
}

export interface MediaItem {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  mediaUrl: string; // Video URL or High-res Image URL
  type: ContentType;
  duration?: number; // In seconds, for videos
  progress?: number; // 0 to 100 representing percentage watched
  tags: string[];
  isNew?: boolean;
}

export interface Category {
  id: string;
  title: string;
  items: MediaItem[];
}