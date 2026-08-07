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
  Sliders
} from 'lucide-react';

export const BACKGROUND_PRESETS = [
  { id: 'aurora', name: 'Aurora Mesh', class: 'bg-gradient-to-tr from-indigo-900 via-purple-900 to-slate-900' },
  { id: 'cyber', name: 'Dark Studio', class: 'bg-gradient-to-b from-[#111116] via-[#1a1a24] to-[#0c0c10]' },
  { id: 'sunset', name: 'Sunset Glow', class: 'bg-gradient-to-tr from-rose-500 via-purple-600 to-indigo-600' },
  { id: 'ocean', name: 'Oceanic Blue', class: 'bg-gradient-to-tr from-cyan-600 via-blue-700 to-indigo-900' },
  { id: 'emerald', name: 'Emerald Forest', class: 'bg-gradient-to-tr from-emerald-700 via-teal-800 to-slate-950' },
  { id: 'pastel', name: 'Pastel Dream', class: 'bg-gradient-to-tr from-pink-200 via-purple-200 to-indigo-300 text-gray-900' },
  { id: 'studio', name: 'Studio Gray', class: 'bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 text-gray-900' },
  { id: 'transparent', name: 'Transparent PNG', class: 'bg-transparent border border-dashed border-gray-600' }
];

export const LAYOUT_OPTIONS = [
  { id: 'multi', name: 'All-in-One Showcase', desc: 'iMac + Laptop + Tablet + Phone', icon: Layout },
  { id: 'duo', name: 'Laptop & Mobile Duo', desc: 'MacBook Pro + iPhone 15', icon: Smartphone },
  { id: 'browser', name: 'Safari Glass Window', desc: 'macOS Browser Window Frame', icon: Globe },
  { id: 'imac', name: 'iMac 24" Desktop', desc: 'Ultra-thin iMac Frame', icon: Layout },
  { id: 'macbook', name: 'MacBook Pro 16"', desc: 'Sleek Laptop Display', icon: Layout },
  { id: 'iphone', name: 'iPhone 15 Pro', desc: 'Dynamic Island Mobile', icon: Smartphone },
  { id: 'ipad', name: 'iPad Pro 12.9"', desc: 'Tablet Display', icon: Smartphone }
];

