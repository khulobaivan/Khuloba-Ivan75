import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Sparkles, 
  FolderArchive, 
  FileCode, 
  BookOpen, 
  Layers, 
  Plus, 
  Check, 
  Eye,
  FileSpreadsheet
} from 'lucide-react';
import { DocumentResource } from '../types';

interface DocumentsHubProps {
  documents: DocumentResource[];
  onSelectDoc: (doc: DocumentResource) => void;
  onDownloadDoc: (doc: DocumentResource) => void;
  onOpenUpload: () => void;
}

export const DocumentsHub: React.FC<DocumentsHubProps> = ({
  documents,
  onSelectDoc,
  onDownloadDoc,
  onOpenUpload,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const categories = ['All', 'Educational', 'Presets & LUTs', 'Templates', 'Business'];

  const filteredDocs = activeCategory === 'All'
    ? documents
    : documents.filter((d) => d.category === activeCategory);

  const handleDownloadClick = (doc: DocumentResource, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingId(doc.id);
    onDownloadDoc(doc);
    setTimeout(() => {
      setDownloadingId(null);
    }, 1500);
  };

  const getDocIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return (
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center font-black text-xs tracking-wider">
            PDF
          </div>
        );
      case 'DOC':
        return (
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center font-black text-xs tracking-wider">
            DOCX
          </div>
        );
      case 'PRESET':
        return (
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-black text-xs tracking-wider">
            .CUBE
          </div>
        );
      case 'GUIDE':
      default:
        return (
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-black text-xs tracking-wider">
            GUIDE
          </div>
        );
    }
  };

  return (
    <section id="documents" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Free Downloads & Creative Assets</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Documents & Resource Vault
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="documents-upload-btn"
              onClick={onOpenUpload}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Share a Resource / PDF</span>
            </button>
          </div>
        </div>

        {/* Subtitle & Categories Filter */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800/80">
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
            Download verified commercial production handbooks, licensing agreements, 
            storyboard templates, and calibrated DaVinci/Lightroom LUT presets.
          </p>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Document Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc) => {
            const isDownloading = downloadingId === doc.id;

            return (
              <div
                key={doc.id}
                id={`document-card-${doc.id}`}
                onClick={() => onSelectDoc(doc)}
                className="group relative rounded-2xl p-6 bg-slate-900/80 border border-slate-800/90 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg shadow-black/20 hover:shadow-emerald-950/20"
              >
                <div>
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    {getDocIcon(doc.type)}
                    <span className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 text-[10px] font-bold border border-slate-800">
                      {doc.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors mb-2 line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {doc.description}
                  </p>

                  {/* Highlights preview */}
                  {doc.previewDetails && (
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-850 space-y-1 mb-4">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Contents:
                      </span>
                      {doc.previewDetails.slice(0, 2).map((item, idx) => (
                        <p key={idx} className="text-[11px] text-slate-300 truncate">
                          • {item}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer: Metadata & Download Button */}
                <div className="pt-4 border-t border-slate-850 flex items-center justify-between">
                  <div className="flex flex-col text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-300">{doc.fileSize}</span>
                    <span>{doc.downloadCount.toLocaleString()} downloads</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDoc(doc);
                      }}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs transition-colors"
                      title="Preview details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      id={`download-btn-${doc.id}`}
                      onClick={(e) => handleDownloadClick(doc, e)}
                      disabled={isDownloading}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                        isDownloading
                          ? 'bg-emerald-500 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/25'
                      }`}
                    >
                      {isDownloading ? (
                        <>
                          <Check className="w-3.5 h-3.5 animate-bounce" />
                          <span>Saved!</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
