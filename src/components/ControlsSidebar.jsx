import React, { useState } from 'react';
import { MULTI_LAYOUT_STYLES } from './MultiDeviceShowcase';
import {
  Globe,
  Upload,
  Layout,
  Smartphone,
  Palette,
  Sparkles,
  Check,
  RefreshCw,
  Image as ImageIcon,
  Sliders,
  Move,
  Magnet,
  AlignHorizontalJustifyCenter,
  AlignEndHorizontal,
  LayoutGrid,
  Sun,
  Moon,
  Laptop,
  Tablet,
  Eye,
  EyeOff
} from 'lucide-react';

export const BACKGROUND_PRESETS = [
  { id: 'cyber', name: 'Dark Studio', class: 'bg-gradient-to-b from-[#111116] via-[#1a1a24] to-[#0c0c10]' },
  { id: 'aurora', name: 'Aurora Mesh', class: 'bg-gradient-to-tr from-indigo-950 via-purple-900 to-slate-950' },
  { id: 'sunset', name: 'Sunset Glow', class: 'bg-gradient-to-tr from-rose-600 via-purple-600 to-indigo-700' },
  { id: 'ocean', name: 'Oceanic Blue', class: 'bg-gradient-to-tr from-cyan-600 via-blue-700 to-indigo-950' },
  { id: 'emerald', name: 'Emerald Velvet', class: 'bg-gradient-to-tr from-emerald-800 via-teal-900 to-slate-950' },
  { id: 'pastel', name: 'Pastel Dream', class: 'bg-gradient-to-tr from-pink-200 via-purple-200 to-indigo-300 text-gray-900' },
  { id: 'studio', name: 'Studio Silver', class: 'bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 text-gray-900' },
  { id: 'transparent', name: 'Transparent PNG', class: 'bg-transparent border border-dashed border-gray-600' }
];

export const LAYOUT_OPTIONS = [
  { id: 'multi', name: 'All-in-One Showcase', desc: 'iMac + MacBook + Tablet + Phone (Custom / Presets)', icon: Layout },
  { id: 'duo', name: 'Laptop & Mobile Duo', desc: 'MacBook Pro 16" + iPhone 16 Pro', icon: Smartphone },
  { id: 'browser', name: 'Safari Glass Window', desc: 'macOS Sequoia Frosted Window', icon: Globe },
  { id: 'imac', name: 'iMac 24" Desktop', desc: 'Ultra-thin iMac with Anodized Chin', icon: Layout },
  { id: 'macbook', name: 'MacBook Pro 16"', desc: 'Liquid Retina XDR Aluminum Laptop', icon: Laptop },
  { id: 'iphone', name: 'iPhone 16 Pro', desc: 'Grade 5 Titanium & Dynamic Island', icon: Smartphone },
  { id: 'ipad', name: 'iPad Pro 12.9"', desc: 'Liquid Retina XDR Pro Tablet', icon: Tablet }
];

