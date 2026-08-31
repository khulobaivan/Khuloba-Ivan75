import React from 'react';
import { BookOpen, Clock, Heart, ArrowRight, User } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  blogs: BlogPost[];
  onSelectBlog: (blog: BlogPost) => void;
  onToggleBlogLike: (id: string) => void;
  likedBlogIds: Set<string>;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  blogs,
  onSelectBlog,
  onToggleBlogLike,
  likedBlogIds,
}) => {
  return (
    <section id="blog" className="py-24 relative bg-slate-900/40 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Field Notes & Technical Guides</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Journal & Insights
            </h2>
          </div>

          <p className="text-slate-400 text-sm max-w-md leading-relaxed">
            In-depth field logs, camera gear evaluations, color science breakdowns, 
            and behind-the-scenes thoughts on visual storytelling.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((blog) => {
            const isLiked = likedBlogIds.has(blog.id);
            const totalLikes = blog.likes + (isLiked ? 1 : 0);

            return (
              <article
                key={blog.id}
                id={`blog-card-${blog.id}`}
                onClick={() => onSelectBlog(blog)}
                className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/90 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg shadow-black/20"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-bold">
                      {blog.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] text-slate-300 backdrop-blur-md px-2 py-0.5 rounded bg-slate-950/70">
                    <Clock className="w-3 h-3 text-indigo-400" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1">
                      {blog.date}
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {blog.excerpt}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-slate-850 flex items-center justify-between text-xs text-slate-400">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBlogLike(blog.id);
                      }}
                      className={`flex items-center gap-1.5 transition-colors ${
                        isLiked ? 'text-rose-400 font-bold' : 'hover:text-rose-300'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isLiked ? 'fill-rose-400 text-rose-400' : ''
                        }`}
                      />
                      <span>{totalLikes}</span>
                    </button>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
