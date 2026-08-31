import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Camera, 
  Video, 
  Layers, 
  FileText, 
  Sparkles, 
  Image as ImageIcon,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import { PortfolioItem, MediaType } from '../types';

interface PostWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWork: (item: PortfolioItem) => void;
}

export const PostWorkModal: React.FC<PostWorkModalProps> = ({
  isOpen,
  onClose,
  onAddWork,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MediaType>('photo');
  const [subCategory, setSubCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [tagsInput, setTagsInput] = useState('Creative, 2026, Visual');
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileTypeString, setFileTypeString] = useState<string>('image/jpeg');
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    setFileTypeString(file.type);
    
    // Auto adjust category based on mime/extension
    if (file.type.startsWith('video/')) {
      setCategory('video');
    } else if (
      file.type === 'application/pdf' || 
      file.name.endsWith('.pdf') || 
      file.name.endsWith('.docx') || 
      file.name.endsWith('.doc')
    ) {
      setCategory('document');
    } else if (file.type.startsWith('image/')) {
      if (category !== 'design' && category !== 'project') {
        setCategory('photo');
      }
    }

    const objectUrl = URL.createObjectURL(file);
    setFileUrl(objectUrl);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }

    // Default sample image if none provided
    let thumb = fileUrl;
    if (!thumb) {
      if (category === 'photo') {
        thumb = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85';
      } else if (category === 'video') {
        thumb = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85';
      } else if (category === 'design') {
        thumb = 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85';
      } else if (category === 'document') {
        thumb = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85';
      } else {
        thumb = 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85';
      }
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const newItem: PortfolioItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category,
      subCategory: subCategory.trim() || undefined,
      thumbnail: thumb,
      imageFull: thumb,
      description: description.trim() || 'Created with Khulobaivan Studio.',
      location: location.trim() || undefined,
      tags: parsedTags.length > 0 ? parsedTags : ['Original', 'Khulobaivan'],
      likes: 1,
      views: 12,
      createdAt: new Date().toISOString().split('T')[0],
      fileType: fileName ? fileName.split('.').pop()?.toUpperCase() : undefined,
    };

    onAddWork(newItem);
    onClose();
  };

  return (
    <div
      id="post-work-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="post-work-modal-content"
        className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
              Creator Studio
            </span>
            <h2 className="text-xl font-bold text-white">Publish New Work</h2>
          </div>
          <button
            id="close-upload-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* File Drag and Drop Zone */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Select or Drop Media File
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                isDragOver
                  ? 'border-indigo-500 bg-indigo-600/10'
                  : 'border-slate-700 hover:border-indigo-500/50 bg-slate-950/60'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*,video/*,.pdf,.doc,.docx,.cube,.xmp"
                onChange={handleFileChange}
              />

              {fileUrl ? (
                <div className="flex items-center justify-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-white truncate max-w-xs">{fileName || 'File Attached'}</p>
                    <p className="text-[10px] text-indigo-300">Click to change file</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-slate-200">
                    Click to browse or drop images, video clips, PDFs, or docs
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Supports JPG, PNG, MP4, PDF, DOCX, CUBE presets
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Work Title *
            </label>
            <input
              id="upload-title-input"
              type="text"
              required
              placeholder="e.g. Dawn Over the Fjords"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(['photo', 'video', 'design', 'project', 'document'] as MediaType[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-1 rounded-xl text-[11px] font-bold uppercase transition-all ${
                    category === cat
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* SubCategory & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Sub-Category / Theme
              </label>
              <input
                type="text"
                placeholder="e.g. Landscape, Street, 4K Reel"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Location / Client
              </label>
              <input
                type="text"
                placeholder="e.g. Norway, Tokyo, Studio 04"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Description & Notes
            </label>
            <textarea
              rows={3}
              placeholder="Tell the story behind this shot, gear used, or purpose..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
            ></textarea>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Tags (comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Moody, 4K, Alps, Cinema"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Publish CTA */}
          <div className="pt-3">
            <button
              id="submit-publish-work-btn"
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish to Khulobaivan Gallery</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
