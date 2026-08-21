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
  Magnet,
  Laptop,
  Tablet,
  Layers,
  Compass
} from 'lucide-react';

export const BACKGROUND_PRESETS = [
  { id: 'white', name: 'Pure White', class: 'bg-white text-gray-900' },
  { id: 'studiowhite', name: 'Studio White', class: 'bg-gradient-to-b from-[#ffffff] via-[#f5f5f7] to-[#e8e8ed] text-gray-900' },
  { id: 'cyber', name: 'Dark Studio', class: 'bg-gradient-to-b from-[#111116] via-[#1a1a24] to-[#0c0c10]' },
  { id: 'aurora', name: 'Aurora Mesh', class: 'bg-gradient-to-tr from-indigo-950 via-purple-900 to-slate-950' },
  { id: 'sunset', name: 'Sunset Glow', class: 'bg-gradient-to-tr from-rose-600 via-purple-600 to-indigo-700' },
  { id: 'ocean', name: 'Oceanic Blue', class: 'bg-gradient-to-tr from-cyan-600 via-blue-700 to-indigo-950' },
  { id: 'emerald', name: 'Emerald Velvet', class: 'bg-gradient-to-tr from-emerald-800 via-teal-900 to-slate-950' },
  { id: 'pastel', name: 'Pastel Dream', class: 'bg-gradient-to-tr from-pink-200 via-purple-200 to-indigo-300 text-gray-900' },
  { id: 'studio', name: 'Studio Silver', class: 'bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 text-gray-900' },
  { id: 'transparent', name: 'Transparent PNG', class: 'bg-transparent border border-dashed border-gray-600' }
];

