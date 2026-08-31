import React, { useState } from 'react';
import { 
  Camera, 
  Video, 
  Palette, 
  Sparkles, 
  CheckCircle, 
  Disc, 
  Plane, 
  Mic, 
  Sun, 
  ArrowRight,
  Layers,
  Award,
  Clock,
  Compass
} from 'lucide-react';
import { GEAR_COLLECTION } from '../data/initialData';

export const AboutSection: React.FC = () => {
  const [activeGearCategory, setActiveGearCategory] = useState<string>('Cameras');

  const disciplines = [
    {
      icon: <Camera className="w-5 h-5 text-indigo-400" />,
      title: 'Fine-Art Photography',
      description: 'Landscape expeditions, moody urban chiaroscuro, and high-fashion editorial portraiture with calibrated color fidelity.',
      highlights: ['Sony 61MP Stills', 'Medium Format Aesthetics', 'Architectural Alignment'],
    },
    {
      icon: <Video className="w-5 h-5 text-purple-400" />,
      title: 'Cinematography & Reels',
      description: 'Dynamic 4K 120p slow-motion, aerial drone panoramas, and rhythmic storyboards tailored for documentary & commercial films.',
      highlights: ['10-Bit 4:2:2 S-Log3', 'DaVinci Resolve Color', 'Aerial Parallax Flight'],
    },
    {
      icon: <Palette className="w-5 h-5 text-cyan-400" />,
      title: 'Brand & Visual Systems',
      description: 'Sculpting distinctive brand identities, editorial layout design, and abstract 3D tokens that stand out in crowded markets.',
      highlights: ['Custom Typography', 'Packaging & Print', 'Motion Graphics Tokens'],
    },
    {
      icon: <Layers className="w-5 h-5 text-amber-400" />,
      title: 'Creative Direction',
      description: 'Concept treatments, call sheets, lighting architecture, and seamless client communication from concept to final cut.',
      highlights: ['Comprehensive Treatments', 'Talent Directing', 'Licensing Contracts'],
    },
  ];

  const gearCategories = ['Cameras', 'Lenses', 'Drones & Gimbals', 'Audio & Lighting'];

  const filteredGear = GEAR_COLLECTION.filter(
    (item) => item.category === activeGearCategory
  );

  const getGearIcon = (iconName: string) => {
    switch (iconName) {
      case 'Camera':
        return <Camera className="w-4 h-4 text-indigo-400" />;
      case 'Disc':
        return <Disc className="w-4 h-4 text-purple-400" />;
      case 'Plane':
        return <Plane className="w-4 h-4 text-cyan-400" />;
      case 'Mic':
        return <Mic className="w-4 h-4 text-rose-400" />;
      case 'Sun':
        return <Sun className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <section id="about" className="py-24 relative bg-slate-900/40 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Artist Philosophy & Vision</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Khulobaivan
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
            I craft immersive visual narratives that bridge the delicate gap between raw human emotion, 
            untamed natural geometry, and timeless aesthetic design.
          </p>
        </div>

        {/* Top Story & Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          
          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85"
                alt="Khulobaivan behind the lens"
                className="w-full h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700/70">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Ivan Khuloba</h4>
                    <p className="text-xs text-indigo-300">Visual Director & Media Creator</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold">
                    Global Base
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Text & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-white leading-snug">
              "Every frame is an intentional conversation with light, space, and time."
            </h3>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Based between alpine ridges and bustling metropolitan centers, I have spent the last 8+ years 
              documenting stories for global brands, editorial magazines, and independent film projects. 
              My background integrates fine-art landscape photography, commercial drone cinematography, 
              and precision graphic design systems.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Whether conducting multi-day high-altitude shoots in sub-zero alpine conditions or constructing 
              minimalist studio lighting setups for luxury brands, I believe in an uncompromising dedication 
              to craft, color fidelity, and authentic storytelling.
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-xs font-semibold text-indigo-300 block">8+ Years</span>
                <span className="text-xs text-slate-400">Field Experience</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <span className="text-xs font-semibold text-purple-300 block">24+ Countries</span>
                <span className="text-xs text-slate-400">Locations Filmed</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 col-span-2 sm:col-span-1">
                <span className="text-xs font-semibold text-cyan-300 block">100% Licensed</span>
                <span className="text-xs text-slate-400">FAA & EASA Drone</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                id="about-cta-contact"
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all"
              >
                <span>Initiate a Collaboration</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Core Creative Disciplines */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Creative Disciplines & Capabilities
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Specialized skills refined through commercial campaigns, documentaries, and publications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {disciplines.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800/90 hover:border-indigo-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-slate-850">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <CheckCircle className="w-3 h-3 text-indigo-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Master Production Kit / Gear Showcase */}
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800/90 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                Field Tested & Calibrated
              </span>
              <h3 className="text-xl font-bold text-white mt-1">Master Production Gear</h3>
            </div>

            {/* Gear Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800">
              {gearCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveGearCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeGearCategory === cat
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {filteredGear.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-850 hover:border-slate-700 flex items-start gap-3.5 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800/90 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  {getGearIcon(item.iconName)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-indigo-300 font-medium">{item.role}</p>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{item.specs}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
