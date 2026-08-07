import React from 'react';
import { IMacFrame, MacBookFrame, IPadFrame, IPhoneFrame } from './DeviceFrames';
import { Download } from 'lucide-react';

/**
 * MultiDeviceShowcase – Medium-sized balanced composition.
 * Devices fill a constrained max-width container, centered in canvas.
 */
export const MultiDeviceShowcase = ({
  screens,
  deviceTheme = 'dark',
  onDownloadDark,
  onDownloadLight,
  showDownloadButtons = true
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-full max-h-full select-none gap-3 md:gap-4 p-2 overflow-hidden">

      {/* ── Device Stage ── */}
      <div
        className="relative w-full h-full max-w-[850px] max-h-full flex items-center justify-center mx-auto"
        style={{ aspectRatio: '16/9.5' }}
      >
        {/* ── iMac 24" ── center back */}
        <div
          className="absolute z-10 transition-transform duration-300 hover:scale-[1.01]"
          style={{ left: '50%', transform: 'translateX(-50%)', width: '52%', bottom: '4%' }}
        >
          <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── MacBook Pro 16" ── right overlap */}
        <div
          className="absolute z-20 transition-transform duration-300 hover:scale-[1.02] hover:z-40"
          style={{ width: '42%', right: '2%', bottom: '0%' }}
        >
          <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPad Pro 12.9" ── left overlap */}
        <div
          className="absolute z-[25] transition-transform duration-300 hover:scale-[1.03] hover:z-40"
          style={{ width: '16.5%', left: '4%', bottom: '7%' }}
        >
          <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPhone 15 Pro ── front-left */}
        <div
          className="absolute z-30 transition-transform duration-300 hover:scale-[1.04] hover:z-50"
          style={{ width: '9.2%', left: '19.5%', bottom: '3.5%' }}
        >
          <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
        </div>
      </div>

      {/* ── Download Buttons ── */}
      {showDownloadButtons && (
        <div className="no-export flex flex-wrap items-center justify-center gap-3 flex-shrink-0 z-40">
          <button
            onClick={onDownloadDark}
            className="flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2 rounded-lg bg-[#273546] hover:bg-[#32455b] text-white text-xs md:text-xs font-semibold tracking-wide shadow-lg border border-[#3c4e65] transition-all transform active:scale-95 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-gray-300" />
            <span>Download All Devices – Black</span>
          </button>

          <button
            onClick={onDownloadLight}
            className="flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2 rounded-lg bg-[#273546] hover:bg-[#32455b] text-white text-xs md:text-xs font-semibold tracking-wide shadow-lg border border-[#3c4e65] transition-all transform active:scale-95 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-gray-300" />
            <span>Download All Devices – White</span>
          </button>
        </div>
      )}
    </div>
  );
};
