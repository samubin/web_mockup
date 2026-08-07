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
    <div className="flex flex-col items-center justify-center w-full h-full select-none gap-4 md:gap-5">

      {/* ── Device Stage ── */}
      <div
        className="relative w-full flex items-center justify-center"
        style={{ maxWidth: 900, width: '100%', aspectRatio: '16/9.5', minHeight: 260, maxHeight: '80vh' }}
      >
        {/* ── iMac 24" ── center back */}
        <div
          className="absolute z-10 bottom-0 transition-transform duration-300 hover:scale-[1.01]"
          style={{ left: '50%', transform: 'translateX(-50%)', width: '54%' }}
        >
          <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── MacBook Pro 16" ── right overlap */}
        <div
          className="absolute z-20 bottom-0 right-0 transition-transform duration-300 hover:scale-[1.02] hover:z-40"
          style={{ width: '44%' }}
        >
          <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPad Pro 12.9" ── left overlap */}
        <div
          className="absolute z-[25] transition-transform duration-300 hover:scale-[1.03] hover:z-40"
          style={{ bottom: '8%', left: '2%', width: '17%' }}
        >
          <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPhone 15 Pro ── front-left */}
        <div
          className="absolute z-30 transition-transform duration-300 hover:scale-[1.04] hover:z-50"
          style={{ bottom: '5%', left: '17.5%', width: '9.5%' }}
        >
          <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
        </div>
      </div>

      {/* ── Download Buttons ── */}
      {showDownloadButtons && (
        <div className="no-export flex flex-wrap items-center justify-center gap-3 flex-shrink-0 z-40">
          <button
            onClick={onDownloadDark}
            className="flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2.5 rounded-lg bg-[#273546] hover:bg-[#32455b] text-white text-xs md:text-sm font-semibold tracking-wide shadow-lg border border-[#3c4e65] transition-all transform active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4 text-gray-300" />
            <span>Download All Devices – Black</span>
          </button>

          <button
            onClick={onDownloadLight}
            className="flex items-center space-x-2 px-4 py-2 md:px-5 md:py-2.5 rounded-lg bg-[#273546] hover:bg-[#32455b] text-white text-xs md:text-sm font-semibold tracking-wide shadow-lg border border-[#3c4e65] transition-all transform active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4 text-gray-300" />
            <span>Download All Devices – White</span>
          </button>
        </div>
      )}
    </div>
  );
};
