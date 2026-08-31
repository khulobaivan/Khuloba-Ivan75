import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { VideosSection } from './components/VideosSection';
import { DocumentsHub } from './components/DocumentsHub';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PostWorkModal } from './components/PostWorkModal';
import { MediaLightboxModal } from './components/MediaLightboxModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { ArticleModal } from './components/ArticleModal';
import { ToastNotification } from './components/ToastNotification';

import { 
  INITIAL_PORTFOLIO, 
  INITIAL_VIDEOS, 
  INITIAL_BLOGS, 
  INITIAL_DOCUMENTS 
} from './data/initialData';
import { PortfolioItem, VideoItem, BlogPost, DocumentResource, ToastMessage } from './types';

export default function App() {
  // Persistent Portfolio items
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('khulobaivan_portfolio');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_PORTFOLIO;
  });

  // Persistent Likes
  const [likedItemIds, setLikedItemIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('khulobaivan_likes');
    if (saved) {
      try {
        return new Set(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    return new Set<string>();
  });

  const [likedBlogIds, setLikedBlogIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('khulobaivan_blog_likes');
    if (saved) {
      try {
        return new Set(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    return new Set<string>();
  });

  // Search & Modals
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedLightboxItem, setSelectedLightboxItem] = useState<PortfolioItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<DocumentResource | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('khulobaivan_portfolio', JSON.stringify(portfolioItems));
  }, [portfolioItems]);

  useEffect(() => {
    localStorage.setItem('khulobaivan_likes', JSON.stringify(Array.from(likedItemIds)));
  }, [likedItemIds]);

  useEffect(() => {
    localStorage.setItem('khulobaivan_blog_likes', JSON.stringify(Array.from(likedBlogIds)));
  }, [likedBlogIds]);

  const addToast = (message: string, type: 'success' | 'info' | 'like' = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle Like on Portfolio Item
  const handleToggleLike = (id: string) => {
    setLikedItemIds((prev) => {
      const next = new Set(prev);
      const isLiking = !next.has(id);
      if (isLiking) {
        next.add(id);
        addToast('Added to your appreciated collection!', 'like');
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  // Toggle Like on Blog Post
  const handleToggleBlogLike = (id: string) => {
    setLikedBlogIds((prev) => {
      const next = new Set(prev);
      const isLiking = !next.has(id);
      if (isLiking) {
        next.add(id);
        addToast('Appreciated journal guide!', 'like');
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  // Add new user-created work
  const handleAddWork = (newItem: PortfolioItem) => {
    setPortfolioItems((prev) => [newItem, ...prev]);
    addToast(`"${newItem.title}" published to live showcase!`, 'success');
  };

  // Download Document simulator
  const handleDownloadDoc = (doc: DocumentResource) => {
    // Create an authentic downloadable blob file
    let content = `KHULOBAIVAN CREATIVE STUDIO RESOURCE PACKAGE\n==============================================\n\nTitle: ${doc.title}\nFormat: ${doc.fileFormat}\nSize: ${doc.fileSize}\nCategory: ${doc.category}\n\nDescription:\n${doc.description}\n\nKey Modules & Outline:\n${doc.previewDetails ? doc.previewDetails.map((d) => ` - ${d}`).join('\n') : 'Standard Creative Kit Assets'}\n\n© ${new Date().getFullYear()} Khulobaivan Studio. Distributed under Creative Commons Attribution 4.0 International.\nVisit: https://khulobaivan.studio\n`;
    
    if (doc.type === 'PRESET') {
      content += `\n# LUT CUBE 3D MATRIX\nTITLE "${doc.title}"\nLUT_3D_SIZE 33\n0.000000 0.000000 0.000000\n0.031250 0.000000 0.000000\n0.062500 0.000000 0.000000\n... (3D Color Mesh Matrix calibrated for Sony S-Log3 and Rec.709)\n`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `${doc.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}-khulobaivan.${doc.type === 'PRESET' ? 'cube' : 'txt'}`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addToast(`Downloaded ${doc.title} (${doc.fileSize})`, 'success');
  };

  // Lightbox Next/Prev Navigation
  const handleLightboxPrev = () => {
    if (!selectedLightboxItem) return;
    const currentIndex = portfolioItems.findIndex((i) => i.id === selectedLightboxItem.id);
    if (currentIndex > 0) {
      setSelectedLightboxItem(portfolioItems[currentIndex - 1]);
    } else {
      setSelectedLightboxItem(portfolioItems[portfolioItems.length - 1]);
    }
  };

  const handleLightboxNext = () => {
    if (!selectedLightboxItem) return;
    const currentIndex = portfolioItems.findIndex((i) => i.id === selectedLightboxItem.id);
    if (currentIndex < portfolioItems.length - 1) {
      setSelectedLightboxItem(portfolioItems[currentIndex + 1]);
    } else {
      setSelectedLightboxItem(portfolioItems[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Fixed Navigation */}
      <Navbar
        onOpenUpload={() => setIsUploadOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onWatchReel={() => setSelectedVideo(INITIAL_VIDEOS[0])}
          onOpenUpload={() => setIsUploadOpen(true)}
        />

        <AboutSection />

        <PortfolioGallery
          items={portfolioItems}
          searchQuery={searchQuery}
          onSelectItem={setSelectedLightboxItem}
          onToggleLike={handleToggleLike}
          likedItemIds={likedItemIds}
          onOpenUpload={() => setIsUploadOpen(true)}
        />

        <VideosSection
          videos={INITIAL_VIDEOS}
          onSelectVideo={setSelectedVideo}
        />

        <DocumentsHub
          documents={INITIAL_DOCUMENTS}
          onSelectDoc={setSelectedDocument}
          onDownloadDoc={handleDownloadDoc}
          onOpenUpload={() => setIsUploadOpen(true)}
        />

        <BlogSection
          blogs={INITIAL_BLOGS}
          onSelectBlog={setSelectedBlog}
          onToggleBlogLike={handleToggleBlogLike}
          likedBlogIds={likedBlogIds}
        />

        <ContactSection onNotify={addToast} />
      </main>

      {/* Footer */}
      <Footer onNotify={addToast} />

      {/* Interactive Modals */}
      <PostWorkModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddWork={handleAddWork}
      />

      <MediaLightboxModal
        item={selectedLightboxItem}
        onClose={() => setSelectedLightboxItem(null)}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
        onToggleLike={handleToggleLike}
        isLiked={selectedLightboxItem ? likedItemIds.has(selectedLightboxItem.id) : false}
        onNotify={addToast}
      />

      <VideoPlayerModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onSelectRelated={setSelectedVideo}
        allVideos={INITIAL_VIDEOS}
        onNotify={addToast}
      />

      <DocumentViewerModal
        document={selectedDocument}
        onClose={() => setSelectedDocument(null)}
        onDownload={handleDownloadDoc}
      />

      <ArticleModal
        blog={selectedBlog}
        onClose={() => setSelectedBlog(null)}
        onToggleLike={handleToggleBlogLike}
        isLiked={selectedBlog ? likedBlogIds.has(selectedBlog.id) : false}
        onNotify={addToast}
      />

      {/* Global Toast System */}
      <ToastNotification toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
