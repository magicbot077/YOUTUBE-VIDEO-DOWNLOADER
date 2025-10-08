import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileVideo, Music, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { VideoInfo, DownloadRequest, DownloadTask } from '@/types/video';
import { formatFileSize } from '@/utils/api';

interface DownloadOptionsProps {
  video: VideoInfo;
  onDownload: (request: DownloadRequest) => void;
  activeDownloads: Map<string, DownloadTask>;
}

export const DownloadOptions = ({ video, onDownload, activeDownloads }: DownloadOptionsProps) => {
  const [selectedFormat, setSelectedFormat] = useState<'mp4' | 'mp3'>('mp4');
  const [selectedQuality, setSelectedQuality] = useState<string>('720p');

  // Get available qualities for selected format
  const availableQualities = video.formats
    .filter(format => {
      if (selectedFormat === 'mp3') return format.ext === 'mp3' || format.quality === 'audio';
      return format.ext === 'mp4';
    })
    .map(format => ({
      value: format.quality,
      label: `${format.quality} ${format.ext.toUpperCase()}`,
      size: format.filesize,
      formatNote: format.formatNote,
    }));

  const handleDownload = () => {
    const request: DownloadRequest = {
      url: `https://youtube.com/watch?v=${video.id}`,
      format: selectedFormat,
      quality: selectedQuality,
    };
    onDownload(request);
  };

  const activeDownloadsList = Array.from(activeDownloads.values());

  return (
    <motion.div
      className="max-w-4xl mx-auto mb-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Download Options Card */}
      <div className="bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl p-8">
        <motion.h3
          className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Choose Download Options
        </motion.h3>

        {/* Format Selection */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Video Format */}
          <motion.button
            onClick={() => setSelectedFormat('mp4')}
            className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
              selectedFormat === 'mp4'
                ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/25'
                : 'border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 hover:border-blue-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FileVideo className={`w-12 h-12 mx-auto mb-4 ${
              selectedFormat === 'mp4' ? 'text-blue-500' : 'text-gray-600 dark:text-gray-400'
            }`} />
            <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Video (MP4)
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Download as video file with audio
            </p>
          </motion.button>

          {/* Audio Format */}
          <motion.button
            onClick={() => setSelectedFormat('mp3')}
            className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
              selectedFormat === 'mp3'
                ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/25'
                : 'border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/10 hover:border-purple-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Music className={`w-12 h-12 mx-auto mb-4 ${
              selectedFormat === 'mp3' ? 'text-purple-500' : 'text-gray-600 dark:text-gray-400'
            }`} />
            <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Audio (MP3)
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Extract audio only
            </p>
          </motion.button>
        </motion.div>

        {/* Quality Selection */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label className="block text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Quality Selection:
          </label>
          
          <Select value={selectedQuality} onValueChange={setSelectedQuality}>
            <SelectTrigger className="w-full p-4 bg-white/30 dark:bg-black/30 backdrop-blur-sm border border-white/20 dark:border-white/10 rounded-xl text-lg">
              <SelectValue placeholder="Select quality" />
            </SelectTrigger>
            <SelectContent className="bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-xl">
              {availableQualities.map((quality) => (
                <SelectItem 
                  key={quality.value} 
                  value={quality.value}
                  className="text-lg p-3 hover:bg-white/20 dark:hover:bg-white/10"
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{quality.label}</span>
                    {quality.size && (
                      <span className="text-sm text-gray-500 ml-4">
                        {formatFileSize(quality.size)}
                      </span>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Download Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={handleDownload}
            disabled={activeDownloadsList.length > 0}
            className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-6 h-6 mr-3" />
            Download {selectedFormat.toUpperCase()} ({selectedQuality})
          </Button>
        </motion.div>
      </div>

      {/* Active Downloads */}
      <AnimatePresence>
        {activeDownloadsList.length > 0 && (
          <motion.div
            className="mt-6 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-white/10 shadow-xl p-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Active Downloads
            </h4>
            
            <div className="space-y-4">
              {activeDownloadsList.map((download) => (
                <motion.div
                  key={download.taskId}
                  className="bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-gray-800 dark:text-white">
                      {video.title}
                    </span>
                    <div className="flex items-center space-x-2">
                      {download.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : download.status === 'failed' ? (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      ) : (
                        <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                      )}
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {Math.round(download.progress)}%
                      </span>
                    </div>
                  </div>
                  
                  <Progress 
                    value={download.progress} 
                    className="h-2 bg-white/20 dark:bg-black/20"
                  />
                  
                  {download.status === 'completed' && (
                    <motion.p
                      className="text-sm text-green-600 dark:text-green-400 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      Download completed! Check your downloads folder.
                    </motion.p>
                  )}
                  
                  {download.status === 'failed' && download.errorMessage && (
                    <motion.p
                      className="text-sm text-red-600 dark:text-red-400 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      Error: {download.errorMessage}
                    </motion.p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};