export const ControlsSidebar = ({
  urlInput,
  setUrlInput,
  onFetchScreenshot,
  isLoadingScreenshot,
  screens,
  onCustomImageUpload,
  onIndividualImageUpload,
  selectedLayout,
  setSelectedLayout,
  multiStyle = 'cascade',
  setMultiStyle,
  deviceTheme,
  setDeviceTheme,
  showStatusBar = true,
  setShowStatusBar,
  showReflection = true,
  setShowReflection,
  snapEnabled = true,
  setSnapEnabled,
  bgPreset,
  setBgPreset,
  customBgColor,
  setCustomBgColor,
  customBgImage,
  setCustomBgImage,
  aspectRatio,
  setAspectRatio,
  padding,
  setPadding,
  rotateX,
  setRotateX,
  rotateY,
  setRotateY,
  rotateZ,
  setRotateZ,
  scale,
  setScale,
  shadowIntensity,
  setShadowIntensity,
  provider,
  setProvider
}) => {
  const [activeTab, setActiveTab] = useState('url');
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const handleQuickUrl = (url) => {
    setUrlInput(url);
    onFetchScreenshot(url, provider);
  };

  return (
    <aside className="sidebar-container w-full lg:w-84 bg-[#111118]/95 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-[#262638] flex flex-col text-gray-200 select-none transition-all duration-300 shadow-2xl">
      {/* Mobile Toggle Bar */}
      <div
        onClick={() => setIsMobileExpanded(!isMobileExpanded)}
        className="flex lg:hidden items-center justify-between px-4 py-3 bg-[#121217] border-b border-[#262638] cursor-pointer hover:bg-[#1a1a24] transition-all"
      >
        <span className="text-xs font-semibold text-indigo-400 flex items-center gap-2">
          <Sliders className="w-4 h-4" />
          Studio Controls & Settings
        </span>
        <span className="text-[11px] text-gray-400 font-medium bg-[#1e1e2b] px-2.5 py-1 rounded-md border border-[#303042]">
          {isMobileExpanded ? 'Hide Controls ▲' : 'Show Controls ▼'}
        </span>
      </div>

      {/* Main Controls Content */}
      <div className={`${isMobileExpanded ? 'flex' : 'hidden lg:flex'} flex-1 flex-col max-h-[60vh] lg:max-h-none overflow-y-auto`}>
        {/* Navigation Tabs (Sticky Top) */}
        <div className="sticky top-0 z-30 grid grid-cols-4 gap-1 border-b border-[#262638] p-2 bg-[#0e0e14]/95 backdrop-blur-md shadow-md flex-shrink-0">
          <button
            onClick={() => setActiveTab('url')}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-[11px] font-semibold transition-all ${
              activeTab === 'url'
                ? 'bg-gradient-to-b from-indigo-600/30 to-purple-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Globe className="w-4 h-4 mb-1" />
            <span>Link/Media</span>
          </button>

          <button
            onClick={() => setActiveTab('layout')}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-[11px] font-semibold transition-all ${
              activeTab === 'layout'
                ? 'bg-gradient-to-b from-indigo-600/30 to-purple-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Layout className="w-4 h-4 mb-1" />
            <span>Layout</span>
          </button>

          <button
            onClick={() => setActiveTab('device')}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-[11px] font-semibold transition-all ${
              activeTab === 'device'
                ? 'bg-gradient-to-b from-indigo-600/30 to-purple-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Smartphone className="w-4 h-4 mb-1" />
            <span>Hardware</span>
          </button>

          <button
            onClick={() => setActiveTab('studio')}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-[11px] font-semibold transition-all ${
              activeTab === 'studio'
                ? 'bg-gradient-to-b from-indigo-600/30 to-purple-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Palette className="w-4 h-4 mb-1" />
            <span>Studio 3D</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 space-y-6 flex-1">
          {/* ─────────────────────────────────────────────────────────────
              TAB 1: URL FETCH & CUSTOM UPLOADS
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'url' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Website URL Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Website URL / Target Link</span>
                </label>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. apple.com or stripe.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onFetchScreenshot(urlInput, provider)}
                    className="w-full pl-3 pr-[84px] py-2.5 bg-[#181822] border border-[#303042] rounded-xl text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all shadow-inner"
                  />
                  <button
                    onClick={() => onFetchScreenshot(urlInput, provider)}
                    disabled={isLoadingScreenshot || !urlInput.trim()}
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    {isLoadingScreenshot ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    <span>Generate</span>
                  </button>
                </div>
              </div>

              {/* Provider Selection */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <span>Capture Engine</span>
                  <span className="text-[10px] lowercase text-indigo-400 font-normal">HD mobile & desktop</span>
                </div>
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    if (urlInput) onFetchScreenshot(urlInput, e.target.value);
                  }}
                  className="w-full bg-[#181822] border border-[#303042] text-gray-200 text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-indigo-500 transition-all"
                >
                  <option value="microlink">Microlink API (True Mobile Viewport & Retina HD)</option>
                  <option value="sshot">s-shot API (Multi-viewport Render)</option>
                  <option value="thumio">Thum.io (Responsive Screen Crop)</option>
                  <option value="mshots">WordPress mShots (Reliable Fast)</option>
                </select>
              </div>

              {/* Popular Quick Presets */}
              <div className="space-y-2">
                <span className="text-[11px] text-gray-400 font-medium">Quick Demo Links:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['apple.com', 'stripe.com', 'github.com', 'espn.com', 'dribbble.com'].map((domain) => (
                    <button
                      key={domain}
                      onClick={() => handleQuickUrl(`https://${domain}`)}
                      className="px-2.5 py-1 bg-[#1a1a26] hover:bg-[#252538] border border-[#2f2f44] rounded-lg text-xs text-indigo-300 font-medium transition-all"
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              </div>

              {/* Global Custom Image Upload */}
              <div className="border-t border-[#262638] pt-4 space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Upload Global Screenshot</span>
                </label>

                <div className="relative border-2 border-dashed border-[#34344a] hover:border-indigo-500/60 rounded-xl p-4 text-center transition-all bg-[#181822] group cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onCustomImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <ImageIcon className="w-7 h-7 mx-auto text-indigo-400 mb-1.5 opacity-80 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-gray-200 font-semibold">Click or Drop Image</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Applies across all active device screens</p>
                </div>
              </div>

              {/* Individual Device Screenshot Uploads */}
              {onIndividualImageUpload && (
                <div className="border-t border-[#262638] pt-4 space-y-2.5">
                  <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">
                    Upload Per-Device Screenshot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {/* Desktop / iMac / MacBook */}
                    <label className="flex flex-col items-center p-2.5 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer transition-all text-center">
                      <Laptop className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">Desktop</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onIndividualImageUpload('desktop', e)}
                        className="hidden"
                      />
                    </label>

                    {/* Tablet / iPad */}
                    <label className="flex flex-col items-center p-2.5 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer transition-all text-center">
                      <Tablet className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">iPad</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onIndividualImageUpload('tablet', e)}
                        className="hidden"
                      />
                    </label>

                    {/* Mobile / iPhone */}
                    <label className="flex flex-col items-center p-2.5 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer transition-all text-center">
                      <Smartphone className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">iPhone</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onIndividualImageUpload('mobile', e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 2: LAYOUT PRESETS & CUSTOM DRAGGABLE CANVAS
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'layout' && (
            <div className="space-y-4 animate-fadeIn">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                Select Mockup Layout
              </label>

              <div className="grid grid-cols-1 gap-2">
                {LAYOUT_OPTIONS.map((layout) => {
                  const IconComponent = layout.icon;
                  const isSelected = selectedLayout === layout.id;

                  return (
                    <button
                      key={layout.id}
                      onClick={() => setSelectedLayout(layout.id)}
                      className={`flex items-start p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/15 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500/40'
                          : 'bg-[#181822] border-[#2c2c3e] text-gray-400 hover:border-gray-500 hover:text-gray-200'
                      }`}
                    >
                      <IconComponent className={`w-5 h-5 mt-0.5 mr-3 flex-shrink-0 ${isSelected ? 'text-indigo-400' : 'text-gray-400'}`} />
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-gray-100 flex items-center justify-between">
                          <span>{layout.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">{layout.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sub-style options for All-in-One Multi Device Showcase */}
              {selectedLayout === 'multi' && setMultiStyle && (
                <div className="pt-3 border-t border-[#262638] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                      Composition Style
                    </label>
                    {multiStyle === 'custom' && (
                      <span className="px-2 py-0.5 bg-pink-600/30 border border-pink-500/50 text-pink-300 text-[10px] font-semibold rounded-full animate-pulse">
                        Freeform Drag & Snap Active
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {MULTI_LAYOUT_STYLES.map((style) => {
                      const Icon = style.icon;
                      const isActive = multiStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          onClick={() => setMultiStyle(style.id)}
                          className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                            isActive
                              ? 'bg-indigo-600/25 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500/40'
                              : 'bg-[#181822] border-[#2c2c3e] text-gray-400 hover:border-gray-500 hover:text-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-gray-400'}`} />
                            {isActive && <Check className="w-3 h-3 text-indigo-400" />}
                          </div>
                          <div>
                            <div className="text-[11px] font-semibold text-gray-100">{style.name}</div>
                            <div className="text-[10px] text-gray-400 truncate">{style.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Smart Magnetic Snapping Toggle in Custom Mode */}
                  {multiStyle === 'custom' && setSnapEnabled && (
                    <div className="p-3 bg-[#181824] rounded-xl border border-pink-500/30 flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Magnet className="w-4 h-4 text-pink-400" />
                        <div>
                          <p className="text-xs font-semibold text-pink-300">Magnetic Alignment</p>
                          <p className="text-[10px] text-gray-400">Snaps to Center, Bounds & Baselines</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSnapEnabled(!snapEnabled)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                          snapEnabled ? 'bg-pink-600 text-white' : 'bg-gray-800 text-gray-400'
                        }`}
                      >
                        {snapEnabled ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 3: HARDWARE FINISHES & REALISTIC DETAILS
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'device' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Metallic Finish Theme */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Hardware Titanium Finish
                </label>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setDeviceTheme('dark')}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all ${
                      deviceTheme === 'dark'
                        ? 'bg-[#222230] border-indigo-500 ring-2 ring-indigo-500/30'
                        : 'bg-[#181822] border-[#2c2c3e]'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#1a1a20] to-[#484850] border border-gray-600 shadow-inner" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-100">Space Black</p>
                      <p className="text-[10px] text-gray-400">Grade 5 Titanium</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setDeviceTheme('light')}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all ${
                      deviceTheme === 'light'
                        ? 'bg-[#222230] border-indigo-500 ring-2 ring-indigo-500/30'
                        : 'bg-[#181822] border-[#2c2c3e]'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#c8c8d2] to-[#f4f4fa] border border-gray-300 shadow-inner" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-gray-100">Natural Silver</p>
                      <p className="text-[10px] text-gray-400">Polished Titanium</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Realistic Display Enhancements */}
              <div className="space-y-3 border-t border-[#262638] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Realistic Display Details
                </label>

                {/* Glass Glare Sheen Toggle */}
                {setShowReflection && (
                  <div className="flex items-center justify-between p-2.5 bg-[#181822] rounded-xl border border-[#2c2c3e]">
                    <span className="text-xs text-gray-300 font-medium">Display Glass Reflection</span>
                    <button
                      onClick={() => setShowReflection(!showReflection)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                        showReflection ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400'
                      }`}
                    >
                      {showReflection ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                )}

                {/* iOS Status Bar Toggle */}
                {setShowStatusBar && (
                  <div className="flex items-center justify-between p-2.5 bg-[#181822] rounded-xl border border-[#2c2c3e]">
                    <span className="text-xs text-gray-300 font-medium">iOS Status Bar (9:41, 5G, Battery)</span>
                    <button
                      onClick={() => setShowStatusBar(!showStatusBar)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                        showStatusBar ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400'
                      }`}
                    >
                      {showStatusBar ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 4: STUDIO, BACKDROPS & 3D CONTROLS
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'studio' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Reset All Studio Button */}
              <div className="flex justify-between items-center bg-[#181822] p-2.5 rounded-xl border border-[#2c2c3e]">
                <span className="text-xs font-semibold text-gray-300">Studio & 3D Parameters</span>
                <button
                  onClick={() => {
                    setBgPreset('cyber');
                    setCustomBgColor('#161622');
                    setCustomBgImage(null);
                    setAspectRatio('auto');
                    setRotateX(0);
                    setRotateY(0);
                    setRotateZ(0);
                    setScale(1);
                    setPadding(40);
                    setShadowIntensity(50);
                  }}
                  className="px-2.5 py-1 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 rounded-md text-[10px] font-semibold border border-indigo-500/30 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  Reset Defaults
                </button>
              </div>

              {/* Background Style Presets */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Studio Backdrop
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {BACKGROUND_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setBgPreset(preset.id)}
                      className={`h-11 rounded-xl p-2 border flex items-center justify-between text-xs font-medium transition-all overflow-hidden ${preset.class} ${
                        bgPreset === preset.id
                          ? 'ring-2 ring-indigo-400 border-white shadow-lg'
                          : 'border-[#333346] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span className="truncate drop-shadow-md px-1">{preset.name}</span>
                      {bgPreset === preset.id && <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>

                {/* Custom Color & Wallpaper Options */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#262638]">
                  {/* Solid Color Picker */}
                  <div className={`flex items-center gap-2 p-2 bg-[#181822] rounded-xl border transition-all ${
                    bgPreset === 'customColor' ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-[#2c2c3e]'
                  }`}>
                    <input
                      type="color"
                      value={customBgColor}
                      onChange={(e) => {
                        setCustomBgColor(e.target.value);
                        setBgPreset('customColor');
                      }}
                      className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs text-gray-300 font-medium">Solid Hex</span>
                  </div>

                  {/* Upload Custom Image Wallpaper */}
                  <label className={`relative flex items-center justify-center gap-1.5 p-2 bg-[#181822] hover:bg-[#20202e] rounded-xl border cursor-pointer text-xs text-indigo-300 font-medium transition-all ${
                    bgPreset === 'customImage' ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-[#2c2c3e]'
                  }`}>
                    <Upload className="w-3.5 h-3.5" />
                    <span>Wallpaper</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (ev) => {
                            setCustomBgImage(ev.target.result);
                            setBgPreset('customImage');
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Canvas Aspect Ratio */}
              <div className="space-y-2 border-t border-[#262638] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Canvas Aspect Ratio
                </label>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { id: '16:9', name: '16:9' },
                    { id: '4:3', name: '4:3' },
                    { id: '1:1', name: '1:1' },
                    { id: '9:16', name: '9:16' },
                    { id: 'auto', name: 'Auto' }
                  ].map((ratio) => (
                    <button
                      key={ratio.id}
                      onClick={() => setAspectRatio(ratio.id)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-medium border text-center transition-all ${
                        aspectRatio === ratio.id
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                          : 'bg-[#181822] border-[#2c2c3e] text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      {ratio.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Rotation Controls */}
              <div className="space-y-4 border-t border-[#262638] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  <span>3D Perspective & Elevation</span>
                </label>

                {/* Rotate X (Tilt X) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt X (Pitch): {rotateX}°</span>
                    <button onClick={() => setRotateX(0)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    value={rotateX}
                    onChange={(e) => setRotateX(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>

                {/* Rotate Y (Tilt Y) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt Y (Yaw): {rotateY}°</span>
                    <button onClick={() => setRotateY(0)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    value={rotateY}
                    onChange={(e) => setRotateY(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>

                {/* Rotate Z (Roll Angle) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Roll Z: {rotateZ}°</span>
                    <button onClick={() => setRotateZ(0)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="-25"
                    max="25"
                    value={rotateZ}
                    onChange={(e) => setRotateZ(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>

                {/* Zoom Scale */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Scale Zoom: {scale}x</span>
                    <button onClick={() => setScale(1)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.05"
                    value={scale}
                    onChange={(e) => setScale(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>

                {/* 3D Drop Shadow Elevation */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>3D Shadow Depth: {shadowIntensity}%</span>
                    <button onClick={() => setShadowIntensity(50)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={shadowIntensity}
                    onChange={(e) => setShadowIntensity(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>

                {/* Canvas Padding */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Canvas Padding: {padding}px</span>
                    <button onClick={() => setPadding(40)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="120"
                    value={padding}
                    onChange={(e) => setPadding(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
