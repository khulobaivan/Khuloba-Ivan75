import React, { useEffect, useRef, useState } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Clock, 
  Eye, 
  Film, 
  Sparkles,
  Share2
} from 'lucide-react';
import { VideoItem } from '../types';

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
  onSelectRelated?: (video: VideoItem) => void;
  allVideos?: VideoItem[];
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  onClose,
  onSelectRelated,
  allVideos = [],
  onNotify,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [cinemaLights, setCinemaLights] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isPlaying]);

  if (!video) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    onNotify('Video reel link copied!', 'success');
  };

  const related = allVideos.filter((v) => v.id !== video.id).slice(0, 3);

  return (
    <div
      id="video-player-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded bg-purple-600/90 text-white text-[11px] font-bold">
              {video.quality}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white truncate max-w-md">
              {video.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Share reel"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              id="close-video-modal-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-rose-600 transition-colors"
              title="Close viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cinematic Video Player Container */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center group">
          <video
            ref={videoRef}
            src={video.videoSrc}
            autoPlay
            loop
            playsInline
            className="w-full h-full object-contain"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* Quick Floating Play/Pause Center Indicator on Hover */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-purple-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-110 transition-all shadow-2xl"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>

          {/* Bottom Custom Control Strip */}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-2 rounded-lg bg-slate-900/80 text-white hover:bg-purple-600 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <button
                onClick={toggleMute}
                className="p-2 rounded-lg bg-slate-900/80 text-white hover:bg-purple-600 transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>{video.duration}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 flex items-center gap-1 mr-2">
                <Eye className="w-3.5 h-3.5 text-purple-400" />
                <span>{video.views.toLocaleString()} views</span>
              </span>
            </div>
          </div>
        </div>

        {/* Video Notes & Production Breakdown */}
        <div className="p-6 sm:p-8 space-y-6 bg-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-bold text-white">Director's Production Notes</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {video.directorNotes || video.description}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {video.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
                  Production Kit Used
                </h4>
                <div className="space-y-1.5">
                  {video.gearUsed?.map((gear, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                      <span>{gear}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Related Showreels */}
          {related.length > 0 && onSelectRelated && (
            <div className="pt-6 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                More Showreels & Short Films
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelated(rel)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-850 hover:border-purple-500/40 cursor-pointer flex items-center gap-3 transition-colors"
                  >
                    <img
                      src={rel.thumbnail}
                      alt={rel.title}
                      className="w-14 h-10 object-cover rounded-lg shrink-0"
                    />
                    <div className="truncate">
                      <p className="text-xs font-bold text-white truncate">{rel.title}</p>
                      <p className="text-[10px] text-purple-400">{rel.duration} • {rel.quality}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
