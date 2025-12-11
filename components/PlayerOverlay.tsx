import React, { useState, useEffect } from 'react';
import { Video } from '../types';
import { X, Play, Pause, Volume2, Maximize, SkipForward, ThumbsUp } from 'lucide-react';

interface PlayerOverlayProps {
  video: Video;
  onClose: () => void;
}

const PlayerOverlay: React.FC<PlayerOverlayProps> = ({ video, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const isMp4 = video.videoUrl?.toLowerCase().endsWith('.mp4') || video.videoUrl?.toLowerCase().endsWith('.webm');
  // Detectar Youtube: suporta watch?v=ID e youtu.be/ID e embed/ID
  const isYoutube = video.videoUrl && (video.videoUrl.includes('youtube') || video.videoUrl.includes('youtu.be'));

  const getYoutubeEmbedUrl = (url: string) => {
    let videoId = '';
    if (url.includes('embed/')) {
      return url;
    }
    if (url.includes('v=')) {
      videoId = url.split('v=')[1]?.split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1];
    }
    
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  useEffect(() => {
    // Only simulate progress if it's NOT a real video
    if (video.videoUrl) return;

    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, video.videoUrl]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center animate-in fade-in duration-300">
      
      {/* Close Button Area */}
      <div className="absolute top-4 left-4 z-[60]">
        <button 
          onClick={onClose}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full p-3 transition-all"
        >
          <X size={32} strokeWidth={3} />
        </button>
      </div>

      {/* Main Player Area */}
      <div className="w-full max-w-5xl aspect-video bg-black relative group shadow-2xl rounded-xl overflow-hidden flex items-center justify-center">
        
        {/* Render Real Video if URL exists */}
        {video.videoUrl ? (
          <>
            {isMp4 ? (
              <video 
                src={video.videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full"
              />
            ) : isYoutube ? (
              <iframe 
                src={getYoutubeEmbedUrl(video.videoUrl)}
                title={video.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              // Generic fallback iframe/video tag
              <iframe 
                 src={video.videoUrl} 
                 className="w-full h-full border-0" 
                 allowFullScreen 
              />
            )}
          </>
        ) : (
          /* Simulation Mode (Original) */
          <>
            <img 
              src={video.thumbnailUrl} 
              alt="Video Content" 
              className={`w-full h-full object-cover opacity-80 ${isPlaying ? 'animate-pulse' : ''}`} 
              style={{ animationDuration: '3s' }}
            />
            
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center pl-2 shadow-xl hover:scale-110 transition-transform"
                >
                  <Play size={48} fill="white" className="text-white" />
                </button>
              </div>
            )}

            {/* Simulated Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-full h-2 bg-gray-600 rounded-full mb-4 cursor-pointer overflow-hidden">
                <div 
                  className="h-full bg-red-600 rounded-full relative" 
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform"></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-white">
                <div className="flex items-center gap-6">
                  <button onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" />}
                  </button>
                  <button>
                    <SkipForward size={28} />
                  </button>
                  <div className="flex items-center gap-2">
                    <Volume2 size={24} />
                    <div className="w-20 h-1 bg-gray-400 rounded-full">
                      <div className="w-2/3 h-full bg-white rounded-full"></div>
                    </div>
                  </div>
                  <span className="font-mono text-sm opacity-80">Simulado</span>
                </div>

                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20">
                    <ThumbsUp size={20} />
                    <span className="text-sm font-bold">Gostei</span>
                  </button>
                  <button>
                    <Maximize size={24} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Video Details Below */}
      <div className="w-full max-w-5xl mt-6 px-4 md:px-0 text-white flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-2">{video.title}</h1>
          <div className="flex items-center gap-3">
             <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-black font-bold text-xl"
                style={{ backgroundColor: video.color }}
              >
                {video.channelName.charAt(0)}
             </div>
             <div>
               <p className="font-bold text-lg">{video.channelName}</p>
               <p className="text-gray-400 text-sm">{video.description}</p>
             </div>
          </div>
        </div>
        
        {/* Next Up / Suggestions - simplified */}
        <div className="hidden lg:block w-64 bg-white/10 rounded-xl p-4">
           <p className="text-sm font-bold mb-2 text-gray-300">A seguir</p>
           <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-2">
                   <div className="w-20 h-12 bg-gray-700 rounded-lg"></div>
                   <div className="space-y-1">
                      <div className="w-24 h-3 bg-gray-600 rounded"></div>
                      <div className="w-16 h-2 bg-gray-700 rounded"></div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

    </div>
  );
};

export default PlayerOverlay;