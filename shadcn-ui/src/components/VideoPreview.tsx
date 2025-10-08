import { motion } from 'framer-motion';
import { Play, Clock, Eye, User, Calendar } from 'lucide-react';
import { VideoInfo } from '@/types/video';
import { formatDuration, formatViewCount } from '@/utils/api';

interface VideoPreviewProps {
  video: VideoInfo;
  onDownloadClick: () => void;
}

export const VideoPreview = ({ video, onDownloadClick }: VideoPreviewProps) => {
  return (
    <motion.div
      className="max-w-4xl mx-auto mb-8"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Glassmorphism Card */}
      <div className="relative bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        
        {/* Content */}
        <div className="relative p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Thumbnail Section */}
            <motion.div
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={onDownloadClick}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full aspect-video object-cover"
                />
                
                {/* Play Overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                >
                  <motion.div
                    className="bg-white/20 backdrop-blur-sm rounded-full p-4"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Play className="w-12 h-12 text-white fill-white" />
                  </motion.div>
                </motion.div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-medium">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {formatDuration(video.duration)}
                </div>
              </div>
            </motion.div>

            {/* Video Info Section */}
            <div className="space-y-6">
              {/* Title */}
              <motion.h2
                className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white leading-tight"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                {video.title}
              </motion.h2>

              {/* Metadata */}
              <motion.div
                className="grid grid-cols-2 gap-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{video.uploader}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                  <Eye className="w-5 h-5" />
                  <span>{formatViewCount(video.viewCount)}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 col-span-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
                </div>
              </motion.div>

              {/* Description */}
              {video.description && (
                <motion.div
                  className="bg-white/30 dark:bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-white/10"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {video.description}
                  </p>
                </motion.div>
              )}

              {/* Available Formats */}
              <motion.div
                className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-white/10"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                  Available Formats:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {video.formats.map((format, index) => (
                    <motion.span
                      key={format.formatId}
                      className="px-3 py-1 bg-white/40 dark:bg-black/40 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 border border-white/20 dark:border-white/10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {format.quality} {format.ext.toUpperCase()}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};