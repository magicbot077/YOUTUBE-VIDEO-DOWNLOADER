import { useState, useCallback, useEffect } from 'react';
import { VideoInfo, DownloadRequest, DownloadTask, HistoryItem, PlaylistInfo } from '@/types/video';
import { apiService, isYouTubeURL, isPlaylistURL } from '@/utils/api';
import { toast } from 'sonner';

interface UseVideoDownloaderReturn {
  // Video state
  videoInfo: VideoInfo | null;
  playlistInfo: PlaylistInfo | null;
  isLoading: boolean;
  error: string | null;
  
  // Download state
  activeDownloads: Map<string, DownloadTask>;
  downloadHistory: HistoryItem[];
  
  // Actions
  fetchVideoInfo: (url: string) => Promise<void>;
  downloadVideo: (request: DownloadRequest) => Promise<void>;
  clearError: () => void;
  clearVideoInfo: () => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
}

const STORAGE_KEYS = {
  DOWNLOAD_HISTORY: 'yt-downloader-history',
  USER_SETTINGS: 'yt-downloader-settings',
} as const;

export const useVideoDownloader = (): UseVideoDownloaderReturn => {
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [playlistInfo, setPlaylistInfo] = useState<PlaylistInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDownloads, setActiveDownloads] = useState<Map<string, DownloadTask>>(new Map());
  const [downloadHistory, setDownloadHistory] = useState<HistoryItem[]>([]);

  // Load download history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.DOWNLOAD_HISTORY);
      if (stored) {
        const history = JSON.parse(stored) as HistoryItem[];
        setDownloadHistory(history);
      }
    } catch (error) {
      console.error('Failed to load download history:', error);
    }
  }, []);

  // Save download history to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DOWNLOAD_HISTORY, JSON.stringify(downloadHistory));
    } catch (error) {
      console.error('Failed to save download history:', error);
    }
  }, [downloadHistory]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearVideoInfo = useCallback(() => {
    setVideoInfo(null);
    setPlaylistInfo(null);
    setError(null);
  }, []);

  const fetchVideoInfo = useCallback(async (url: string) => {
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    if (!isYouTubeURL(url)) {
      setError('Please enter a valid YouTube URL');
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoInfo(null);
    setPlaylistInfo(null);

    try {
      if (isPlaylistURL(url)) {
        const playlist = await apiService.getPlaylistInfo(url);
        setPlaylistInfo(playlist);
        toast.success(`Loaded playlist with ${playlist.videoCount} videos`);
      } else {
        const video = await apiService.getVideoInfo(url);
        setVideoInfo(video);
        toast.success('Video information loaded successfully');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch video information';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const downloadVideo = useCallback(async (request: DownloadRequest) => {
    if (!videoInfo && !playlistInfo) {
      toast.error('No video selected for download');
      return;
    }

    try {
      const downloadTask = await apiService.downloadVideo(request);
      
      // Add to active downloads
      setActiveDownloads(prev => new Map(prev).set(downloadTask.taskId, downloadTask));
      
      // Simulate progress updates for demo
      const progressInterval = setInterval(() => {
        setActiveDownloads(prev => {
          const newMap = new Map(prev);
          const task = newMap.get(downloadTask.taskId);
          if (task && task.status === 'processing' && task.progress < 100) {
            newMap.set(downloadTask.taskId, {
              ...task,
              progress: Math.min(task.progress + Math.random() * 15, 100),
            });
          }
          return newMap;
        });
      }, 500);

      // Complete download after simulation
      setTimeout(() => {
        clearInterval(progressInterval);
        
        setActiveDownloads(prev => {
          const newMap = new Map(prev);
          const task = newMap.get(downloadTask.taskId);
          if (task) {
            const completedTask = {
              ...task,
              status: 'completed' as const,
              progress: 100,
              completedAt: new Date().toISOString(),
            };
            newMap.set(downloadTask.taskId, completedTask);

            // Add to history
            const historyItem: HistoryItem = {
              id: downloadTask.taskId,
              url: request.url,
              title: videoInfo?.title || 'Downloaded Video',
              thumbnail: videoInfo?.thumbnail || '',
              format: request.format,
              quality: request.quality || 'default',
              downloadedAt: new Date().toISOString(),
              fileSize: videoInfo?.formats.find(f => f.quality === request.quality)?.filesize,
            };

            setDownloadHistory(prev => [historyItem, ...prev.slice(0, 49)]); // Keep last 50
            toast.success(`Download completed: ${historyItem.title}`);
          }
          return newMap;
        });

        // Remove from active downloads after 5 seconds
        setTimeout(() => {
          setActiveDownloads(prev => {
            const newMap = new Map(prev);
            newMap.delete(downloadTask.taskId);
            return newMap;
          });
        }, 5000);
      }, 3000);

      toast.success('Download started successfully');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start download';
      setError(errorMessage);
      toast.error(errorMessage);
    }
  }, [videoInfo, playlistInfo]);

  const removeFromHistory = useCallback((id: string) => {
    setDownloadHistory(prev => prev.filter(item => item.id !== id));
    toast.success('Removed from download history');
  }, []);

  const clearHistory = useCallback(() => {
    setDownloadHistory([]);
    toast.success('Download history cleared');
  }, []);

  return {
    videoInfo,
    playlistInfo,
    isLoading,
    error,
    activeDownloads,
    downloadHistory,
    fetchVideoInfo,
    downloadVideo,
    clearError,
    clearVideoInfo,
    removeFromHistory,
    clearHistory,
  };
};