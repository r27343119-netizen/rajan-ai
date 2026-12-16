import React from 'react';
import { TEMPLATES } from '../data/mockData';
import { Template } from '../types';
import { LayoutTemplate, Sparkles, Play, ArrowRight, Layers } from 'lucide-react';

interface TemplatesProps {
  onSelectTemplate: (template: Template) => void;
}

export const Templates: React.FC<TemplatesProps> = ({ onSelectTemplate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30 mb-2">
          <LayoutTemplate className="w-3.5 h-3.5" />
          <span>Professional Video Templates</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Ready-to-Use Video Templates</h1>
        <p className="text-sm text-slate-400">Choose a proven layout designed for high engagement on YouTube, TikTok, and corporate channels.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="group bg-slate-900 border border-slate-800 hover:border-violet-500/60 rounded-3xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video bg-slate-950 overflow-hidden">
                <img
                  src={tpl.thumbnailUrl}
                  alt={tpl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-4 right-4 px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-xs font-semibold text-violet-300 border border-slate-700">
                  {tpl.aspectRatio}
                </div>
                <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                  <span className="px-2.5 py-1 bg-violet-600 text-white rounded-lg text-xs font-semibold shadow">
                    {tpl.scenesCount} Scenes
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-violet-400">{tpl.category}</span>
                <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {tpl.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{tpl.description}</p>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-400">
                  <strong>Default Prompt:</strong> "{tpl.defaultPrompt}"
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => onSelectTemplate(tpl)}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-2xl shadow-lg shadow-violet-600/30 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Use This Template</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
