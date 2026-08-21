import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  MacBookProFrame,
  MacBookAirFrame,
  IPhone16ProFrame,
  GalaxyS24UltraFrame,
  Pixel9ProFrame,
  StudioDisplayFrame,
  IPadFrame
} from './DeviceFrames';
import { calculateMagneticSnap } from '../hooks/useMagneticSnapping';
import {
  LayoutGrid,
  Layers,
  Sparkles,
  Monitor,
  Move,
  Magnet,
  Maximize2,
  Minimize2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  AlignHorizontalJustifyCenter,
  AlignEndHorizontal
} from 'lucide-react';

export const MULTI_LAYOUT_STYLES = [
  { id: 'custom', name: 'Custom Freeform', desc: 'Drag & arrange devices freely with magnetic snapping', icon: Move },
  { id: 'cascade', name: 'Studio Cascade', desc: 'All devices on same surface plane', icon: Layers },
  { id: 'horizon', name: 'Grid Horizon', desc: 'Clean side-by-side spread', icon: LayoutGrid },
  { id: 'floating', name: 'Floating 3D Stage', desc: 'Elevated hovering perspective', icon: Sparkles },
  { id: 'trio', name: 'Executive Trio', desc: 'Laptop + iPad + Smartphone', icon: Monitor }
];

const DEFAULT_CUSTOM_DEVICES = [
  { id: 'ipad', name: 'iPad Pro M4', x: 8, y: 34, width: 17, height: 54, scale: 1, zIndex: 20, hidden: false },
  { id: 'phone', name: 'Smartphone', x: 23, y: 38, width: 9.5, height: 50, scale: 1, zIndex: 30, hidden: false },
  { id: 'desktop', name: 'Studio Display', x: 29, y: 12, width: 44, height: 76, scale: 1, zIndex: 10, hidden: false },
  { id: 'laptop', name: 'MacBook Pro 16"', x: 58, y: 36, width: 36, height: 52, scale: 1, zIndex: 25, hidden: false }
];

