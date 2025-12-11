import React from 'react';
import { Video } from '../types';
import { Play } from 'lucide-react';

interface VideoGridProps {
  videos: Video[];
  onVideoClick: (video: Video) => void;
  loading: boolean;
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos, onVideoClick, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm h-72 animate-pulse transition-colors duration-300">
            <div className="h-44 bg-gray-200 dark:bg-slate-700"></div>
            <div className="p-4 space-y-3">
              <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded-full w-3/4"></div>
              <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-full w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 pb-24">
      {videos.map((video) => (
        <div 
          key={video.id} 
          onClick={() => onVideoClick(video)}
          className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-[1.03] hover:-translate-y-2"
        >
          {/* Thumbnail Container */}
          <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-slate-900">
            <img 
              src={video.thumbnailUrl} 
              alt={video.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-lg">
              {video.duration}
            </div>
            {/* Play Overlay */}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                <Play size={32} fill="currentColor" className="text-red-500" />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 relative">
             {/* Decorative color strip */}
            <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: video.color }}></div>
            
            <div className="flex gap-3">
               <div 
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-lg shadow-sm"
                  style={{ backgroundColor: video.color }}
                >
                  {video.channelName.charAt(0)}
               </div>
               <div>
                 <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg leading-tight mb-1 line-clamp-2 transition-colors">{video.title}</h3>
                 <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold transition-colors">{video.channelName}</p>
                 <p className="text-gray-400 dark:text-gray-500 text-xs mt-1 transition-colors">{video.views}</p>
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;