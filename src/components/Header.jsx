import React from 'react';
import { Sparkles, Download, Layers, CheckCircle2, ExternalLink, User } from 'lucide-react';

const UPWORK_PROFILE_URL = 'https://www.upwork.com/freelancers/samubin?mp_source=share';

export const Header = ({ onExportPng, isExporting, activeUrl }) => {
  return (
    <header className="w-full bg-[#121218]/90 backdrop-blur-md border-b border-[#282836] px-4 md:px-6 py-3 flex items-center justify-between z-40 select-none">
      {/* Brand & Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-bold text-white tracking-wide">WebMockup Studio</h1>
          </div>
          <p className="text-[11px] text-gray-400 hidden sm:block">Professional Multi-Device Website Mockup Generator</p>
        </div>
      </div>

      {/* Center status URL tag if active */}
      {activeUrl && (
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-[#1a1a24] border border-[#2d2d3d] rounded-full text-xs text-gray-300">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="truncate max-w-[220px]">{activeUrl}</span>
        </div>
      )}

      {/* Right Actions */}
      <div className="flex items-center space-x-3">

        {/* Visit My Upwork Profile */}
        <a
          href={UPWORK_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-[#14a800]/10 hover:bg-[#14a800]/20 border border-[#14a800]/40 hover:border-[#14a800]/70 text-[#14a800] hover:text-[#1dbe00] rounded-xl text-xs font-semibold transition-all active:scale-95 group"
        >
          <User className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
          <span>Hire Me on Upwork</span>
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>

        {/* Export PNG */}
        <button
          onClick={onExportPng}
          disabled={isExporting}
          className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-xl text-xs md:text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all active:scale-95 cursor-pointer"
        >
          {isExporting ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>{isExporting ? 'Exporting HD Image...' : 'Export High-Res PNG'}</span>
        </button>
      </div>
    </header>
  );
};
