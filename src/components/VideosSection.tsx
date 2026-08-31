import React from 'react';
import { Play, Video, Film, Clock, Eye, Sparkles, ArrowUpRight } from 'lucide-react';
import { VideoItem } from '../types';

interface VideosSectionProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
}

export const VideosSection: React.FC<VideosSectionProps> = ({
  videos,
  onSelectVideo,
}) => {
  return (
    <section id="videos" className="py-24 relative bg-slate-900/50 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-purple-400 text-xs font-bold tracking-widest uppercase mb-2">
              <Film className="w-3.5 h-3.5" />
              <span>Cinematography & Motion</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured 4K Showreels
            </h2>
          </div>

          <p className="text-slate-400 text-sm max-w-md leading-relaxed">
            High-framerate aerial sequences, documentary narratives, and commercial film projects 
            graded in DaVinci Wide Gamut.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              id={`video-card-${video.id}`}
              onClick={() => onSelectVideo(video)}
              className="group relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800/90 hover:border-purple-500/40 transition-all duration-300 cursor-pointer shadow-xl shadow-black/30 flex flex-col justify-between"
            >
              {/* Video Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Ambient Cinematic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Top Badges: Quality & Duration */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-purple-600/90 backdrop-blur-md text-white text-[11px] font-bold shadow-md">
                    {video.quality}
                  </span>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-slate-200 text-xs font-semibold border border-white/10">
                    <Clock className="w-3 h-3 text-purple-400" />
                    <span>{video.duration}</span>
                  </div>
                </div>

                {/* Center Play Button Overlay */}
                <div className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-2xl shadow-purple-600/60 group-hover:scale-110 group-hover:bg-purple-500 transition-all">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>

                {/* Views Counter */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 text-[11px] text-slate-300 backdrop-blur-md">
                  <Eye className="w-3.5 h-3.5 text-purple-400" />
                  <span>{video.views.toLocaleString()} views</span>
                </div>
              </div>

              {/* Card Meta & Info */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[11px] font-bold text-purple-400 tracking-wider uppercase block mb-1">
                    {video.category}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                    {video.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                    {video.description}
                  </p>
                </div>

                {/* Gear Used Pills & CTA */}
                <div className="pt-4 border-t border-slate-850 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {video.gearUsed?.slice(0, 2).map((gear, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400"
                      >
                        {gear}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Watch Cinema</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
