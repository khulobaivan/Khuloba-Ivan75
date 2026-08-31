import React, { useState } from 'react';
import { 
  Sparkles, 
  Mail, 
  Send, 
  Instagram, 
  Youtube, 
  Linkedin, 
  ArrowUp,
  Heart,
  CheckCircle2
} from 'lucide-react';

interface FooterProps {
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNotify }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setIsSubscribed(true);
    onNotify(`Subscribed ${newsletterEmail} to Khulobaivan updates!`, 'success');
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-850 pt-16 pb-12 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-850">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-lg text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300">
                    K
                  </span>
                </div>
              </div>
              <div>
                <span className="font-bold text-lg text-white block leading-tight">Khulobaivan</span>
                <span className="text-[10px] text-indigo-400 font-semibold tracking-wider uppercase">
                  Create. Capture. Inspire.
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Visual director and storyteller dedicated to capturing raw natural grandeur, 
              cinematic human narratives, and high-precision visual systems for international brands.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#home" className="hover:text-indigo-300 transition-colors">Home Studio</a></li>
              <li><a href="#about" className="hover:text-indigo-300 transition-colors">About & Gear</a></li>
              <li><a href="#portfolio" className="hover:text-indigo-300 transition-colors">Selected Portfolio</a></li>
              <li><a href="#videos" className="hover:text-indigo-300 transition-colors">4K Cinema Reels</a></li>
              <li><a href="#documents" className="hover:text-indigo-300 transition-colors">Documents & LUTs</a></li>
              <li><a href="#blog" className="hover:text-indigo-300 transition-colors">Journal & Guides</a></li>
              <li><a href="#contact" className="hover:text-indigo-300 transition-colors">Commission Inquiry</a></li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Disciplines</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#portfolio" className="hover:text-indigo-300 transition-colors">Landscape & Aerials</a></li>
              <li><a href="#portfolio" className="hover:text-indigo-300 transition-colors">Commercial Stills</a></li>
              <li><a href="#videos" className="hover:text-indigo-300 transition-colors">Documentary Directing</a></li>
              <li><a href="#portfolio" className="hover:text-indigo-300 transition-colors">Brand Identity & 3D</a></li>
              <li><a href="#documents" className="hover:text-indigo-300 transition-colors">DaVinci Color LUTs</a></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Studio Journal Dispatch
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get notified when new 4K showreels, free color presets, and behind-the-scenes breakdown guides drop.
            </p>

            {isSubscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You're subscribed to the private creative dispatch!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  placeholder="your.email@studio.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors shrink-0 flex items-center gap-1.5 shadow-md shadow-indigo-600/25"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Strip: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Khulobaivan. All rights reserved.</span>
            <span>•</span>
            <span>Crafted for visual storytelling</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#about" className="hover:text-slate-400 transition-colors">Licensing Terms</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
