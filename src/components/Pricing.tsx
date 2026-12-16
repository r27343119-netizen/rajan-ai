import React from 'react';
import { Check, Sparkles, Zap, Shield, Crown } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-slate-100">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Flexible Plans for Creators & Teams</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Simple, Transparent Pricing
        </h1>
        <p className="text-slate-400 text-base">
          Unlock unlimited AI video generation, premium ultra-realistic neural voices, and 4K stock media exports.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Free Plan */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Starter</h3>
            <p className="text-xs text-slate-400">Great for trying out RAJAN AI video creation capabilities.</p>
            <div className="text-4xl font-extrabold text-white">
              $0 <span className="text-xs font-normal text-slate-400">/ month</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>2,000 monthly words</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>720p Video Exports</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Standard AI Voices</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Watermarked renders</span></li>
            </ul>
          </div>
          <button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-2xl text-sm transition-colors">
            Current Plan
          </button>
        </div>

        {/* Creator Plan (Popular) */}
        <div className="relative bg-gradient-to-b from-violet-900/40 via-slate-900 to-slate-900 border-2 border-violet-500 rounded-3xl p-8 space-y-6 shadow-2xl flex flex-col justify-between">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-pink-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-lg">
            Most Popular
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Creator Pro</h3>
            <p className="text-xs text-slate-400">For YouTubers, TikTokers, and professional content creators.</p>
            <div className="text-4xl font-extrabold text-white">
              $29 <span className="text-xs font-normal text-slate-400">/ month</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>50,000 monthly words</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>1080p / 4K HD Exports</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>100+ Ultra-realistic neural voices</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>No watermarks</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Automated karaoke captions</span></li>
            </ul>
          </div>
          <button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-3 rounded-2xl text-sm shadow-lg shadow-violet-600/30 transition-all hover:scale-105">
            Upgrade to Creator
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Enterprise</h3>
            <p className="text-xs text-slate-400">For agencies, marketing teams, and high-volume brands.</p>
            <div className="text-4xl font-extrabold text-white">
              $88 <span className="text-xs font-normal text-slate-400">/ month</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Unlimited words & generations</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Custom voice cloning</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Team collaboration workspace</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-violet-400" /><span>Dedicated account manager</span></li>
            </ul>
          </div>
          <button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-2xl text-sm transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};
