import React from 'react';
import { BarChart3, Film, Mic, Clock, Sparkles, TrendingUp, CheckCircle } from 'lucide-react';

interface AnalyticsProps {
  creditsRemaining: number;
}

export const Analytics: React.FC<AnalyticsProps> = ({ creditsRemaining }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold border border-violet-500/30 mb-2">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Usage & Performance</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Analytics & Credits</h1>
        <p className="text-sm text-slate-400">Monitor your AI generation stats, credit consumption, and video render history.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Credits Remaining</span>
            <Sparkles className="w-5 h-5 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{creditsRemaining.toLocaleString()}</div>
          <span className="text-xs text-emerald-400 flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>Active Creator Plan</span>
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Videos Created</span>
            <Film className="w-5 h-5 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">12</div>
          <span className="text-xs text-slate-400">This billing cycle</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Voiceover Minutes</span>
            <Mic className="w-5 h-5 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">45.5 min</div>
          <span className="text-xs text-slate-400">Total generated audio</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Render Speed</span>
            <Clock className="w-5 h-5 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">1.8s</div>
          <span className="text-xs text-emerald-400 font-medium">Lightning Fast</span>
        </div>
      </div>

      {/* Activity Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="text-lg font-bold text-white">Recent Generation Logs</h3>
        <div className="space-y-4">
          {[
            { title: 'The Future of Generative AI in 2026', type: 'YouTube 16:9', date: '2 hours ago', status: 'Completed', cost: '120 credits' },
            { title: 'Viral TikTok Space Facts #3', type: 'TikTok 9:16', date: 'Yesterday', status: 'Completed', cost: '95 credits' },
            { title: 'SaaS Workflow Automation Demo', type: 'Square 1:1', date: '3 days ago', status: 'Completed', cost: '150 credits' }
          ].map((log, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center font-bold">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{log.title}</h4>
                  <span className="text-xs text-slate-400">{log.type} • {log.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-xs font-semibold text-violet-300 bg-violet-600/20 px-3 py-1 rounded-full border border-violet-500/30">
                  {log.cost}
                </span>
                <span className="flex items-center space-x-1 text-xs text-emerald-400 font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>{log.status}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
