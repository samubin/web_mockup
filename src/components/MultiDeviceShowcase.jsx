import React, { useState, useRef, useEffect, useCallback } from 'react';
import { IMacFrame, MacBookFrame, IPadFrame, IPhoneFrame } from './DeviceFrames';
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
  Eye,
  EyeOff,
  AlignHorizontalJustifyCenter,
  AlignVerticalJustifyCenter,
  AlignEndHorizontal
} from 'lucide-react';

export const MULTI_LAYOUT_STYLES = [
  { id: 'custom', name: 'Custom Freeform', desc: 'Drag & arrange devices freely with magnetic snapping', icon: Move },
  { id: 'cascade', name: 'Studio Cascade', desc: 'All devices on same surface plane', icon: Layers },
  { id: 'horizon', name: 'Grid Horizon', desc: 'Clean side-by-side spread', icon: LayoutGrid },
  { id: 'floating', name: 'Floating 3D Stage', desc: 'Elevated hovering perspective', icon: Sparkles },
  { id: 'trio', name: 'Executive Trio', desc: 'MacBook + iPad + iPhone', icon: Monitor }
];

// Initial default positions in Custom Mode (% coordinates)
const DEFAULT_CUSTOM_DEVICES = [
  {
    id: 'ipad',
    name: 'iPad Pro',
    x: 8,
    y: 34,
    width: 17,
    height: 54,
    scale: 1,
    zIndex: 20,
    hidden: false
  },
  {
    id: 'iphone',
    name: 'iPhone 16 Pro',
    x: 23,
    y: 38,
    width: 9.5,
    height: 50,
    scale: 1,
    zIndex: 30,
    hidden: false
  },
  {
    id: 'imac',
    name: 'iMac 24"',
    x: 29,
    y: 12,
    width: 44,
    height: 76,
    scale: 1,
    zIndex: 10,
    hidden: false
  },
  {
    id: 'macbook',
    name: 'MacBook Pro',
    x: 58,
    y: 36,
    width: 36,
    height: 52,
    scale: 1,
    zIndex: 25,
    hidden: false
  }
];

