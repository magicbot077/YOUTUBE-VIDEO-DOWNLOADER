export interface VideoFormat {
  format_id: string;
  format_note: string;
  ext: string;
  quality: string;
  filesize?: number;
  fps?: number;
  vcodec?: string;
  acodec?: string;
}

export interface VideoInfo {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  duration: number;
  view_count: number;
  upload_date: string;
  uploader: string;
  formats: VideoFormat[];
}

export interface PlaylistInfo {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  video_count: number;
  videos: VideoInfo[];
}

export interface DownloadRequest {
  url: string;
  format: 'mp4' | 'mp3';
  quality?: string;
}

export interface DownloadTask {
  task_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  file_path?: string;
  error_message?: string;
  created_at: string;
  completed_at?: string;
}

export interface HistoryItem {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
  format: string;
  quality: string;
  downloadedAt: string;
  fileSize?: number;
}