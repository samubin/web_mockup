import React from 'react';
import { IMacFrame, MacBookFrame, IPadFrame, IPhoneFrame } from './DeviceFrames';
import { LayoutGrid, Layers, Sparkles, Monitor } from 'lucide-react';

export const MULTI_LAYOUT_STYLES = [
  { id: 'cascade', name: 'Studio Cascade', desc: 'All devices on same surface plane', icon: Layers },
  { id: 'horizon', name: 'Grid Horizon', desc: 'Clean side-by-side spread', icon: LayoutGrid },
  { id: 'floating', name: 'Floating 3D Stage', desc: 'Elevated hovering perspective', icon: Sparkles },
  { id: 'trio', name: 'Executive Trio', desc: 'MacBook + iPad + iPhone', icon: Monitor }
];

/**
 * MultiDeviceShowcase – Premium multi-device compositions.
 *
 * KEY PRINCIPLE: All devices share the SAME ground baseline.
 * Every device's bottom edge sits on the same invisible surface line.
 * Sizes scale realistically: iMac > MacBook > iPad > iPhone.
 * A subtle ground reflection/shadow below creates the surface illusion.
 */
export const MultiDeviceShowcase = ({
  screens,
  deviceTheme = 'dark',
  multiStyle = 'cascade',
  onSelectStyle
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-full max-h-full select-none overflow-hidden relative">

      {/* ── Device Stage ── */}
      <div
        className="relative w-full max-w-[1080px] mx-auto transition-all duration-500"
        style={{ aspectRatio: '16/9' }}
      >

        {/* ============================================================
            STUDIO CASCADE — All devices share a common ground baseline.
            Devices are positioned bottom-aligned using absolute bottom: 0.
            Heights differ naturally by device type (iMac tallest → iPhone shortest).
            A soft ground shadow/glow ties everything to the same surface.
           ============================================================ */}
        {multiStyle === 'cascade' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>

            {/* ── Shared Ground Glow (surface illusion, no-export hidden for clean PNG) ── */}
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none"
              style={{ height: '18%' }}
            >
              {/* Wide ambient ground reflection */}
              <div
                className="absolute bottom-0 left-[5%] right-[5%]"
                style={{
                  height: '60px',
                  background: 'radial-gradient(ellipse 85% 100% at 50% 100%, rgba(120,120,180,0.12) 0%, transparent 100%)',
                  filter: 'blur(12px)',
                }}
              />
            </div>

            {/* Inner group: all 4 devices bottom-aligned */}
            <div className="relative w-full h-full flex items-end justify-center gap-0">

              {/* ── iPad Pro 12.9" ── Leftmost, upright portrait ── */}
              <div
                className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110"
                style={{ width: '16.5%', marginRight: '-1%', zIndex: 20 }}
              >
                {/* Device shadow on ground */}
                <div style={{
                  position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px',
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)',
                  filter: 'blur(5px)',
                }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* ── iPhone 15 Pro ── Left-center, tallest proportionally ── */}
              <div
                className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110"
                style={{ width: '9%', marginRight: '1%', zIndex: 30 }}
              >
                <div style={{
                  position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '8px',
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)',
                  filter: 'blur(4px)',
                }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* ── iMac 24" ── Center back, dominant anchor ── */}
              <div
                className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01] hover:brightness-110"
                style={{ width: '42%', zIndex: 10 }}
              >
                <div style={{
                  position: 'absolute', bottom: '-6px', left: '20%', right: '20%', height: '12px',
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 80%)',
                  filter: 'blur(6px)',
                }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              {/* ── MacBook Pro 16" ── Right side, lid-open laptop ── */}
              <div
                className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02] hover:brightness-110"
                style={{ width: '36%', marginLeft: '-4%', zIndex: 25 }}
              >
                <div style={{
                  position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px',
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)',
                  filter: 'blur(5px)',
                }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

            </div>
          </div>
        )}

        {/* ============================================================
            GRID HORIZON — Wide spread, all bottom-aligned
           ============================================================ */}
        {multiStyle === 'horizon' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '1%', paddingRight: '1%' }}>
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none"
              style={{ height: '15%' }}
            >
              <div
                className="absolute bottom-0 left-[5%] right-[5%]"
                style={{
                  height: '50px',
                  background: 'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(100,100,160,0.10) 0%, transparent 100%)',
                  filter: 'blur(10px)',
                }}
              />
            </div>

            <div className="relative w-full h-full flex items-end justify-center gap-0">
              {/* iPhone Left */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8%', marginRight: '2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '7px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iPad */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '16%', marginRight: '1%', zIndex: 15 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '9px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iMac Center */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '40%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '20%', right: '20%', height: '11px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(6px)' }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              {/* MacBook Right */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '34%', marginLeft: '-2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '9px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            FLOATING 3D STAGE — slight rotational angles, same ground
           ============================================================ */}
        {multiStyle === 'floating' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '8%', paddingLeft: '2%', paddingRight: '2%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              {/* iPad with slight tilt */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '15.5%', marginRight: '-1%', zIndex: 20, transform: 'rotate(-2deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '5%', right: '5%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iPhone slight tilt */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '8.5%', marginRight: '1.5%', zIndex: 30, transform: 'rotate(1.5deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-7px', left: '5%', right: '5%', height: '8px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iMac center, straight */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '41%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-10px', left: '18%', right: '18%', height: '12px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(7px)' }} />
                <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              {/* MacBook slight tilt right */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.02]" style={{ width: '35%', marginLeft: '-3.5%', zIndex: 25, transform: 'rotate(-1.5deg)', transformOrigin: 'bottom center' }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '8%', right: '8%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            EXECUTIVE TRIO — 3 devices, same ground baseline
           ============================================================ */}
        {multiStyle === 'trio' && (
          <div className="absolute inset-0 flex items-end justify-center" style={{ paddingBottom: '9%', paddingLeft: '4%', paddingRight: '4%' }}>
            <div className="relative w-full h-full flex items-end justify-center gap-0">
              {/* iPad Left */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.03]" style={{ width: '20%', marginRight: '-2%', zIndex: 20 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '10px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(5px)' }} />
                <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
              </div>

              {/* MacBook Center Dominant */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.01]" style={{ width: '55%', zIndex: 10 }}>
                <div style={{ position: 'absolute', bottom: '-8px', left: '15%', right: '15%', height: '12px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 80%)', filter: 'blur(7px)' }} />
                <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
              </div>

              {/* iPhone Right */}
              <div className="relative flex-shrink-0 transition-all duration-500 hover:scale-[1.04]" style={{ width: '10%', marginLeft: '-1%', zIndex: 30 }}>
                <div style={{ position: 'absolute', bottom: '-6px', left: '10%', right: '10%', height: '8px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)', filter: 'blur(4px)' }} />
                <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ── Floating Style Switcher (no-export: hidden in PNG) ── */}
      {onSelectStyle && (
        <div className="no-export absolute bottom-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-[#121218]/85 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl">
          {MULTI_LAYOUT_STYLES.map((style) => {
            const Icon = style.icon;
            const isActive = multiStyle === style.id;
            return (
              <button
                key={style.id}
                onClick={() => onSelectStyle(style.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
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
