import React from 'react';
import { IMacFrame, MacBookFrame, IPadFrame, IPhoneFrame } from './DeviceFrames';
import { Download } from 'lucide-react';

/**
 * MultiDeviceShowcase – Medium-sized balanced composition.
 * Devices fill a constrained max-width container, centered in canvas.
 */
export const MultiDeviceShowcase = ({
  screens,
  deviceTheme = 'dark'
}) => {
  return (
    <div className="flex items-center justify-center w-full h-full max-w-full max-h-full select-none p-2 overflow-hidden">
      {/* ── Device Stage ── */}
      <div
        className="relative w-full h-full max-w-[850px] max-h-full flex items-center justify-center mx-auto"
        style={{ aspectRatio: '16/9.5' }}
      >
        {/* ── iMac 24" ── center back */}
        <div
          className="absolute z-10 transition-transform duration-300 hover:scale-[1.01]"
          style={{ left: '50%', top: '48%', transform: 'translate(-50%, -50%)', width: '52%' }}
        >
          <IMacFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── MacBook Pro 16" ── right overlap */}
        <div
          className="absolute z-20 transition-transform duration-300 hover:scale-[1.02] hover:z-40"
          style={{ width: '42%', right: '2%', bottom: '2%' }}
        >
          <MacBookFrame imageSrc={screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPad Pro 12.9" ── left overlap */}
        <div
          className="absolute z-[25] transition-transform duration-300 hover:scale-[1.03] hover:z-40"
          style={{ width: '16.5%', left: '4%', bottom: '9%' }}
        >
          <IPadFrame imageSrc={screens?.tablet || screens?.desktop} theme={deviceTheme} />
        </div>

        {/* ── iPhone 15 Pro ── front-left */}
        <div
          className="absolute z-30 transition-transform duration-300 hover:scale-[1.04] hover:z-50"
          style={{ width: '9.2%', left: '19.5%', bottom: '5.5%' }}
        >
          <IPhoneFrame imageSrc={screens?.mobile || screens?.desktop} theme={deviceTheme} />
        </div>
      </div>
    </div>
  );
};
