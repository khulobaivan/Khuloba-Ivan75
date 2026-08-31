import React from 'react';
import { 
  X, 
  Clock, 
  Calendar, 
  Heart, 
  Share2, 
  ArrowLeft,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { BlogPost } from '../types';

interface ArticleModalProps {
  blog: BlogPost | null;
  onClose: () => void;
  onToggleLike: (id: string) => void;
  isLiked: boolean;
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  blog,
  onClose,
  onToggleLike,
  isLiked,
  onNotify,
}) => {
  if (!blog) return null;

  const totalLikes = blog.likes + (isLiked ? 1 : 0);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    onNotify('Article link copied to clipboard!', 'success');
  };

  return (
    <div
      id="article-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 px-6 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Share article"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-rose-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
          
          {/* Category & Date */}
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-md bg-indigo-600/90 text-white text-[11px] font-bold">
              {blog.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>{blog.readTime}</span>
            </div>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">{blog.date}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {blog.title}
          </h1>

          {/* Author Badge */}
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-10 h-10 rounded-full object-cover border border-indigo-500/40"
            />
            <div>
              <p className="text-xs font-bold text-white">{blog.author.name}</p>
              <p className="text-[10px] text-indigo-300">{blog.author.role}</p>
            </div>
          </div>

          {/* Hero Cover Image */}
          <div className="rounded-2xl overflow-hidden aspect-[16/9] w-full bg-slate-950 border border-slate-800">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Excerpt Callout */}
          <div className="p-5 rounded-2xl bg-indigo-950/30 border-l-4 border-indigo-500 text-indigo-200 text-sm italic leading-relaxed">
            "{blog.excerpt}"
          </div>

          {/* Formatted Article Body */}
          <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
            {blog.content.split('\n\n').map((para, idx) => {
              if (para.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-lg font-bold text-white mt-6 mb-2">
                    {para.replace('### ', '')}
                  </h3>
                );
              }
              if (para.startsWith('- ')) {
                const lines = para.split('\n');
                return (
                  <ul key={idx} className="list-disc list-inside space-y-1.5 text-slate-300 pl-2">
                    {lines.map((l, i) => (
                      <li key={i}>{l.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx}>{para}</p>;
            })}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-2">
            {blog.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-medium text-indigo-300"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Like Interaction Strip */}
          <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => onToggleLike(blog.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isLiked
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-lg shadow-rose-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span>{totalLikes} Appreciations</span>
            </button>

            <span className="text-xs text-slate-400">
              Published in {blog.category}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
