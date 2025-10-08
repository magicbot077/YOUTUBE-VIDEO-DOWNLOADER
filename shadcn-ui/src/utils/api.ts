import { VideoInfo, DownloadRequest, DownloadTask, PlaylistInfo } from '@/types/video';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-url.com/api' 
  : 'http://localhost:5000/api';

class APIService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async getVideoInfo(url: string): Promise<VideoInfo> {
    return this.request<VideoInfo>('/video-info', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  async downloadVideo(request: DownloadRequest): Promise<DownloadTask> {
    return this.request<DownloadTask>('/download', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getDownloadProgress(taskId: string): Promise<DownloadTask> {
    return this.request<DownloadTask>(`/download/${taskId}/progress`);
  }

  async getPlaylistInfo(url: string): Promise<PlaylistInfo> {
    return this.request<PlaylistInfo>('/playlist-info', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  async getDownloadFile(taskId: string): string {
    return `${API_BASE_URL}/download/${taskId}/file`;
  }

  async checkHealth(): Promise<any> {
    return this.request('/health');
  }
}

export const apiService = new APIService();

// Utility functions
export const isYouTubeURL = (url: string): boolean => {
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
  return youtubeRegex.test(url);
};

export const isPlaylistURL = (url: string): boolean => {
  return url.includes('playlist?list=') || url.includes('&list=');
};

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

export const formatFileSize = (bytes?: number): string => {
  if (!bytes) return 'Unknown';
  
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

export const formatViewCount = (count: number): string => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M views`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K views`;
  }
  return `${count} views`;
};