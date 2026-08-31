import React from 'react';
import { 
  X, 
  Download, 
  FileText, 
  CheckCircle2, 
  Calendar, 
  Sparkles, 
  Layers,
  BookOpen
} from 'lucide-react';
import { DocumentResource } from '../types';

interface DocumentViewerModalProps {
  document: DocumentResource | null;
  onClose: () => void;
  onDownload: (doc: DocumentResource) => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  document: doc,
  onClose,
  onDownload,
}) => {
  if (!doc) return null;

  return (
    <div
      id="document-viewer-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 mb-6 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">
              {doc.category} Resource
            </span>
            <h2 className="text-xl font-bold text-white">{doc.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resource Meta Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 mb-6 text-xs">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Format</span>
            <span className="text-white font-semibold">{doc.fileFormat}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">File Size</span>
            <span className="text-white font-semibold">{doc.fileSize}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Length</span>
            <span className="text-white font-semibold">{doc.pages ? `${doc.pages} Pages` : 'Multi-Item'}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Downloads</span>
            <span className="text-emerald-400 font-semibold">{doc.downloadCount.toLocaleString()}+</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4 mb-6">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Document Summary & Purpose
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {doc.description}
          </p>
        </div>

        {/* Table of Contents / Outline */}
        {doc.previewDetails && doc.previewDetails.length > 0 && (
          <div className="space-y-3 mb-8">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Included Modules & Assets
            </h3>
            <div className="space-y-2">
              {doc.previewDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-850 text-xs text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Download Action Button */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            Open-source under Khulobaivan Creative Commons Attribution.
          </p>
          <button
            onClick={() => {
              onDownload(doc);
              onClose();
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download Package ({doc.fileSize})</span>
          </button>
        </div>

      </div>
    </div>
  );
};
