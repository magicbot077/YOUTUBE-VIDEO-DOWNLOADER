import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, HelpCircle, X, Trash2, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { HeroSection } from '@/components/HeroSection';
import { VideoPreview } from '@/components/VideoPreview';
import { DownloadOptions } from '@/components/DownloadOptions';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useVideoDownloader } from '@/hooks/useVideoDownloader';
import { formatFileSize } from '@/utils/api';
import { DownloadRequest } from '@/types/video';

export default function HomePage() {
  const [showHistory, setShowHistory] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  
  const {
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
  } = useVideoDownloader();

  const handleUrlSubmit = (url: string) => {
    fetchVideoInfo(url);
  };

  const handleDownload = (request: DownloadRequest) => {
    downloadVideo(request);
  };

  const handleNewDownload = () => {
    clearVideoInfo();
    clearError();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-all duration-500">
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4">
        {/* History Button */}
        <motion.button
          onClick={() => setShowHistory(true)}
          className="p-4 bg-white/20 dark:bg-black/30 backdrop-blur-md rounded-full border border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <History className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </motion.button>

        {/* Help Button */}
        <motion.button
          onClick={() => setShowHelp(true)}
          className="p-4 bg-white/20 dark:bg-black/30 backdrop-blur-md rounded-full border border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <HelpCircle className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="relative">
        {/* Hero Section - Always visible */}
        {!videoInfo && !playlistInfo && (
          <HeroSection onUrlSubmit={handleUrlSubmit} isLoading={isLoading} />
        )}

        {/* Content Section */}
        <AnimatePresence mode="wait">
          {(videoInfo || playlistInfo || error) && (
            <motion.div
              className="min-h-screen pt-20 pb-20 px-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Back Button */}
              <motion.div
                className="max-w-4xl mx-auto mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Button
                  onClick={handleNewDownload}
                  variant="outline"
                  className="bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 hover:bg-white/30 dark:hover:bg-black/30"
                >
                  ← New Download
                </Button>
              </motion.div>

              {/* Error Display */}
              {error && (
                <motion.div
                  className="max-w-4xl mx-auto mb-8 p-6 bg-red-500/20 backdrop-blur-sm rounded-2xl border border-red-500/30 text-red-700 dark:text-red-300"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="text-center font-medium">{error}</p>
                </motion.div>
              )}

              {/* Loading State */}
              {isLoading && (
                <motion.div
                  className="max-w-4xl mx-auto text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-3xl p-12 border border-white/20 dark:border-white/10">
                    <motion.div
                      className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full mx-auto mb-6"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <p className="text-xl text-gray-700 dark:text-gray-300">
                      Fetching video information...
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Video Preview */}
              {videoInfo && !isLoading && (
                <>
                  <VideoPreview 
                    video={videoInfo} 
                    onDownloadClick={() => {}} 
                  />
                  <DownloadOptions
                    video={videoInfo}
                    onDownload={handleDownload}
                    activeDownloads={activeDownloads}
                  />
                </>
              )}

              {/* Playlist Preview */}
              {playlistInfo && !isLoading && (
                <motion.div
                  className="max-w-6xl mx-auto"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl p-8 mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
                      {playlistInfo.title}
                    </h2>
                    <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
                      {playlistInfo.videoCount} videos in this playlist
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {playlistInfo.videos.slice(0, 6).map((video, index) => (
                        <motion.div
                          key={video.id}
                          className="bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full aspect-video object-cover rounded-xl mb-3"
                          />
                          <h3 className="font-semibold text-gray-800 dark:text-white text-sm line-clamp-2 mb-2">
                            {video.title}
                          </h3>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {video.uploader}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="text-center mt-8">
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Playlist downloads coming soon! For now, download videos individually.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Download History Modal */}
      <Dialog open={showHistory} onOpenChange={setShowHistory}>
        <DialogContent className="max-w-4xl max-h-[80vh] bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-white/20 dark:border-white/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800 dark:text-white flex items-center justify-between">
              Download History
              {downloadHistory.length > 0 && (
                <Button
                  onClick={clearHistory}
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="h-[60vh] pr-4">
            {downloadHistory.length === 0 ? (
              <div className="text-center py-12">
                <Download className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  No downloads yet
                </p>
                <p className="text-gray-500 dark:text-gray-500 text-sm">
                  Your download history will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {downloadHistory.map((item) => (
                  <motion.div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-xl border border-white/10"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.01 }}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-20 h-12 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 dark:text-white truncate">
                        {item.title}
                      </h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>{item.format.toUpperCase()} • {item.quality}</span>
                        {item.fileSize && <span>{formatFileSize(item.fileSize)}</span>}
                        <span>{new Date(item.downloadedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => window.open(item.url, '_blank')}
                        variant="outline"
                        size="sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => removeFromHistory(item.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Help Modal */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogContent className="max-w-2xl bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-white/20 dark:border-white/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800 dark:text-white">
              How to Use YouTube Downloader
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                📹 Supported URLs
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Regular YouTube videos: youtube.com/watch?v=...</li>
                <li>• Short URLs: youtu.be/...</li>
                <li>• Playlists: youtube.com/playlist?list=...</li>
                <li>• Mobile URLs: m.youtube.com/...</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                🎵 Available Formats
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• <strong>MP4 Video:</strong> 360p, 720p, 1080p quality options</li>
                <li>• <strong>MP3 Audio:</strong> Extract audio only from videos</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                🚀 How to Download
              </h3>
              <ol className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>1. Copy a YouTube video URL</li>
                <li>2. Paste it in the input field above</li>
                <li>3. Click "Get Video" to load information</li>
                <li>4. Choose your preferred format and quality</li>
                <li>5. Click "Download" to start the process</li>
              </ol>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                ⚡ Features
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Fast and free downloads</li>
                <li>• No registration required</li>
                <li>• Download history tracking</li>
                <li>• Dark/light mode support</li>
                <li>• Mobile-friendly design</li>
              </ul>
            </div>
            
            <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <strong>Note:</strong> This tool is for personal use only. Please respect YouTube's terms of service and copyright laws.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}