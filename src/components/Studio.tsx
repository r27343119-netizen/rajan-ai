import React, { useState, useEffect, useRef } from 'react';
import { Project, Scene, StockMedia } from '../types';
import { AI_VOICES, STOCK_MEDIA, BACKGROUND_MUSIC } from '../data/mockData';
import { 
  Play, Pause, Plus, Trash2, Copy, Volume2, Mic, Film, Image as ImageIcon, 
  Music, Sliders, Sparkles, Download, Share2, ChevronRight, Settings, RefreshCw, Layers 
} from 'lucide-react';

interface StudioProps {
  project: Project;
  onUpdateProject: (proj: Project) => void;
  onExport: () => void;
}

export const Studio: React.FC<StudioProps> = ({ project, onUpdateProject, onExport }) => {
  const [activeSceneId, setActiveSceneId] = useState<string>(project.scenes[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [activeMediaSceneId, setActiveMediaSceneId] = useState<string | null>(null);
  const [mediaSearchQuery, setMediaSearchQuery] = useState('');
  const [isGeneratingAiMedia, setIsGeneratingAiMedia] = useState(false);
  const [speechUtterance, setSpeechUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  const activeScene = project.scenes.find((s) => s.id === activeSceneId) || project.scenes[0];
  const totalDuration = project.scenes.reduce((acc, s) => acc + (s.duration || 5), 0);

  // Handle Playback Simulation & Voiceover Preview
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            window.speechSynthesis?.cancel();
            return 0;
          }
          return prev + 0.5;
        });
      }, 500);
    } else {
      window.speechSynthesis?.cancel();
    }
    return () => {
      clearInterval(timer);
      window.speechSynthesis?.cancel();
    };
  }, [isPlaying, totalDuration]);

  const handlePlayVoiceover = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported on your browser.');
      return;
    }
    window.speechSynthesis.cancel();

    const playUtterance = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const isHindi = project.voiceId.includes('hi-IN') || /[\u0900-\u097F]/.test(text);
      const selectedVoiceObj = voices.find(v => isHindi ? (v.lang.includes('hi') || v.name.toLowerCase().includes('hindi')) : v.lang.startsWith('en'));
      if (selectedVoiceObj) utterance.voice = selectedVoiceObj;
      utterance.lang = isHindi ? 'hi-IN' : 'en-US';
      utterance.rate = 0.95; // Natural human reader pace
      utterance.pitch = 1.0;
      utterance.volume = 1.0; // Full volume
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        playUtterance();
      };
    } else {
      playUtterance();
    }
  };

  const handleUpdateScene = (sceneId: string, updates: Partial<Scene>) => {
    const updatedScenes = project.scenes.map((s) => (s.id === sceneId ? { ...s, ...updates } : s));
    onUpdateProject({ ...project, scenes: updatedScenes, updatedAt: 'Just now' });
  };

  const handleAddScene = () => {
    const newScene: Scene = {
      id: `scene-${Date.now()}`,
      title: `Scene ${project.scenes.length + 1}`,
      narration: 'Enter your new scene narration script here.',
      visualQuery: 'Cinematic modern technology',
      visualType: 'video',
      mediaUrl: STOCK_MEDIA[0].url,
      duration: 5,
      transition: 'fade',
      captionStyle: 'karaoke'
    };
    onUpdateProject({ ...project, scenes: [...project.scenes, newScene], updatedAt: 'Just now' });
    setActiveSceneId(newScene.id);
  };

  const handleDeleteScene = (sceneId: string) => {
    if (project.scenes.length <= 1) return;
    const updated = project.scenes.filter((s) => s.id !== sceneId);
    onUpdateProject({ ...project, scenes: updated, updatedAt: 'Just now' });
    if (activeSceneId === sceneId) {
      setActiveSceneId(updated[0].id);
    }
  };

  const handleDuplicateScene = (scene: Scene) => {
    const duplicated: Scene = {
      ...scene,
      id: `scene-${Date.now()}`,
      title: `${scene.title} (Copy)`
    };
    const index = project.scenes.findIndex((s) => s.id === scene.id);
    const updated = [...project.scenes];
    updated.splice(index + 1, 0, duplicated);
    onUpdateProject({ ...project, scenes: updated, updatedAt: 'Just now' });
    setActiveSceneId(duplicated.id);
  };

  const handleSelectMedia = (media: StockMedia) => {
    if (!activeMediaSceneId) return;
    handleUpdateScene(activeMediaSceneId, {
      mediaUrl: media.url,
      visualType: media.type,
      visualQuery: media.title
    });
    setIsMediaModalOpen(false);
    setActiveMediaSceneId(null);
  };

  const handleGenerateAiMedia = async () => {
    if (!activeMediaSceneId) return;
    setIsGeneratingAiMedia(true);
    setTimeout(() => {
      // Simulate generated AI image/video
      const randomMedia = STOCK_MEDIA[Math.floor(Math.random() * STOCK_MEDIA.length)];
      handleUpdateScene(activeMediaSceneId, {
        mediaUrl: randomMedia.url,
        visualType: randomMedia.type,
        visualQuery: 'AI Generated Cinematic Visual'
      });
      setIsGeneratingAiMedia(false);
      setIsMediaModalOpen(false);
      setActiveMediaSceneId(null);
    }, 1200);
  };

  const currentVoice = AI_VOICES.find((v) => v.id === project.voiceId) || AI_VOICES[0];
  const currentMusic = BACKGROUND_MUSIC.find((m) => m.id === project.backgroundMusicId) || BACKGROUND_MUSIC[1];

  // Determine which scene is active based on currentTime
  let accumulated = 0;
  let currentPlayingScene = project.scenes[0];
  for (const s of project.scenes) {
    accumulated += s.duration || 5;
    if (currentTime <= accumulated) {
      currentPlayingScene = s;
      break;
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 text-slate-100">
      {/* Studio Top Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <input
            type="text"
            value={project.title}
            onChange={(e) => onUpdateProject({ ...project, title: e.target.value, updatedAt: 'Just now' })}
            className="bg-slate-950 border border-slate-800 px-3.5 py-2 rounded-xl text-sm font-bold text-white focus:outline-none focus:border-violet-500 w-full sm:w-80"
          />
          <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 bg-violet-600/20 text-violet-300 text-xs font-semibold rounded-lg border border-violet-500/30">
            <span>{project.aspectRatio}</span>
          </div>
        </div>

        {/* Global Settings & Export */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-end flex-wrap gap-2">
          {/* Voice Selector Dropdown */}
          <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Mic className="w-4 h-4 text-violet-400" />
            <select
              value={project.voiceId}
              onChange={(e) => onUpdateProject({ ...project, voiceId: e.target.value, updatedAt: 'Just now' })}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
            >
              {AI_VOICES.map((v) => (
                <option key={v.id} value={v.id} className="bg-slate-900 text-white">
                  {v.name} ({v.accent})
                </option>
              ))}
            </select>
          </div>

          {/* Music Selector */}
          <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Music className="w-4 h-4 text-violet-400" />
            <select
              value={project.backgroundMusicId}
              onChange={(e) => onUpdateProject({ ...project, backgroundMusicId: e.target.value, updatedAt: 'Just now' })}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
            >
              {BACKGROUND_MUSIC.map((m) => (
                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onExport}
            className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-4 py-2 rounded-xl text-xs shadow-lg shadow-violet-600/30 transition-all hover:scale-105"
          >
            <Download className="w-4 h-4" />
            <span>Export Video</span>
          </button>
        </div>
      </div>

      {/* Main Studio Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Scenes & Script Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-violet-400" />
              <h2 className="text-lg font-bold text-white">Scenes ({project.scenes.length})</h2>
            </div>
            <button
              onClick={handleAddScene}
              className="flex items-center space-x-1.5 text-xs font-semibold bg-violet-600/20 text-violet-300 hover:bg-violet-600/30 border border-violet-500/30 px-3 py-1.5 rounded-xl transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Scene</span>
            </button>
          </div>

          <div className="space-y-4 max-h-[650px] overflow-y-auto pr-2">
            {project.scenes.map((scene, index) => {
              const isActive = scene.id === activeSceneId;
              return (
                <div
                  key={scene.id}
                  onClick={() => setActiveSceneId(scene.id)}
                  className={`bg-slate-900 border rounded-2xl p-5 space-y-4 transition-all cursor-pointer ${
                    isActive ? 'border-violet-500 shadow-lg shadow-violet-500/10 bg-slate-900/95' : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-lg bg-violet-600/20 text-violet-400 font-bold text-xs flex items-center justify-center border border-violet-500/30">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={scene.title}
                        onChange={(e) => handleUpdateScene(scene.id, { title: e.target.value })}
                        className="bg-transparent font-bold text-white text-sm focus:outline-none border-b border-transparent focus:border-violet-500"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-slate-400">{scene.duration}s</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); handlePlayVoiceover(scene.narration); }}
                        className="p-1.5 text-slate-400 hover:text-violet-400 rounded-lg hover:bg-slate-800 transition-colors"
                        title="Preview Voiceover"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDuplicateScene(scene); }}
                        className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                        title="Duplicate Scene"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      {project.scenes.length > 1 && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteScene(scene.id); }}
                          className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                          title="Delete Scene"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Narration Script Textarea */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Narration Script</label>
                    <textarea
                      rows={3}
                      value={scene.narration}
                      onChange={(e) => handleUpdateScene(scene.id, { narration: e.target.value })}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-slate-200 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Visual Media Selector & Duration */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                    <div className="flex items-center space-x-3">
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMediaSceneId(scene.id);
                          setIsMediaModalOpen(true);
                        }}
                        className="relative w-20 h-12 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 group cursor-pointer"
                      >
                        <img src={scene.mediaUrl} alt="Visual" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-[10px] font-bold text-white">Change</span>
                        </div>
                      </div>
                      <div className="text-xs space-y-0.5">
                        <span className="font-medium text-slate-300 block line-clamp-1">{scene.visualQuery}</span>
                        <span className="text-[10px] text-violet-400 uppercase font-semibold">{scene.visualType} visual</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-xs">
                      <div className="flex items-center space-x-1">
                        <span className="text-slate-400">Duration:</span>
                        <select
                          value={scene.duration}
                          onChange={(e) => handleUpdateScene(scene.id, { duration: Number(e.target.value) })}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-2 py-1 text-xs focus:outline-none"
                        >
                          <option value={3}>3s</option>
                          <option value={5}>5s</option>
                          <option value={8}>8s</option>
                          <option value={10}>10s</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Live Video Player Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl sticky top-24">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Film className="w-5 h-5 text-violet-400" />
                <h3 className="font-bold text-white">Live Video Preview</h3>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-violet-600/20 text-violet-300 border border-violet-500/30">
                {project.aspectRatio}
              </span>
            </div>

            {/* Video Player Canvas Simulation */}
            <div className={`relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner flex items-center justify-center ${
              project.aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[420px]' : project.aspectRatio === '1:1' ? 'aspect-square max-h-[380px]' : 'aspect-video'
            }`}>
              <div className="absolute inset-0 bg-slate-900">
                {currentPlayingScene.thumbnailUrl && (
                  <img
                    src={currentPlayingScene.thumbnailUrl}
                    alt="Background Poster"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <video
                  key={currentPlayingScene.mediaUrl}
                  src={currentPlayingScene.mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-95 transition-all duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20"></div>

              {/* Animated Caption / Subtitle Overlay */}
              <div className="absolute bottom-6 left-4 right-4 text-center px-4">
                <span className="inline-block bg-slate-950/85 backdrop-blur-md text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl border border-white/10 shadow-lg tracking-wide animate-fade-in line-clamp-2">
                  {currentPlayingScene.narration}
                </span>
              </div>

              {/* Play State Badge */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-slate-300 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Scene {project.scenes.findIndex(s => s.id === currentPlayingScene.id) + 1} of {project.scenes.length}</span>
              </div>
            </div>

            {/* Player Controls & Timeline Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{currentTime.toFixed(1)}s</span>
                <span>{totalDuration}s total</span>
              </div>
              <input
                type="range"
                min={0}
                max={totalDuration}
                step={0.5}
                value={currentTime}
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                className="w-full accent-violet-500 cursor-pointer"
              />

              <div className="flex items-center justify-center space-x-4 pt-2">
                <button
                  onClick={() => setCurrentTime(0)}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  title="Restart"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(!isPlaying);
                    if (!isPlaying) {
                      handlePlayVoiceover(currentPlayingScene.narration);
                    } else {
                      window.speechSynthesis?.cancel();
                    }
                  }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-violet-600/30 transition-all hover:scale-105"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                </button>
                <button
                  onClick={onExport}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  title="Export Video"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Media Library Modal */}
      {isMediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Select Stock Media</h3>
                  <p className="text-xs text-slate-400">Choose from curated cinematic stock clips or generate with AI.</p>
                </div>
              </div>
              <button
                onClick={() => setIsMediaModalOpen(false)}
                className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <input
                type="text"
                placeholder="Search stock videos & images..."
                value={mediaSearchQuery}
                onChange={(e) => setMediaSearchQuery(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
              />
              <button
                onClick={handleGenerateAiMedia}
                disabled={isGeneratingAiMedia}
                className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium px-4 py-2.5 rounded-xl text-xs whitespace-nowrap shadow-lg shadow-violet-600/20 disabled:opacity-50"
              >
                {isGeneratingAiMedia ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Generate Visual</span>
                  </>
                )}
              </button>
            </div>

            {/* Grid of Media */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 overflow-y-auto pr-2 max-h-[400px]">
              {STOCK_MEDIA.filter(m => m.title.toLowerCase().includes(mediaSearchQuery.toLowerCase()) || m.category.toLowerCase().includes(mediaSearchQuery.toLowerCase())).map((media) => (
                <div
                  key={media.id}
                  onClick={() => handleSelectMedia(media)}
                  className="group relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-violet-500 cursor-pointer transition-all shadow"
                >
                  <img src={media.thumbnailUrl} alt={media.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-white">
                    <span className="font-semibold line-clamp-1">{media.title}</span>
                    <span className="uppercase px-1.5 py-0.5 bg-violet-600/80 rounded text-[9px]">{media.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
