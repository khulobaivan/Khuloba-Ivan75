import React from 'react';
import { 
  Play, 
  ArrowRight, 
  Sparkles, 
  Camera, 
  Video, 
  Film, 
  Download, 
  Award,
  Globe,
  Plus
} from 'lucide-react';

interface HeroProps {
  onWatchReel: () => void;
  onOpenUpload: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onWatchReel, onOpenUpload }) => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-blue-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Tagline Badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide uppercase shadow-inner"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Visual Storyteller & Creative Director</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-title"
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              Khulobaivan
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-300">
                Create. Capture. Inspire.
              </span>
            </h1>

            {/* Narrative Subtitle */}
            <p
              id="hero-description"
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              A curated digital sanctuary showcasing fine-art landscape photography, 
              4K cinematic documentary films, brand identity systems, and open-source creative 
              resources.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <a
                id="hero-cta-portfolio"
                href="#portfolio"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore Works</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-cta-reel"
                onClick={onWatchReel}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-indigo-500/50 text-sm font-semibold transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-indigo-600/30 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Watch 2026 Reel</span>
              </button>

              <button
                id="hero-cta-upload"
                onClick={onOpenUpload}
                className="flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-indigo-300 border border-dashed border-slate-700 hover:border-indigo-500/40 text-xs font-medium transition-colors"
                title="Add your own work to this live session"
              >
                <Plus className="w-4 h-4 text-indigo-400" />
                <span>Add Work</span>
              </button>
            </div>

            {/* Quick Stats Strip */}
            <div
              id="hero-stats"
              className="grid grid-cols-3 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-slate-800/80 w-full"
            >
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">45+</div>
                <div className="text-xs text-slate-400 font-medium">Curated Works</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-indigo-400">150K+</div>
                <div className="text-xs text-slate-400 font-medium">Reel Views</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-purple-400">4K 60p</div>
                <div className="text-xs text-slate-400 font-medium">Cinema Spec</div>
              </div>
              <div className="hidden sm:block">
                <div className="text-xl sm:text-2xl font-black text-cyan-400">14+</div>
                <div className="text-xs text-slate-400 font-medium">Free Resources</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Frame / Interactive Reel Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative group rounded-3xl overflow-hidden p-1.5 bg-gradient-to-b from-slate-700/60 via-indigo-500/20 to-purple-600/30 shadow-2xl shadow-indigo-950/60">
              
              {/* Card Container */}
              <div className="relative rounded-[22px] overflow-hidden bg-slate-900 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"
                  alt="Khulobaivan alpine expedition"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Vignette & Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Top Corner Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                  <span className="w-2 h-2 rounded-full bg-red-500 -ml-4"></span>
                  <span>FEATURED SHOWCASE</span>
                </div>

                {/* Center Play Button Overlay */}
                <button
                  id="hero-play-featured-btn"
                  onClick={onWatchReel}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-xl shadow-indigo-600/50 group-hover:scale-110 group-hover:bg-indigo-500 active:scale-95 transition-all"
                  aria-label="Play showreel"
                >
                  <Play className="w-6 h-6 fill-current ml-1" />
                </button>

                {/* Bottom Card Info */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white tracking-wide">
                      Chronicles of the Frozen Peak
                    </span>
                    <span className="text-[11px] text-indigo-300">
                      Swiss Alps & Dolomites • 4K Cinema
                    </span>
                  </div>
                  <button
                    onClick={onWatchReel}
                    className="px-3 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white text-xs font-semibold transition-colors"
                  >
                    Play Reel
                  </button>
                </div>

              </div>

            </div>

            {/* Decorative Floating Badges */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-6 px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-xl animate-bounce duration-1000">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                <Camera className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-white leading-tight">Sony FX3 & A7R V</p>
                <p className="text-[10px] text-slate-400">Master Production Kit</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute -top-4 -right-4 px-4 py-2 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-xl">
              <div className="w-7 h-7 rounded-lg bg-purple-600/20 text-purple-400 flex items-center justify-center">
                <Film className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-white leading-tight">10-Bit S-Log3</p>
                <p className="text-[10px] text-slate-400">Cinema Grade LUTs</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
