import React, { useState } from 'react';
import { AI_VOICES } from '../data/mockData';
import { Mic, Volume2, Search, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

export const VoiceLibrary: React.FC = () => {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [accentFilter, setAccentFilter] = useState<string>('all');
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const handleTestVoice = (voiceId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setPlayingVoiceId(voiceId);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setPlayingVoiceId(null);
    utterance.onerror = () => setPlayingVoiceId(null);
    window.speechSynthesis.speak(utterance);
  };

  const filteredVoices = AI_VOICES.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.language.toLowerCase().includes(search.toLowerCase()) || v.style.toLowerCase().includes(search.toLowerCase());
    const matchesGender = genderFilter === 'all' || v.gender === genderFilter;
    const matchesAccent = accentFilter === 'all' || v.accent.toLowerCase() === accentFilter.toLowerCase();
    return matchesSearch && matchesGender && matchesAccent;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30 mb-2">
            <Mic className="w-3.5 h-3.5" />
            <span>Neural Text-to-Speech Studio</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">AI Voice Library</h1>
          <p className="text-sm text-slate-400">Explore over 100+ ultra-realistic human-like voices with emotional intelligence.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search voices, languages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500 w-64"
            />
          </div>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-xs text-slate-200 focus:outline-none"
          >
            <option value="all">All Genders</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>

          <select
            value={accentFilter}
            onChange={(e) => setAccentFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-xs text-slate-200 focus:outline-none"
          >
            <option value="all">All Accents</option>
            <option value="american">American</option>
            <option value="british">British</option>
            <option value="australian">Australian</option>
            <option value="spanish">Spanish</option>
            <option value="indian">Indian</option>
            <option value="japanese">Japanese</option>
          </select>
        </div>
      </div>

      {/* Voices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVoices.map((voice) => {
          const isPlaying = playingVoiceId === voice.id;
          return (
            <div
              key={voice.id}
              className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-violet-500/50 rounded-2xl p-6 space-y-4 shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={voice.avatarUrl} alt={voice.name} className="w-12 h-12 rounded-full object-cover border-2 border-violet-500/50 shadow" />
                    <div>
                      <h3 className="font-bold text-base text-white">{voice.name}</h3>
                      <span className="text-xs text-violet-400 font-medium">{voice.language} • {voice.accent}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-violet-600/20 text-violet-300 text-[10px] font-semibold border border-violet-500/30 uppercase">
                    {voice.gender}
                  </span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-300 italic">
                  "{voice.sampleText}"
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{voice.style}</span>
                <button
                  onClick={() => handleTestVoice(voice.id, voice.sampleText)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-md ${
                    isPlaying
                      ? 'bg-emerald-600 text-white shadow-emerald-600/30 animate-pulse'
                      : 'bg-violet-600 hover:bg-violet-500 text-white shadow-violet-600/30'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isPlaying ? 'Playing Sample...' : 'Test Voice'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