export const DEVICE_MODELS = [
  // Multi & Duo
  { id: 'multi', category: 'showcase', name: 'All-in-One Studio Showcase', desc: '4-Device Studio (Custom Drag / Presets)', icon: Layers },
  { id: 'duo', category: 'showcase', name: 'MacBook & iPhone Duo', desc: 'MacBook Pro 16" + iPhone 16 Pro', icon: Smartphone },
  
  // Smartphones
  { id: 'iphone16pro', category: 'phone', name: 'iPhone 16 Pro Max', desc: '1.15mm Micro-Bezel & Dynamic Island', icon: Smartphone },
  { id: 's24ultra', category: 'phone', name: 'Samsung Galaxy S24 Ultra', desc: 'Boxy Titanium & Center Punch-Hole', icon: Smartphone },
  { id: 'pixel9pro', category: 'phone', name: 'Google Pixel 9 Pro', desc: 'Modern Pill Frame & Material You', icon: Smartphone },
  
  // Laptops & Desktops
  { id: 'macbookpro', category: 'computer', name: 'MacBook Pro 16" (M4)', desc: 'Retina XDR & Seamless Menu Bar', icon: Laptop },
  { id: 'macbookair', category: 'computer', name: 'MacBook Air 15" (M3)', desc: 'Ultra-thin Flat Wedge Aluminum', icon: Laptop },
  { id: 'studiodisplay', category: 'computer', name: 'Apple Studio Display 27"', desc: 'Chinless Edge-to-Edge Desktop', icon: Layout },
  
  // Tablets
  { id: 'ipad', category: 'tablet', name: 'iPad Pro 13" (M4)', desc: '5.1mm Ultra-thin Tandem OLED', icon: Tablet },
  
  // Browsers
  { id: 'safari', category: 'browser', name: 'Safari (macOS Sequoia)', desc: 'Frosted Liquid Glass Titlebar', icon: Compass },
  { id: 'chrome', category: 'browser', name: 'Google Chrome (2026 UI)', desc: 'Material You Tabs & Omnibox', icon: Globe },
  { id: 'arc', category: 'browser', name: 'Arc Browser (Modern Glass)', desc: 'Floating Window with Sidebar Pill', icon: Globe }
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
  deviceFinish = 'spaceblack',
  setDeviceFinish,
  showMenuBar = true,
  setShowMenuBar,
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
  const [activeTab, setActiveTab] = useState('layout');
  const [deviceCategory, setDeviceCategory] = useState('all');
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const handleQuickUrl = (url) => {
    setUrlInput(url);
    onFetchScreenshot(url, provider);
  };

  const filteredModels = deviceCategory === 'all'
    ? DEVICE_MODELS
    : DEVICE_MODELS.filter((m) => m.category === deviceCategory);

  return (
    <aside className="sidebar-container w-full lg:w-88 bg-[#111118]/95 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-[#262638] flex flex-col text-gray-200 select-none transition-all duration-300 shadow-2xl">
      {/* Mobile Toggle */}
      <div
        onClick={() => setIsMobileExpanded(!isMobileExpanded)}
        className="flex lg:hidden items-center justify-between px-4 py-3 bg-[#121217] border-b border-[#262638] cursor-pointer hover:bg-[#1a1a24] transition-all"
      >
        <span className="text-xs font-semibold text-indigo-400 flex items-center gap-2">
          <Sliders className="w-4 h-4" />
          Hardware & Studio Controls
        </span>
        <span className="text-[11px] text-gray-400 font-medium bg-[#1e1e2b] px-2.5 py-1 rounded-md border border-[#303042]">
          {isMobileExpanded ? 'Hide Controls ▲' : 'Show Controls ▼'}
        </span>
      </div>

      {/* Main Content */}
      <div className={`${isMobileExpanded ? 'flex' : 'hidden lg:flex'} flex-1 flex-col max-h-[60vh] lg:max-h-none overflow-y-auto`}>
        {/* Navigation Tabs */}
        <div className="sticky top-0 z-30 grid grid-cols-4 gap-1 border-b border-[#262638] p-2 bg-[#0e0e14]/95 backdrop-blur-md shadow-md flex-shrink-0">
          <button
            onClick={() => setActiveTab('layout')}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-[11px] font-semibold transition-all ${
              activeTab === 'layout'
                ? 'bg-gradient-to-b from-indigo-600/30 to-purple-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Layout className="w-4 h-4 mb-1" />
            <span>Devices</span>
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

        {/* Tab Body */}
        <div className="p-4 space-y-6 flex-1">
          {/* ─────────────────────────────────────────────────────────────
              TAB 1: DEVICE MODELS (CATEGORIZED SELECTOR)
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'layout' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Select Device Model
                </label>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1 bg-[#161622] p-1 rounded-xl border border-[#2c2c3e]">
                {[
                  { id: 'all', name: 'All' },
                  { id: 'phone', name: 'Phones' },
                  { id: 'computer', name: 'Laptops' },
                  { id: 'browser', name: 'Browsers' },
                  { id: 'showcase', name: 'Multi' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setDeviceCategory(cat.id)}
                    className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-semibold transition-all ${
                      deviceCategory === cat.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Model Cards Grid */}
              <div className="grid grid-cols-1 gap-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredModels.map((layout) => {
                  const IconComponent = layout.icon;
                  const isSelected = selectedLayout === layout.id;

                  return (
                    <button
                      key={layout.id}
                      onClick={() => setSelectedLayout(layout.id)}
                      className={`flex items-start p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/15 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500/40'
                          : 'bg-[#181822] border-[#2c2c3e] text-gray-400 hover:border-gray-500 hover:text-gray-200'
                      }`}
                    >
                      <IconComponent className={`w-4.5 h-4.5 mt-0.5 mr-2.5 flex-shrink-0 ${isSelected ? 'text-indigo-400' : 'text-gray-400'}`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-100 flex items-center justify-between">
                          <span className="truncate">{layout.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />}
                        </div>
                        <p className="text-[10.5px] text-gray-400 truncate mt-0.5">{layout.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sub-styles when All-in-One is selected */}
              {selectedLayout === 'multi' && setMultiStyle && (
                <div className="pt-3 border-t border-[#262638] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                      Composition Arrangement
                    </label>
                    {multiStyle === 'custom' && (
                      <span className="px-2 py-0.5 bg-pink-600/30 border border-pink-500/50 text-pink-300 text-[10px] font-semibold rounded-full animate-pulse">
                        Freeform Drag Active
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
                          className={`p-2 rounded-xl border text-left flex flex-col justify-between transition-all ${
                            isActive
                              ? 'bg-indigo-600/25 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500/40'
                              : 'bg-[#181822] border-[#2c2c3e] text-gray-400 hover:border-gray-500 hover:text-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-gray-400'}`} />
                            {isActive && <Check className="w-3 h-3 text-indigo-400" />}
                          </div>
                          <div>
                            <div className="text-[11px] font-semibold text-gray-100">{style.name}</div>
                            <div className="text-[9.5px] text-gray-400 truncate">{style.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {multiStyle === 'custom' && setSnapEnabled && (
                    <div className="p-2.5 bg-[#181824] rounded-xl border border-pink-500/30 flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Magnet className="w-4 h-4 text-pink-400" />
                        <div>
                          <p className="text-xs font-semibold text-pink-300">Magnetic Snapping</p>
                          <p className="text-[10px] text-gray-400">Center lines & ground baseline snap</p>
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
              TAB 2: HARDWARE FINISHES & REALISTIC DETAILS
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'device' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Metallic Titanium / Finish Colors */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Hardware Finish Palette
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'desert', name: 'Desert Titanium', sub: 'iPhone 16 Pro', color: '#c8b09c' },
                    { id: 'natural', name: 'Natural Silver', sub: 'Grade 5 Titanium', color: '#a3a19d' },
                    { id: 'spaceblack', name: 'Space Black', sub: 'MacBook & iPhone', color: '#252427' },
                    { id: 'midnight', name: 'Midnight Slate', sub: 'MacBook Air', color: '#141a24' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setDeviceFinish(f.id)}
                      className={`p-2.5 rounded-xl border flex items-center space-x-2 transition-all ${
                        deviceFinish === f.id
                          ? 'bg-[#222230] border-indigo-500 ring-2 ring-indigo-500/30'
                          : 'bg-[#181822] border-[#2c2c3e]'
                      }`}
                    >
                      <div className="w-5 h-5 rounded-full border border-white/20 shadow-inner flex-shrink-0" style={{ backgroundColor: f.color }} />
                      <div className="text-left min-w-0">
                        <p className="text-[11px] font-semibold text-gray-100 truncate">{f.name}</p>
                        <p className="text-[9.5px] text-gray-400 truncate">{f.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Display & System Toggles */}
              <div className="space-y-3 border-t border-[#262638] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Realistic Display System
                </label>

                {/* macOS Menu Bar Toggle (MacBook Pro Notch Solution) */}
                {setShowMenuBar && (
                  <div className="flex items-center justify-between p-2.5 bg-[#181822] rounded-xl border border-[#2c2c3e]">
                    <div>
                      <p className="text-xs text-gray-200 font-medium">macOS Menu Bar</p>
                      <p className="text-[10px] text-gray-400">Integrates notch seamlessly (no cut text)</p>
                    </div>
                    <button
                      onClick={() => setShowMenuBar(!showMenuBar)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                        showMenuBar ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400'
                      }`}
                    >
                      {showMenuBar ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                )}

                {/* Status Bar Toggle (iPhone / Galaxy / Pixel) */}
                {setShowStatusBar && (
                  <div className="flex items-center justify-between p-2.5 bg-[#181822] rounded-xl border border-[#2c2c3e]">
                    <div>
                      <p className="text-xs text-gray-200 font-medium">Mobile Status Bar</p>
                      <p className="text-[10px] text-gray-400">9:41 / OneUI battery & signal</p>
                    </div>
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

                {/* Glass Glare Sheen Toggle */}
                {setShowReflection && (
                  <div className="flex items-center justify-between p-2.5 bg-[#181822] rounded-xl border border-[#2c2c3e]">
                    <div>
                      <p className="text-xs text-gray-200 font-medium">Display Glass Glare</p>
                      <p className="text-[10px] text-gray-400">Realistic optical sheen</p>
                    </div>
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
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 3: URL FETCH & SCREENSHOT MEDIA
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'url' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Target Website URL</span>
                </label>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. apple.com or stripe.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onFetchScreenshot(urlInput, provider)}
                    className="w-full pl-3 pr-[84px] py-2.5 bg-[#181822] border border-[#303042] rounded-xl text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <button
                    onClick={() => onFetchScreenshot(urlInput, provider)}
                    disabled={isLoadingScreenshot || !urlInput.trim()}
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all"
                  >
                    {isLoadingScreenshot ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    <span>Generate</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <span>Capture Engine</span>
                  <span className="text-[10px] lowercase text-indigo-400 font-normal">Retina HD</span>
                </div>
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    if (urlInput) onFetchScreenshot(urlInput, e.target.value);
                  }}
                  className="w-full bg-[#181822] border border-[#303042] text-gray-200 text-xs rounded-xl py-2 px-3 focus:outline-none focus:border-indigo-500"
                >
                  <option value="microlink">Microlink API (True Mobile Viewport & HD)</option>
                  <option value="sshot">s-shot API (Multi-viewport Render)</option>
                  <option value="thumio">Thum.io (Responsive Screen Crop)</option>
                  <option value="mshots">WordPress mShots (Reliable Fast)</option>
                </select>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] text-gray-400 font-medium">Quick Demo Links:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['apple.com', 'stripe.com', 'github.com', 'dribbble.com'].map((domain) => (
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

              {/* Uploads */}
              <div className="border-t border-[#262638] pt-4 space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Upload Global Screenshot</span>
                </label>
                <div className="relative border-2 border-dashed border-[#34344a] hover:border-indigo-500/60 rounded-xl p-4 text-center transition-all bg-[#181822] cursor-pointer">
                  <input type="file" accept="image/*" onChange={onCustomImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <ImageIcon className="w-7 h-7 mx-auto text-indigo-400 mb-1 opacity-80" />
                  <p className="text-xs text-gray-200 font-semibold">Click or Drop Image</p>
                </div>
              </div>

              {onIndividualImageUpload && (
                <div className="border-t border-[#262638] pt-4 space-y-2">
                  <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">Per-Device Screenshot Upload</label>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="flex flex-col items-center p-2 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer text-center">
                      <Laptop className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">Desktop</span>
                      <input type="file" accept="image/*" onChange={(e) => onIndividualImageUpload('desktop', e)} className="hidden" />
                    </label>
                    <label className="flex flex-col items-center p-2 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer text-center">
                      <Tablet className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">iPad</span>
                      <input type="file" accept="image/*" onChange={(e) => onIndividualImageUpload('tablet', e)} className="hidden" />
                    </label>
                    <label className="flex flex-col items-center p-2 bg-[#181822] hover:bg-[#20202e] border border-[#2e2e42] rounded-xl cursor-pointer text-center">
                      <Smartphone className="w-4 h-4 text-indigo-400 mb-1" />
                      <span className="text-[10px] font-semibold text-gray-300">Mobile</span>
                      <input type="file" accept="image/*" onChange={(e) => onIndividualImageUpload('mobile', e)} className="hidden" />
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              TAB 4: STUDIO, BACKDROPS & 3D
             ───────────────────────────────────────────────────────────── */}
          {activeTab === 'studio' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Studio Backdrop</label>
                <div className="grid grid-cols-2 gap-2">
                  {BACKGROUND_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setBgPreset(preset.id)}
                      className={`h-10 rounded-xl p-2 border flex items-center justify-between text-xs font-medium transition-all ${preset.class} ${
                        bgPreset === preset.id ? 'ring-2 ring-indigo-400 border-white shadow-lg' : 'border-[#333346] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span className="truncate drop-shadow-md px-1">{preset.name}</span>
                      {bgPreset === preset.id && <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Parameters */}
              <div className="space-y-4 border-t border-[#262638] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  <span>3D Perspective Controls</span>
                </label>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt X (Pitch): {rotateX}°</span>
                    <button onClick={() => setRotateX(0)} className="text-[10px] text-indigo-400 hover:underline">Reset</button>
                  </div>
                  <input type="range" min="-40" max="40" value={rotateX} onChange={(e) => setRotateX(Number(e.target.value))} className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt Y (Yaw): {rotateY}°</span>
                    <button onClick={() => setRotateY(0)} className="text-[10px] text-indigo-400 hover:underline">Reset</button>
                  </div>
                  <input type="range" min="-40" max="40" value={rotateY} onChange={(e) => setRotateY(Number(e.target.value))} className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Scale Zoom: {scale}x</span>
                    <button onClick={() => setScale(1)} className="text-[10px] text-indigo-400 hover:underline">Reset</button>
                  </div>
                  <input type="range" min="0.5" max="1.5" step="0.05" value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>3D Shadow Depth: {shadowIntensity}%</span>
                    <button onClick={() => setShadowIntensity(50)} className="text-[10px] text-indigo-400 hover:underline">Reset</button>
                  </div>
                  <input type="range" min="0" max="100" value={shadowIntensity} onChange={(e) => setShadowIntensity(Number(e.target.value))} className="w-full h-1.5 bg-[#252536] rounded-lg cursor-pointer" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