export const MultiDeviceShowcase = ({
  screens,
  phoneModel = 'iphone16pro', // 'iphone16pro', 's24ultra', 'pixel9pro'
  laptopModel = 'macbookpro',  // 'macbookpro', 'macbookair'
  deviceFinish = 'spaceblack',
  showMenuBar = true,
  showStatusBar = true,
  showReflection = true,
  multiStyle = 'cascade',
  onSelectStyle,
  snapEnabled = true,
  setSnapEnabled
}) => {
  const [devices, setDevices] = useState(DEFAULT_CUSTOM_DEVICES);
  const [selectedDeviceId, setSelectedDeviceId] = useState('laptop');
  const [draggingId, setDraggingId] = useState(null);
  const [activeGuides, setActiveGuides] = useState([]);
  const [isSnapActive, setIsSnapActive] = useState(snapEnabled);

  const stageRef = useRef(null);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    if (setSnapEnabled !== undefined) setSnapEnabled(isSnapActive);
  }, [isSnapActive, setSnapEnabled]);

  // Pointer drag events
  const handlePointerDown = (e, devId) => {
    if (multiStyle !== 'custom') return;
    e.stopPropagation();
    setSelectedDeviceId(devId);
    setDraggingId(devId);

    const dev = devices.find((d) => d.id === devId);
    if (!dev) return;

    dragStartRef.current = {
      mouseX: e.clientX || e.touches?.[0]?.clientX,
      mouseY: e.clientY || e.touches?.[0]?.clientY,
      origX: dev.x,
      origY: dev.y
    };
  };

  const handlePointerMove = useCallback(
    (e) => {
      if (!draggingId || !stageRef.current) return;

      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX);
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY);
      if (clientX === undefined || clientY === undefined) return;

      const stageRect = stageRef.current.getBoundingClientRect();
      const deltaX = ((clientX - dragStartRef.current.mouseX) / stageRect.width) * 100;
      const deltaY = ((clientY - dragStartRef.current.mouseY) / stageRect.height) * 100;

      const targetDev = devices.find((d) => d.id === draggingId);
      if (!targetDev) return;

      const proposedX = dragStartRef.current.origX + deltaX;
      const proposedY = dragStartRef.current.origY + deltaY;

      const { snappedPos, activeGuides: newGuides } = calculateMagneticSnap({
        draggingId,
        currentPos: { x: proposedX, y: proposedY },
        deviceWidthPct: targetDev.width * targetDev.scale,
        deviceHeightPct: targetDev.height * targetDev.scale,
        otherDevices: devices,
        snapEnabled: isSnapActive
      });

      setActiveGuides(newGuides);

      setDevices((prev) =>
        prev.map((d) => (d.id === draggingId ? { ...d, x: snappedPos.x, y: snappedPos.y } : d))
      );
    },
    [draggingId, devices, isSnapActive]
  );

  const handlePointerUp = useCallback(() => {
    if (draggingId) {
      setDraggingId(null);
      setActiveGuides([]);
    }
  }, [draggingId]);

  useEffect(() => {
    if (draggingId) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove);
      window.addEventListener('touchend', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [draggingId, handlePointerMove, handlePointerUp]);

  // Render dynamic phone
  const renderPhoneComponent = () => {
    if (phoneModel === 's24ultra') {
      return <GalaxyS24UltraFrame imageSrc={screens?.mobile || screens?.desktop} finish={deviceFinish === 'silver' ? 'titaniumgray' : 'titaniumblack'} showStatusBar={showStatusBar} showReflection={showReflection} />;
    }
    if (phoneModel === 'pixel9pro') {
      return <Pixel9ProFrame imageSrc={screens?.mobile || screens?.desktop} finish={deviceFinish === 'silver' ? 'porcelain' : 'obsidian'} showStatusBar={showStatusBar} />;
    }
    return <IPhone16ProFrame imageSrc={screens?.mobile || screens?.desktop} finish={deviceFinish === 'silver' ? 'natural' : deviceFinish === 'desert' ? 'desert' : 'black'} showStatusBar={showStatusBar} showReflection={showReflection} />;
  };

  // Render dynamic laptop
  const renderLaptopComponent = () => {
    if (laptopModel === 'macbookair') {
      return <MacBookAirFrame imageSrc={screens?.desktop} finish={deviceFinish === 'silver' ? 'silver' : 'midnight'} showReflection={showReflection} />;
    }
    return <MacBookProFrame imageSrc={screens?.desktop} finish={deviceFinish === 'silver' ? 'silver' : 'spaceblack'} showMenuBar={showMenuBar} showReflection={showReflection} />;
  };

  const renderDeviceFrame = (id) => {
    switch (id) {
      case 'ipad':
        return <IPadFrame imageSrc={screens?.tablet || screens?.desktop} finish={deviceFinish} showReflection={showReflection} />;
      case 'phone':
        return renderPhoneComponent();
      case 'desktop':
        return <StudioDisplayFrame imageSrc={screens?.desktop} showReflection={showReflection} />;
      case 'laptop':
        return renderLaptopComponent();
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-full max-h-full select-none overflow-hidden relative">
      {/* Custom Mode Quick-Action Bar */}
      {multiStyle === 'custom' && (
        <div className="no-export absolute top-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-[#12121a]/90 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-full shadow-2xl text-xs">
          <button
            onClick={() => setIsSnapActive(!isSnapActive)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-medium transition-all ${
              isSnapActive ? 'bg-pink-600/30 text-pink-300 border border-pink-500/50 shadow-sm' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Magnet className="w-3.5 h-3.5" />
            <span>Magnet {isSnapActive ? 'ON' : 'OFF'}</span>
          </button>
          <div className="w-[1px] h-4 bg-white/10 mx-1" />
          <button onClick={() => setDevices((prev) => prev.map((d) => ({ ...d, x: 50 - (d.width * d.scale) / 2 })))} className="p-1.5 text-gray-400 hover:text-indigo-400 rounded-lg">
            <AlignHorizontalJustifyCenter className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setDevices((prev) => prev.map((d) => ({ ...d, y: 88 - d.height * d.scale })))} className="p-1.5 text-gray-400 hover:text-indigo-400 rounded-lg">
            <AlignEndHorizontal className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setDevices(DEFAULT_CUSTOM_DEVICES)} className="p-1.5 text-gray-400 hover:text-amber-400 rounded-lg">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Stage */}
      <div ref={stageRef} className="relative w-full max-w-[1080px] mx-auto transition-all duration-300" style={{ aspectRatio: '16/9' }}>
        {/* Custom Draggable Mode */}
        {multiStyle === 'custom' && (
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            {activeGuides.map((guide) => (
              <div key={guide.id} className="no-export pointer-events-none absolute z-40">
                {guide.type === 'vertical' ? (
                  <div className="absolute top-0 bottom-0 border-l-2 border-pink-500 shadow-[0_0_10px_#ec4899] animate-pulseGlow" style={{ left: `${guide.position}%` }}>
                    <div className="absolute top-4 left-1.5 px-2 py-0.5 bg-pink-600/90 text-white font-mono text-[9px] rounded shadow-lg animate-snapBadge">{guide.label}</div>
                  </div>
                ) : (
                  <div className="absolute left-0 right-0 border-t-2 border-pink-500 shadow-[0_0_10px_#ec4899] animate-pulseGlow" style={{ top: `${guide.position}%` }}>
                    <div className="absolute left-4 top-1.5 px-2 py-0.5 bg-pink-600/90 text-white font-mono text-[9px] rounded shadow-lg animate-snapBadge">{guide.label}</div>
                  </div>
                )}
              </div>
            ))}

            {devices.map((dev) => {
              if (dev.hidden) return null;
              const isSelected = selectedDeviceId === dev.id;
              const isDragging = draggingId === dev.id;

              return (
                <div
                  key={dev.id}
                  onPointerDown={(e) => handlePointerDown(e, dev.id)}
                  className={`absolute transition-[box-shadow,filter] ${isDragging ? 'cursor-grabbing select-none scale-[1.02]' : 'cursor-grab hover:brightness-105'}`}
                  style={{
                    left: `${dev.x}%`,
                    top: `${dev.y}%`,
                    width: `${dev.width}%`,
                    zIndex: dev.zIndex,
                    transform: `scale(${dev.scale})`,
                    transformOrigin: 'bottom center',
                    touchAction: 'none'
                  }}
                >
                  <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 80%)', filter: 'blur(5px)', pointerEvents: 'none' }} />
                  {renderDeviceFrame(dev.id)}

                  {isSelected && (
                    <div className="no-export absolute -inset-2 border-2 border-indigo-500/80 rounded-2xl pointer-events-none shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-auto flex items-center gap-1 bg-[#161622]/95 backdrop-blur-md border border-indigo-500/50 px-2 py-1 rounded-full shadow-xl text-[10px] text-white">
                        <span className="font-semibold text-indigo-300 px-1">{dev.name}</span>
                        <button onClick={() => setDevices((prev) => { const maxZ = Math.max(...prev.map((d) => d.zIndex), 10); return prev.map((d) => (d.id === selectedDeviceId ? { ...d, zIndex: maxZ + 1 } : d)); })} className="p-1 hover:bg-white/10 rounded"><ArrowUp className="w-3 h-3" /></button>
                        <button onClick={() => setDevices((prev) => { const minZ = Math.min(...prev.map((d) => d.zIndex), 10); return prev.map((d) => (d.id === selectedDeviceId ? { ...d, zIndex: Math.max(1, minZ - 1) } : d)); })} className="p-1 hover:bg-white/10 rounded"><ArrowDown className="w-3 h-3" /></button>
                        <button onClick={() => setDevices((prev) => prev.map((d) => (d.id === selectedDeviceId ? { ...d, scale: Math.min(1.4, d.scale + 0.05) } : d)))} className="p-1 hover:bg-white/10 rounded"><Maximize2 className="w-3 h-3" /></button>
                        <button onClick={() => setDevices((prev) => prev.map((d) => (d.id === selectedDeviceId ? { ...d, scale: Math.max(0.6, d.scale - 0.05) } : d)))} className="p-1 hover:bg-white/10 rounded"><Minimize2 className="w-3 h-3" /></button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Studio Cascade */}
        {multiStyle === 'cascade' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '16.5%', marginRight: '-1%', zIndex: 20 }}>
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} finish={deviceFinish} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '9.2%', marginRight: '1%', zIndex: 30 }}>
                {renderPhoneComponent()}
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '42%', zIndex: 10 }}>
                <StudioDisplayFrame imageSrc={screens?.desktop} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '36%', marginLeft: '-4%', zIndex: 25 }}>
                {renderLaptopComponent()}
              </div>
            </div>
          </div>
        )}

        {/* Grid Horizon */}
        {multiStyle === 'horizon' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '1%', paddingRight: '1%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8.5%', marginRight: '2%', zIndex: 20 }}>
                {renderPhoneComponent()}
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '16%', marginRight: '1%', zIndex: 15 }}>
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} finish={deviceFinish} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '40%', zIndex: 10 }}>
                <StudioDisplayFrame imageSrc={screens?.desktop} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '34%', marginLeft: '-2%', zIndex: 20 }}>
                {renderLaptopComponent()}
              </div>
            </div>
          </div>
        )}

        {/* Floating 3D */}
        {multiStyle === 'floating' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '15.5%', marginRight: '-1%', zIndex: 20, transform: 'rotate(-2deg)', transformOrigin: 'bottom center' }}>
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} finish={deviceFinish} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8.8%', marginRight: '1.5%', zIndex: 30, transform: 'rotate(1.5deg)', transformOrigin: 'bottom center' }}>
                {renderPhoneComponent()}
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '41%', zIndex: 10 }}>
                <StudioDisplayFrame imageSrc={screens?.desktop} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '35%', marginLeft: '-3.5%', zIndex: 25, transform: 'rotate(-1.5deg)', transformOrigin: 'bottom center' }}>
                {renderLaptopComponent()}
              </div>
            </div>
          </div>
        )}

        {/* Executive Trio */}
        {multiStyle === 'trio' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '4%', paddingRight: '4%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '20%', marginRight: '-2%', zIndex: 20 }}>
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} finish={deviceFinish} showReflection={showReflection} />
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '55%', zIndex: 10 }}>
                {renderLaptopComponent()}
              </div>
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.04]" style={{ width: '10.5%', marginLeft: '-1%', zIndex: 30 }}>
                {renderPhoneComponent()}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Style Switcher */}
      {onSelectStyle && (
        <div className="no-export absolute bottom-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-[#121218]/90 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl">
          {MULTI_LAYOUT_STYLES.map((style) => {
            const Icon = style.icon;
            const isActive = multiStyle === style.id;
            return (
              <button
                key={style.id}
                onClick={() => onSelectStyle(style.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{style.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
