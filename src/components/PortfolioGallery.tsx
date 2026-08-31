import React, { useState, useMemo } from 'react';
import { 
  Camera, 
  Video, 
  Layers, 
  FileText, 
  Heart, 
  Eye, 
  Sparkles, 
  Maximize2, 
  Play, 
  Download, 
  Plus, 
  SlidersHorizontal,
  FolderOpen
} from 'lucide-react';
import { PortfolioItem, MediaType } from '../types';

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  searchQuery: string;
  onSelectItem: (item: PortfolioItem) => void;
  onToggleLike: (id: string) => void;
  likedItemIds: Set<string>;
  onOpenUpload: () => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  items,
  searchQuery,
  onSelectItem,
  onToggleLike,
  likedItemIds,
  onOpenUpload,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'likes' | 'views'>('newest');

  const filterTabs = [
    { id: 'all', label: 'All Works', count: items.length },
    { id: 'photo', label: 'Photography', count: items.filter((i) => i.category === 'photo').length },
    { id: 'video', label: 'Videos & Reels', count: items.filter((i) => i.category === 'video').length },
    { id: 'design', label: 'Brand & Design', count: items.filter((i) => i.category === 'design').length },
    { id: 'project', label: 'Projects', count: items.filter((i) => i.category === 'project').length },
    { id: 'document', label: 'Documents & LUTs', count: items.filter((i) => i.category === 'document').length },
  ];

  const filteredItems = useMemo(() => {
    let result = items;

    // Filter by Category
    if (activeFilter !== 'all') {
      result = result.filter((item) => item.category === activeFilter);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          item.location?.toLowerCase().includes(q) ||
          item.client?.toLowerCase().includes(q)
      );
    }

    // Sort
    return [...result].sort((a, b) => {
      if (sortBy === 'likes') {
        const aLikes = a.likes + (likedItemIds.has(a.id) ? 1 : 0);
        const bLikes = b.likes + (likedItemIds.has(b.id) ? 1 : 0);
        return bLikes - aLikes;
      }
      if (sortBy === 'views') {
        return b.views - a.views;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [items, activeFilter, searchQuery, sortBy, likedItemIds]);

  const getCategoryBadge = (category: MediaType) => {
    switch (category) {
      case 'photo':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
            <Camera className="w-3 h-3" />
            <span>PHOTO</span>
          </span>
        );
      case 'video':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-purple-300 border border-purple-500/30 text-[10px] font-bold">
            <Video className="w-3 h-3" />
            <span>CINEMA</span>
          </span>
        );
      case 'design':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-indigo-300 border border-indigo-500/30 text-[10px] font-bold">
            <Layers className="w-3 h-3" />
            <span>DESIGN</span>
          </span>
        );
      case 'project':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 text-[10px] font-bold">
            <Sparkles className="w-3 h-3" />
            <span>CASE STUDY</span>
          </span>
        );
      case 'document':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
            <FileText className="w-3 h-3" />
            <span>DOC / RESOURCE</span>
          </span>
        );
    }
  };

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>Selected Works & Archives</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Portfolio
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="portfolio-post-work-btn"
              onClick={onOpenUpload}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Work</span>
            </button>
          </div>
        </div>

        {/* Filter Toolbar & Sort Options */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
          
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                id={`filter-tab-${tab.id}`}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  activeFilter === tab.id
                    ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                    activeFilter === tab.id
                      ? 'bg-indigo-700/80 text-indigo-100'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Sort Controller */}
          <div className="flex items-center gap-2 self-end lg:self-auto">
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sort:</span>
            </span>
            <select
              id="portfolio-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500"
            >
              <option value="newest">Latest First</option>
              <option value="likes">Most Appreciated</option>
              <option value="views">Most Viewed</option>
            </select>
          </div>

        </div>

        {/* Portfolio Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-slate-900/40 border border-dashed border-slate-800">
            <FolderOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No works found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
              {searchQuery ? `No results matching "${searchQuery}".` : 'No items match the selected category filter.'}
            </p>
            <button
              onClick={() => {
                setActiveFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-indigo-300"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isLiked = likedItemIds.has(item.id);
              const totalLikes = item.likes + (isLiked ? 1 : 0);

              return (
                <div
                  key={item.id}
                  id={`portfolio-card-${item.id}`}
                  className="group relative rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/20 hover:shadow-indigo-950/30"
                >
                  {/* Thumbnail & Image Container */}
                  <div
                    onClick={() => onSelectItem(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 cursor-pointer"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      {getCategoryBadge(item.category)}
                      {item.year && (
                        <span className="px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-[10px] font-semibold text-slate-300 border border-white/10">
                          {item.year}
                        </span>
                      )}
                    </div>

                    {/* Media Type Overlay Icons */}
                    {item.category === 'video' && (
                      <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-indigo-500 transition-all">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    )}

                    {item.category === 'document' && (
                      <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                        <Download className="w-5 h-5" />
                      </div>
                    )}

                    {/* Quick Lightbox Open Icon */}
                    <div className="absolute bottom-3 right-3 p-1.5 rounded-lg bg-slate-950/80 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>

                    {/* Location or Client Stamp */}
                    {(item.location || item.client) && (
                      <div className="absolute bottom-3 left-3 text-[11px] font-medium text-slate-300 drop-shadow-md">
                        {item.location || item.client}
                      </div>
                    )}
                  </div>

                  {/* Card Content & Details */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      {item.subCategory && (
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">
                          {item.subCategory}
                        </span>
                      )}
                      <h3
                        onClick={() => onSelectItem(item)}
                        className="text-base font-bold text-white hover:text-indigo-300 cursor-pointer transition-colors line-clamp-1 mb-2"
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Tag Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-slate-800/80 text-[10px] text-slate-300 font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Actions: Likes & Views */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                      <div className="flex items-center gap-3">
                        <button
                          id={`like-btn-${item.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(item.id);
                          }}
                          className={`flex items-center gap-1.5 transition-colors ${
                            isLiked ? 'text-rose-400 font-bold' : 'hover:text-rose-300'
                          }`}
                          aria-label="Like this work"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              isLiked ? 'fill-rose-400 text-rose-400' : ''
                            }`}
                          />
                          <span>{totalLikes}</span>
                        </button>

                        <div className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          <span>{item.views.toLocaleString()}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectItem(item)}
                        className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        View Details →
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