export const ControlsSidebar = ({
  urlInput,
  setUrlInput,
  onFetchScreenshot,
  isLoadingScreenshot,
  screens,
  onCustomImageUpload,
  selectedLayout,
  setSelectedLayout,
  multiStyle = 'cascade',
  setMultiStyle,
  deviceTheme,
  setDeviceTheme,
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
    <aside className="sidebar-container w-full lg:w-80 bg-[#16161c]/90 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-[#2a2a38] flex flex-col text-gray-200 select-none transition-all duration-300">
      {/* Mobile Toggle Bar */}
      <div
        onClick={() => setIsMobileExpanded(!isMobileExpanded)}
        className="flex lg:hidden items-center justify-between px-4 py-2.5 bg-[#121217] border-b border-[#2a2a38] cursor-pointer hover:bg-[#1a1a22] transition-all"
      >
        <span className="text-xs font-semibold text-indigo-400 flex items-center gap-2">
          <Sliders className="w-4 h-4" />
          Mockup Controls & Settings
        </span>
        <span className="text-[11px] text-gray-400 font-medium bg-[#1e1e2b] px-2.5 py-1 rounded-md border border-[#303042]">
          {isMobileExpanded ? 'Hide Controls ▲' : 'Show Controls ▼'}
        </span>
      </div>

      {/* Mainnn Controls Content: Always visible on desktop, collapsible on mobile */}
      <div className={`${isMobileExpanded ? 'flex' : 'hidden lg:flex'} flex-1 flex-col max-h-[55vh] lg:max-h-none overflow-y-auto`}>
        {/* Navigation Tabs (Sticky Top) */}
        <div className="sticky top-0 z-30 flex items-center justify-around border-b border-[#2a2a38] p-2 bg-[#121217]/95 backdrop-blur-md shadow-lg flex-shrink-0">
          <button
            onClick={() => setActiveTab('url')}
            className={`flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'url' ? 'bg-[#2b2b3a] text-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
          >
            <Globe className="w-4 h-4 mb-1" />
            <span>Link / Image</span>
          </button>

          <button
            onClick={() => setActiveTab('layout')}
            className={`flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'layout' ? 'bg-[#2b2b3a] text-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
          >
            <Layout className="w-4 h-4 mb-1" />
            <span>Layout</span>
          </button>

          <button
            onClick={() => setActiveTab('device')}
            className={`flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'device' ? 'bg-[#2b2b3a] text-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
          >
            <Smartphone className="w-4 h-4 mb-1" />
            <span>Device</span>
          </button>

          <button
            onClick={() => setActiveTab('studio')}
            className={`flex flex-col items-center px-3 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'studio' ? 'bg-[#2b2b3a] text-indigo-400' : 'text-gray-400 hover:text-gray-200'
              }`}
          >
            <Palette className="w-4 h-4 mb-1" />
            <span>Studio & 3D</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 space-y-6 flex-1">
          {/* TAB 1: URL FETCH & CUSTOM UPLOAD */}
          {activeTab === 'url' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Website URL Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Website Link / URL</span>
                </label>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. https://espn.com or github.com"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && onFetchScreenshot(urlInput, provider)}
                    className="w-full pl-3 pr-[80px] py-2.5 bg-[#1f1f2a] border border-[#353548] rounded-xl text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <button
                    onClick={() => onFetchScreenshot(urlInput, provider)}
                    disabled={isLoadingScreenshot || !urlInput.trim()}
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-medium flex items-center space-x-1 transition-all"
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
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex justify-between">
                  <span>Capture Provider</span>
                  <span className="text-[10px] lowercase text-gray-500">(change if blocked by Cloudflare)</span>
                </label>
                <select
                  value={provider}
                  onChange={(e) => {
                    setProvider(e.target.value);
                    if (urlInput) onFetchScreenshot(urlInput, e.target.value);
                  }}
                  className="w-full bg-[#1a1a24] border border-[#2e2e3f] text-gray-300 text-xs rounded-lg py-2 px-3 focus:outline-none focus:border-indigo-500"
                >
                  <option value="microlink">Microlink API (True Mobile Viewport & HD)</option>
                  <option value="sshot">s-shot API (True Mobile/Tablet Render)</option>
                  <option value="thumio">Thum.io (Responsive Viewport)</option>
                  <option value="mshots">WordPress mShots (Reliable)</option>
                </select>
              </div>

              {/* Popular Quick Presets */}
              <div className="space-y-2">
                <span className="text-[11px] text-gray-400 font-medium">Try Popular Links:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['espn.com', 'apple.com', 'github.com', 'stripe.com'].map((domain) => (
                    <button
                      key={domain}
                      onClick={() => handleQuickUrl(`https://${domain}`)}
                      className="px-2.5 py-1 bg-[#22222e] hover:bg-[#2c2c3b] border border-[#333345] rounded-lg text-xs text-indigo-300 transition-all"
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#2a2a38] pt-4 space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Upload className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Upload Custom Image</span>
                </label>

                <div className="relative border-2 border-dashed border-[#38384d] hover:border-indigo-500/60 rounded-xl p-4 text-center transition-all bg-[#1a1a24]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onCustomImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <ImageIcon className="w-8 h-8 mx-auto text-indigo-400 mb-2 opacity-80" />
                  <p className="text-xs text-gray-300 font-medium">Click or Drag & Drop screenshot</p>
                  <p className="text-[10px] text-gray-500 mt-1">Supports PNG, JPG, WEBP</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LAYOUT PRESETS */}
          {activeTab === 'layout' && (
            <div className="space-y-4 animate-fadeIn">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                Choose Mockup Layout
              </label>

              <div className="grid grid-cols-1 gap-2.5">
                {LAYOUT_OPTIONS.map((layout) => {
                  const IconComponent = layout.icon;
                  const isSelected = selectedLayout === layout.id;

                  return (
                    <button
                      key={layout.id}
                      onClick={() => setSelectedLayout(layout.id)}
                      className={`flex items-start p-3 rounded-xl border text-left transition-all ${isSelected
                          ? 'bg-indigo-600/15 border-indigo-500 text-white shadow-md'
                          : 'bg-[#1a1a24] border-[#2e2e3f] text-gray-400 hover:border-gray-500 hover:text-gray-200'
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
                <div className="pt-3 border-t border-[#2a2a38] space-y-2.5">
                  <label className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">
                    All-in-One Composition Style
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {MULTI_LAYOUT_STYLES.map((style) => {
                      const Icon = style.icon;
                      const isActive = multiStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          onClick={() => setMultiStyle(style.id)}
                          className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${isActive
                              ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-md ring-1 ring-indigo-500/30'
                              : 'bg-[#1a1a24] border-[#2e2e3f] text-gray-400 hover:border-gray-500 hover:text-gray-200'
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
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DEVICE CUSTOMIZATION */}
          {activeTab === 'device' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Finish Theme */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Device Finish Color
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setDeviceTheme('dark')}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all ${deviceTheme === 'dark'
                        ? 'bg-[#252533] border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'bg-[#181820] border-[#2d2d3c]'
                      }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-[#1e1e26] border border-gray-600 shadow-inner" />
                    <span className="text-xs font-medium text-gray-200">Dark (Black)</span>
                  </button>

                  <button
                    onClick={() => setDeviceTheme('light')}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition-all ${deviceTheme === 'light'
                        ? 'bg-[#252533] border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'bg-[#181820] border-[#2d2d3c]'
                      }`}
                  >
                    <div className="w-5 h-5 rounded-full bg-[#e2e4ea] border border-gray-300 shadow-inner" />
                    <span className="text-xs font-medium text-gray-200">Light (Silver)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STUDIO & 3D CONTROLS */}
          {activeTab === 'studio' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Reset All Studio Button */}
              <div className="flex justify-between items-center bg-[#1a1a24] p-2.5 rounded-xl border border-[#2e2e3f]">
                <span className="text-xs font-semibold text-gray-300">Studio & 3D Controls</span>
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
                  Reset All
                </button>
              </div>

              {/* Background Style Presets */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Studio Background
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {BACKGROUND_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setBgPreset(preset.id)}
                      className={`h-11 rounded-xl p-2 border flex items-center justify-between text-xs font-medium transition-all overflow-hidden ${preset.class} ${bgPreset === preset.id
                          ? 'ring-2 ring-indigo-400 border-white shadow-lg'
                          : 'border-[#333346] opacity-80 hover:opacity-100'
                        }`}
                    >
                      <span className="truncate drop-shadow-md px-1">{preset.name}</span>
                      {bgPreset === preset.id && <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>

                {/* Custom Color & Wallpaper Options */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#2a2a38]">
                  {/* Solid Color Picker */}
                  <div className={`flex items-center gap-2 p-2 bg-[#1a1a24] rounded-xl border transition-all ${bgPreset === 'customColor' ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-[#2e2e3f]'}`}>
                    <input
                      type="color"
                      value={customBgColor}
                      onChange={(e) => {
                        setCustomBgColor(e.target.value);
                        setBgPreset('customColor');
                      }}
                      className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <span className="text-xs text-gray-300 font-medium">Solid Color</span>
                  </div>

                  {/* Upload Custom Image Wallpaper */}
                  <label className={`relative flex items-center justify-center gap-1.5 p-2 bg-[#1a1a24] hover:bg-[#222230] rounded-xl border cursor-pointer text-xs text-indigo-300 font-medium transition-all ${bgPreset === 'customImage' ? 'border-indigo-500 ring-1 ring-indigo-500/50' : 'border-[#2e2e3f]'}`}>
                    <Upload className="w-3.5 h-3.5" />
                    <span>Bg Wallpaper</span>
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
              <div className="space-y-2 border-t border-[#2a2a38] pt-4">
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
                      className={`py-1.5 px-1 rounded-lg text-xs font-medium border text-center transition-all ${aspectRatio === ratio.id
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                          : 'bg-[#1f1f2b] border-[#303042] text-gray-400 hover:text-gray-200'
                        }`}
                    >
                      {ratio.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Rotation Controls */}
              <div className="space-y-4 border-t border-[#2a2a38] pt-4">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  <span>3D Rotation & Elevation</span>
                </label>

                {/* Rotate X (Tilt X) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt X: {rotateX}°</span>
                    <button onClick={() => setRotateX(0)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    value={rotateX}
                    onChange={(e) => setRotateX(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
                  />
                </div>

                {/* Rotate Y (Tilt Y) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Tilt Y: {rotateY}°</span>
                    <button onClick={() => setRotateY(0)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="-40"
                    max="40"
                    value={rotateY}
                    onChange={(e) => setRotateY(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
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
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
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
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
                  />
                </div>

                {/* 3D Drop Shadow Elevation */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>3D Drop Shadow: {shadowIntensity}%</span>
                    <button onClick={() => setShadowIntensity(50)} className="text-[10px] text-indigo-400 hover:underline cursor-pointer">Reset</button>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={shadowIntensity}
                    onChange={(e) => setShadowIntensity(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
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
                    className="w-full accent-indigo-500 h-1.5 bg-[#2a2a38] rounded-lg cursor-pointer"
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
