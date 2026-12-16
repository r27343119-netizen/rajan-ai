import React, { useState, useEffect } from 'react';
import { Download, Sparkles, CheckCircle2, Film, FileText, Share2, ArrowRight } from 'lucide-react';

interface ExportModalProps {
  onClose: () => void;
  projectTitle: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ onClose, projectTitle }) => {
  const [progress, setProgress] = useState(15);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-8 space-y-6 shadow-2xl relative text-center">
        <div className="w-16 h-16 rounded-2xl bg-violet-600/20 text-violet-400 flex items-center justify-center mx-auto border border-violet-500/30">
          {isReady ? <CheckCircle2 className="w-8 h-8 text-emerald-400" /> : <Film className="w-8 h-8 animate-pulse" />}
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">
            {isReady ? 'Video Rendered Successfully!' : 'Rendering Your Video...'}
          </h3>
          <p className="text-xs text-slate-400">
            {isReady ? `"${projectTitle}" is ready for download and sharing.` : 'Stitching scenes, AI voiceovers, and background music together.'}
          </p>
        </div>

        {!isReady ? (
          <div className="space-y-2">
            <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-violet-600 to-indigo-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-xs font-semibold text-violet-400">{progress}% complete</span>
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            <button
              onClick={onClose}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3.5 rounded-2xl shadow-lg shadow-violet-600/30 transition-all hover:scale-105 text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download MP4 Video (1080p HD)</span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onClose}
                className="flex items-center justify-center space-x-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold py-2.5 rounded-xl text-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-violet-400" />
                <span>Download SRT</span>
              </button>
              <button
                onClick={onClose}
                className="flex items-center justify-center space-x-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold py-2.5 rounded-xl text-xs transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-violet-400" />
                <span>Copy Share Link</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