export const MultiDeviceShowcase = ({
  screens,
  deviceTheme = 'dark',
  multiStyle = 'cascade',
  onSelectStyle,
  snapEnabled = true,
  setSnapEnabled
}) => {
  // Custom mode state
  const [devices, setDevices] = useState(DEFAULT_CUSTOM_DEVICES);
  const [selectedDeviceId, setSelectedDeviceId] = useState('macbook');
  const [draggingId, setDraggingId] = useState(null);
  const [activeGuides, setActiveGuides] = useState([]);
  const [isSnapActive, setIsSnapActive] = useState(snapEnabled);

  const stageRef = useRef(null);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, origX: 0, origY: 0 });

  // Sync external snap setting if provided
  useEffect(() => {
    if (setSnapEnabled !== undefined) {
      setSnapEnabled(isSnapActive);
    }
  }, [isSnapActive, setSnapEnabled]);

  // Pointer Down to start drag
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

  // Pointer Move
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

      // Calculate Magnetic Snapping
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

  // Pointer Up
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

  // Quick action helpers for selected device
  const updateSelectedDevice = (updater) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === selectedDeviceId ? { ...d, ...updater(d) } : d))
    );
  };

  const bringToFront = () => {
    setDevices((prev) => {
      const maxZ = Math.max(...prev.map((d) => d.zIndex), 10);
      return prev.map((d) => (d.id === selectedDeviceId ? { ...d, zIndex: maxZ + 1 } : d));
    });
  };

  const sendToBack = () => {
    setDevices((prev) => {
      const minZ = Math.min(...prev.map((d) => d.zIndex), 10);
      return prev.map((d) => (d.id === selectedDeviceId ? { ...d, zIndex: Math.max(1, minZ - 1) } : d));
    });
  };

  const alignAllBottom = () => {
    setDevices((prev) =>
      prev.map((d) => ({
        ...d,
        y: 88 - d.height * d.scale
      }))
    );
  };

  const alignCenterHorizontal = () => {
    setDevices((prev) =>
      prev.map((d) => ({
        ...d,
        x: 50 - (d.width * d.scale) / 2
      }))
    );
  };

  const distributeHorizontally = () => {
    const active = devices.filter((d) => !d.hidden);
    if (active.length === 0) return;
    const step = 85 / active.length;
    setDevices((prev) => {
      let idx = 0;
      return prev.map((d) => {
        if (d.hidden) return d;
        const newX = 5 + idx * step;
        idx++;
        return { ...d, x: newX };
      });
    });
  };

  const resetPositions = () => {
    setDevices(DEFAULT_CUSTOM_DEVICES);
  };

  // Render individual device frame component
  const renderDeviceFrame = (id) => {
    switch (id) {
      case 'ipad':
        return <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />;
      case 'iphone':
        return <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />;
      case 'imac':
        return <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />;
      case 'macbook':
        return <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />;
      default:
        return null;
    }
  };

  const selectedDev = devices.find((d) => d.id === selectedDeviceId);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-full max-h-full select-none overflow-hidden relative">
      
      {/* ── Custom Mode Top Quick-Action Bar (no-export) ── */}
      {multiStyle === 'custom' && (
        <div className="no-export absolute top-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-[#12121a]/90 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-full shadow-2xl text-xs">
          {/* Snap Magnet Toggle */}
          <button
            onClick={() => setIsSnapActive(!isSnapActive)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-medium transition-all ${
              isSnapActive
                ? 'bg-pink-600/30 text-pink-300 border border-pink-500/50 shadow-sm shadow-pink-500/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
            title="Toggle Smart Magnetic Snapping"
          >
            <Magnet className={`w-3.5 h-3.5 ${isSnapActive ? 'animate-pulse' : ''}`} />
            <span>Magnet {isSnapActive ? 'ON' : 'OFF'}</span>
          </button>

          <div className="w-[1px] h-4 bg-white/10 mx-1" />

          {/* Align Center X */}
          <button
            onClick={alignCenterHorizontal}
            className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-white/5 rounded-lg transition-all"
            title="Center Devices Horizontally"
          >
            <AlignHorizontalJustifyCenter className="w-3.5 h-3.5" />
          </button>

          {/* Align Ground Baseline */}
          <button
            onClick={alignAllBottom}
            className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-white/5 rounded-lg transition-all"
            title="Align All to Ground Baseline"
          >
            <AlignEndHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Distribute Horizontally */}
          <button
            onClick={distributeHorizontally}
            className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-white/5 rounded-lg transition-all"
            title="Distribute Evenly Across Width"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>

          {/* Reset Layout */}
          <button
            onClick={resetPositions}
            className="p-1.5 text-gray-400 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all"
            title="Reset to Default Positions"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── Main Showcase Stage ── */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[1080px] mx-auto transition-all duration-300"
        style={{ aspectRatio: '16/9' }}
      >
        {/* ============================================================
            1. CUSTOM FREEFORM DRAGGABLE MODE (Interactive Canvas)
           ============================================================ */}
        {multiStyle === 'custom' && (
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            {/* ── Smart Alignment Guides (no-export) ── */}
            {activeGuides.map((guide) => (
              <div key={guide.id} className="no-export pointer-events-none absolute z-40">
                {guide.type === 'vertical' ? (
                  <div
                    className="absolute top-0 bottom-0 border-l-2 border-pink-500 shadow-[0_0_10px_#ec4899] animate-pulseGlow"
                    style={{ left: `${guide.position}%` }}
                  >
                    <div className="absolute top-4 left-1.5 px-2 py-0.5 bg-pink-600/90 text-white font-mono text-[9px] rounded shadow-lg whitespace-nowrap animate-snapBadge">
                      {guide.label}
                    </div>
                  </div>
                ) : (
                  <div
                    className="absolute left-0 right-0 border-t-2 border-pink-500 shadow-[0_0_10px_#ec4899] animate-pulseGlow"
                    style={{ top: `${guide.position}%` }}
                  >
                    <div className="absolute left-4 top-1.5 px-2 py-0.5 bg-pink-600/90 text-white font-mono text-[9px] rounded shadow-lg whitespace-nowrap animate-snapBadge">
                      {guide.label}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Render all draggable devices */}
            {devices.map((dev) => {
              if (dev.hidden) return null;
              const isSelected = selectedDeviceId === dev.id;
              const isDragging = draggingId === dev.id;

              return (
                <div
                  key={dev.id}
                  onPointerDown={(e) => handlePointerDown(e, dev.id)}
                  className={`absolute transition-[box-shadow,filter] ${
                    isDragging ? 'cursor-grabbing select-none scale-[1.02]' : 'cursor-grab hover:brightness-105'
                  }`}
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
                  {/* Ground Contact Shadow */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-6px',
                      left: '10%',
                      right: '10%',
                      height: '10px',
                      background: 'radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 80%)',
                      filter: 'blur(5px)',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Device Frame Component */}
                  {renderDeviceFrame(dev.id)}

                  {/* Bounding Box & Quick Action Handle on Selected Device (no-export) */}
                  {isSelected && (
                    <div className="no-export absolute -inset-2 border-2 border-indigo-500/80 rounded-2xl pointer-events-none shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                      {/* Corner Drag Handles */}
                      <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-indigo-600 rounded-full" />
                      <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-indigo-600 rounded-full" />
                      <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-indigo-600 rounded-full" />
                      <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-indigo-600 rounded-full" />

                      {/* Device Action Pill Floating Top */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-auto flex items-center gap-1 bg-[#161622]/95 backdrop-blur-md border border-indigo-500/50 px-2 py-1 rounded-full shadow-xl text-[10px] text-white">
                        <span className="font-semibold text-indigo-300 px-1">{dev.name}</span>
                        <button
                          onClick={bringToFront}
                          className="p-1 hover:bg-white/10 rounded"
                          title="Bring to Front"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={sendToBack}
                          className="p-1 hover:bg-white/10 rounded"
                          title="Send to Back"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => updateSelectedDevice((d) => ({ scale: Math.min(1.4, d.scale + 0.05) }))}
                          className="p-1 hover:bg-white/10 rounded"
                          title="Increase Scale"
                        >
                          <Maximize2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => updateSelectedDevice((d) => ({ scale: Math.max(0.6, d.scale - 0.05) }))}
                          className="p-1 hover:bg-white/10 rounded"
                          title="Decrease Scale"
                        >
                          <Minimize2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => updateSelectedDevice(() => ({ scale: 1 }))}
                          className="p-1 hover:bg-white/10 rounded text-amber-300"
                          title="Reset Scale"
                        >
                          <RotateCcw className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ============================================================
            2. STUDIO CASCADE — Ground Baseline Aligned
           ============================================================ */}
        {multiStyle === 'cascade' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '18%' }}>
              <div
                className="absolute bottom-0 left-[5%] right-[5%]"
                style={{
                  height: '60px',
                  background: 'radial-gradient(ellipse 85% 100% at 50% 100%, rgba(120,120,180,0.12) 0%, transparent 100%)',
                  filter: 'blur(12px)'
                }}
              />
            </div>

            <div className="relative w-full h-full flex items-end justify-center gap-0">
              {/* iPad Pro */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110" style={{ width: '16.5%', marginRight: '-1%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iPhone 16 Pro */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110" style={{ width: '9.2%', marginRight: '1%', zIndex: 30 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '8px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iMac 24" */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01] hover:brightness-110" style={{ width: '42%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '20%', right: '20%', height: '12px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 80%)', filter: 'blur(6px)' }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              {/* MacBook Pro 16" */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110" style={{ width: '36%', marginLeft: '-4%', zIndex: 25 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            3. GRID HORIZON — Wide spread, all bottom-aligned
           ============================================================ */}
        {multiStyle === 'horizon' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '1%', paddingRight: '1%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8.5%', marginRight: '2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '7px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '16%', marginRight: '1%', zIndex: 15 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '9px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '40%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '20%', right: '20%', height: '11px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(6px)' }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '34%', marginLeft: '-2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '9px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            4. FLOATING 3D STAGE
           ============================================================ */}
        {multiStyle === 'floating' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '15.5%', marginRight: '-1%', zIndex: 20, transform: 'rotate(-2deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '5%', right: '5%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8.8%', marginRight: '1.5%', zIndex: 30, transform: 'rotate(1.5deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-7px', left: '5%', right: '5%', height: '8px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '41%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-10px', left: '18%', right: '18%', height: '12px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(7px)' }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '35%', marginLeft: '-3.5%', zIndex: 25, transform: 'rotate(-1.5deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '8%', right: '8%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            5. EXECUTIVE TRIO (MacBook + iPad + iPhone)
           ============================================================ */}
        {multiStyle === 'trio' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '4%', paddingRight: '4%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '20%', marginRight: '-2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '55%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '15%', right: '15%', height: '12px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(7px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.04]" style={{ width: '10.5%', marginLeft: '-1%', zIndex: 30 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '8px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Floating Style Switcher (no-export) ── */}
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
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/20'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
                title={style.desc}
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
