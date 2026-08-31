import React, { useEffect } from 'react';
import { 
  X, 
  Heart, 
  Eye, 
  MapPin, 
  Calendar, 
  Camera, 
  Download, 
  Share2, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Play
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface MediaLightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onToggleLike: (id: string) => void;
  isLiked: boolean;
  onNotify: (message: string, type?: 'success' | 'info') => void;
}

export const MediaLightboxModal: React.FC<MediaLightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  onToggleLike,
  isLiked,
  onNotify,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  const totalLikes = item.likes + (isLiked ? 1 : 0);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    onNotify('Direct portfolio link copied to clipboard!', 'success');
  };

  const handleDownload = () => {
    // Generate a downloadable link or open image in new window
    const link = document.createElement('a');
    link.href = item.imageFull || item.thumbnail;
    link.download = `${item.title.toLowerCase().replace(/\s+/g, '-')}-khulobaivan.jpg`;
    link.target = '_blank';
    link.click();
    onNotify('Download initiated for high-res asset.', 'success');
  };

  return (
    <div
      id="media-lightbox-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Top Floating Control Bar */}
      <div className="absolute top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 pointer-events-auto">
          <span className="text-xs font-bold text-white tracking-wide">{item.title}</span>
          <span className="text-[10px] text-indigo-400 font-mono">({item.category.toUpperCase()})</span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={handleShare}
            className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            title="Share work"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDownload}
            className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            title="Download asset"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            id="close-lightbox-btn"
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-900/80 hover:bg-rose-600 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            title="Close viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      {onPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-800 transition-all"
          aria-label="Previous work"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-800 transition-all"
          aria-label="Next work"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Center Media & Metadata Panel */}
      <div
        className="w-full max-w-6xl max-h-[88vh] mx-4 rounded-3xl overflow-hidden bg-slate-900/90 border border-slate-800 flex flex-col lg:flex-row shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Media Frame */}
        <div className="lg:w-7/12 xl:w-2/3 bg-black flex items-center justify-center relative min-h-[300px] sm:min-h-[450px] overflow-hidden">
          {item.category === 'video' && item.videoUrl ? (
            <video
              src={item.videoUrl}
              controls
              autoPlay
              className="w-full h-full max-h-[75vh] object-contain"
            />
          ) : (
            <img
              src={item.imageFull || item.thumbnail}
              alt={item.title}
              className="w-full h-full max-h-[75vh] object-contain select-none"
            />
          )}
        </div>

        {/* Details Sidebar */}
        <div className="lg:w-5/12 xl:w-1/3 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-slate-900">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider">
                  {item.subCategory || item.category}
                </span>
                {item.year && (
                  <span className="text-xs text-slate-400 font-mono">{item.year}</span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {item.title}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {item.description}
            </p>

            {/* Location & Client Details */}
            {(item.location || item.client) && (
              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-850 space-y-2">
                {item.location && (
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                )}
                {item.client && (
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>Client: {item.client}</span>
                  </div>
                )}
              </div>
            )}

            {/* EXIF Data Panel */}
            {item.exif && (
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                  <Camera className="w-4 h-4 text-cyan-400" />
                  <span>Technical & EXIF Data</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                  <div>
                    <span className="text-slate-500 block">Body:</span>
                    <span className="text-slate-300 font-medium">{item.exif.camera}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Optic:</span>
                    <span className="text-slate-300 font-medium">{item.exif.lens}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Focal:</span>
                    <span className="text-slate-300 font-medium">{item.exif.focalLength}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Exposure:</span>
                    <span className="text-slate-300 font-medium">{item.exif.settings}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tag Pills */}
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-[11px] text-indigo-300 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => onToggleLike(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isLiked
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-md shadow-rose-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span>{totalLikes} Appreciations</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Eye className="w-4 h-4" />
              <span>{item.views.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
