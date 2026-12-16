import React, { useState } from 'react';
import { Project, Template } from '../types';
import { TEMPLATES } from '../data/mockData';
import { Sparkles, Plus, Play, Clock, Film, Trash2, ArrowRight, Wand2, Layers, CheckCircle } from 'lucide-react';

interface DashboardProps {
  projects: Project[];
  onOpenProject: (proj: Project) => void;
  onCreateNew: (prompt: string, aspectRatio: '16:9' | '9:16' | '1:1', language: string, template?: Template, serverScenes?: any[]) => void;
  onDeleteProject: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  projects,
  onOpenProject,
  onCreateNew,
  onDeleteProject,
  setActiveTab
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [promptInput, setPromptInput] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>('16:9');
  const [language, setLanguage] = useState<string>('English');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    setIsGenerating(true);

    try {
      // Call backend AI script generation
      const res = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptInput, aspectRatio, language, template: selectedTemplate?.title })
      });
      const data = await res.json();
      
      // Create project with generated scenes from server if available
      onCreateNew(promptInput, aspectRatio, language, selectedTemplate || undefined, data.scenes);
    } catch (err) {
      console.error(err);
      onCreateNew(promptInput, aspectRatio, language, selectedTemplate || undefined);
    } finally {
      setIsGenerating(false);
      setIsModalOpen(false);
      setPromptInput('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 text-slate-100">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-900/60 via-indigo-900/40 to-slate-900 border border-violet-500/30 p-8 sm:p-12 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Create Studio-Quality AI Videos in Seconds
          </h1>
          <p className="text-slate-300 text-base sm:text-lg">
            Turn any script, blog post, or simple idea into fully produced videos with ultra-realistic AI voiceovers, stock media, and automated captions.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-6 py-3.5 rounded-2xl shadow-xl shadow-violet-600/30 transition-all hover:scale-105"
            >
              <Wand2 className="w-5 h-5" />
              <span>Generate Video with AI</span>
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold px-6 py-3.5 rounded-2xl border border-slate-700 transition-all"
            >
              <Layers className="w-5 h-5 text-violet-400" />
              <span>Explore Templates</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Projects Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Your Projects</h2>
            <p className="text-sm text-slate-400">Pick up where you left off or start something new.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800/80 space-y-4">
            <div className="w-16 h-16 bg-violet-600/20 text-violet-400 rounded-2xl flex items-center justify-center mx-auto">
              <Film className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-white">No projects yet</h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">Create your first AI-generated video in seconds by entering a topic or choosing a template.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center space-x-2 bg-violet-600 hover:bg-violet-500 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-all shadow-lg shadow-violet-600/20"
            >
              <Plus className="w-4 h-4" />
              <span>Create First Video</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="group bg-slate-900/80 hover:bg-slate-900 rounded-2xl border border-slate-800 hover:border-violet-500/50 overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <img
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                    <div className="absolute top-3 right-3 flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-medium text-slate-200 border border-slate-700/50">
                      <span>{proj.aspectRatio}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center space-x-2 text-xs font-medium text-slate-300">
                      <span className="flex items-center space-x-1 bg-violet-600/80 text-white px-2 py-0.5 rounded-md">
                        <Layers className="w-3 h-3" />
                        <span>{proj.scenes.length} Scenes</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-lg text-white group-hover:text-violet-400 transition-colors line-clamp-1">
                      {proj.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Updated {proj.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4">
                  <button
                    onClick={() => onOpenProject(proj)}
                    className="flex items-center space-x-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    <Play className="w-4 h-4 fill-violet-400" />
                    <span>Open Studio</span>
                  </button>
                  <button
                    onClick={() => onDeleteProject(proj.id)}
                    className="p-2 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Templates Section */}
      <div className="space-y-6 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Popular Video Templates</h2>
            <p className="text-sm text-slate-400">Jumpstart your creation with industry-tested video formats.</p>
          </div>
          <button
            onClick={() => setActiveTab('templates')}
            className="flex items-center space-x-1 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              onClick={() => {
                setSelectedTemplate(tpl);
                setPromptInput(tpl.defaultPrompt);
                setAspectRatio(tpl.aspectRatio);
                setIsModalOpen(true);
              }}
              className="group bg-slate-900/60 hover:bg-slate-900 rounded-2xl border border-slate-800 hover:border-violet-500/50 p-4 cursor-pointer transition-all space-y-4 shadow-md"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
                <img
                  src={tpl.thumbnailUrl}
                  alt={tpl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-violet-950/20 group-hover:bg-transparent transition-colors"></div>
                <span className="absolute top-2 right-2 px-2 py-0.5 bg-slate-950/80 text-violet-300 text-[10px] font-semibold rounded border border-slate-700">
                  {tpl.aspectRatio}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400">{tpl.category}</span>
                <h3 className="font-bold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                  {tpl.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">{tpl.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Video Wizard Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center">
                  <Wand2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Create AI Video</h3>
                  <p className="text-xs text-slate-400">Describe your topic and let Gemini generate the script & scenes.</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Video Topic or Prompt</label>
                <textarea
                  rows={3}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="e.g. 5 incredible facts about space exploration and black holes..."
                  required
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-sm text-slate-100 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Aspect Ratio / Format</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: '16:9', label: 'YouTube (16:9)' },
                    { id: '9:16', label: 'TikTok / Shorts (9:16)' },
                    { id: '1:1', label: 'Square (1:1)' }
                  ].map((format) => (
                    <button
                      type="button"
                      key={format.id}
                      onClick={() => setAspectRatio(format.id as any)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                        aspectRatio === format.id
                          ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-600/30'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {format.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Narration Language</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'English', label: 'English (US/UK)' },
                    { id: 'Hindi', label: 'Hindi (हिंदी)' }
                  ].map((lang) => (
                    <button
                      type="button"
                      key={lang.id}
                      onClick={() => setLanguage(lang.id)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                        language === lang.id
                          ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-600/30'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {selectedTemplate && (
                <div className="p-3 bg-violet-950/30 border border-violet-500/30 rounded-xl flex items-center justify-between text-xs text-violet-300">
                  <span>Using Template: <strong>{selectedTemplate.title}</strong></span>
                  <button type="button" onClick={() => setSelectedTemplate(null)} className="text-slate-400 hover:text-white">Change</button>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating || !promptInput.trim()}
                  className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium px-6 py-2.5 rounded-xl text-sm shadow-lg shadow-violet-600/30 transition-all disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating Script...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Script & Scenes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
