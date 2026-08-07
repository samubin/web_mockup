import React from 'react';
import { IMacFrame, MacBookFrame, IPadFrame, IPhoneFrame } from './DeviceFrames';
import { LayoutGrid, Layers, Sparkles, Monitor } from 'lucide-react';

export const MULTI_LAYOUT_STYLES = [
  { id: 'cascade', name: 'Studio Cascade', desc: 'Balanced 4-device hero arrangement', icon: Layers },
  { id: 'horizon', name: 'Grid Horizon', desc: 'Clean side-by-side ecosystem spread', icon: LayoutGrid },
  { id: 'floating', name: 'Floating 3D Stage', desc: 'Elevated hovering perspective', icon: Sparkles },
  { id: 'trio', name: 'Executive Trio', desc: 'MacBook + iPad + iPhone Focus', icon: Monitor }
];

/**
 * MultiDeviceShowcase – Premium multi-device compositions.
 * Fills canvas workspace proportionally with clear screen legibility and zero clutter.
 */
export const MultiDeviceShowcase = ({
  screens,
  deviceTheme = 'dark',
  multiStyle = 'cascade',
  onSelectStyle
}) => {
  const isCascade = multiStyle === 'cascade';
  const isHorizon = multiStyle === 'horizon';
  const isFloating = multiStyle === 'floating';
  const isTrio = multiStyle === 'trio';

  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-full max-h-full select-none p-1 md:p-3 overflow-hidden relative">
      
      {/* ── Device Stage ── */}
      <div
        className="relative w-full h-full max-w-[1050px] max-h-full flex items-center justify-center mx-auto transition-all duration-500"
        style={{ aspectRatio: '16/9.5' }}
      >
        {/* ========================================================
            1. STUDIO CASCADE (Default Hero Composition)
           ======================================================== */}
        {isCascade && (
          <>
            {/* ── iMac 24" ── Center top anchor */}
            <div
              className="absolute z-10 transition-all duration-500 hover:scale-[1.015] hover:z-40 drop-shadow-2xl"
              style={{ left: '50%', top: '34%', transform: 'translate(-50%, -50%)', width: '58%' }}
            >
              <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── MacBook Pro 16" ── Right side overlap */}
            <div
              className="absolute z-20 transition-all duration-500 hover:scale-[1.02] hover:z-40 drop-shadow-2xl"
              style={{ width: '45%', right: '1%', bottom: '3%' }}
            >
              <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPad Pro 12.9" ── Left side balance */}
            <div
              className="absolute z-[25] transition-all duration-500 hover:scale-[1.03] hover:z-40 drop-shadow-2xl"
              style={{ width: '23.5%', left: '2%', bottom: '4%' }}
            >
              <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPhone 15 Pro ── Front hero phone */}
            <div
              className="absolute z-30 transition-all duration-500 hover:scale-[1.04] hover:z-50 drop-shadow-2xl"
              style={{ width: '13.5%', left: '20%', bottom: '1%' }}
            >
              <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
            </div>
          </>
        )}

        {/* ========================================================
            2. GRID HORIZON (Side-by-Side Spread)
           ======================================================== */}
        {isHorizon && (
          <>
            {/* ── iPad Pro ── Left */}
            <div
              className="absolute z-10 transition-all duration-500 hover:scale-[1.03] hover:z-40"
              style={{ width: '21%', left: '1%', bottom: '8%' }}
            >
              <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iMac 24" ── Center-Left */}
            <div
              className="absolute z-15 transition-all duration-500 hover:scale-[1.02] hover:z-40"
              style={{ width: '48%', left: '36%', top: '38%', transform: 'translate(-50%, -50%)' }}
            >
              <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── MacBook Pro ── Center-Right */}
            <div
              className="absolute z-20 transition-all duration-500 hover:scale-[1.02] hover:z-40"
              style={{ width: '42%', right: '14%', bottom: '5%' }}
            >
              <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPhone 15 Pro ── Right */}
            <div
              className="absolute z-25 transition-all duration-500 hover:scale-[1.04] hover:z-50"
              style={{ width: '13.5%', right: '2%', bottom: '6%' }}
            >
              <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
            </div>
          </>
        )}

        {/* ========================================================
            3. FLOATING 3D STAGE (Elevated Hovering Perspective)
           ======================================================== */}
        {isFloating && (
          <>
            {/* ── iMac 24" ── Center Floating */}
            <div
              className="absolute z-10 transition-all duration-500 hover:scale-[1.02]"
              style={{ left: '50%', top: '30%', transform: 'translate(-50%, -50%)', width: '55%' }}
            >
              <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── MacBook Pro ── Right Elevated */}
            <div
              className="absolute z-20 transition-all duration-500 hover:scale-[1.03]"
              style={{ width: '45%', right: '2%', bottom: '12%', transform: 'rotate(-2deg)' }}
            >
              <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPad Pro ── Left Elevated */}
            <div
              className="absolute z-[25] transition-all duration-500 hover:scale-[1.03]"
              style={{ width: '23%', left: '3%', bottom: '14%', transform: 'rotate(3deg)' }}
            >
              <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPhone 15 Pro ── Front Center Floating */}
            <div
              className="absolute z-30 transition-all duration-500 hover:scale-[1.05]"
              style={{ width: '13.5%', left: '24%', bottom: '3%', transform: 'rotate(-1deg)' }}
            >
              <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
            </div>
          </>
        )}

        {/* ========================================================
            4. EXECUTIVE TRIO (MacBook + iPad + iPhone)
           ======================================================== */}
        {isTrio && (
          <>
            {/* ── MacBook Pro 16" ── Center Hero */}
            <div
              className="absolute z-10 transition-all duration-500 hover:scale-[1.02]"
              style={{ width: '64%', left: '50%', top: '44%', transform: 'translate(-50%, -50%)' }}
            >
              <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPad Pro 12.9" ── Left Front */}
            <div
              className="absolute z-20 transition-all duration-500 hover:scale-[1.03]"
              style={{ width: '27%', left: '4%', bottom: '5%' }}
            >
              <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
            </div>

            {/* ── iPhone 15 Pro ── Right Front */}
            <div
              className="absolute z-30 transition-all duration-500 hover:scale-[1.04]"
              style={{ width: '15.5%', right: '7%', bottom: '3%' }}
            >
              <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
            </div>
          </>
        )}
      </div>

      {/* ── Floating Style Switcher (No Export) ── */}
      {onSelectStyle && (
        <div className="no-export absolute bottom-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-[#121218]/85 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl transition-all hover:bg-[#121218]">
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
