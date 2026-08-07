import React, { useState, useEffect, useMemo } from 'react';

/**
 * Smart SVG Image Component with auto-fallback and retry
 */
export const SmartSvgImage = ({
  src,
  x,
  y,
  width,
  height,
  clipPath,
  preserveAspectRatio = 'xMidYMin slice',
  fallbackColor = '#0b0b0e'
}) => {
  const candidateUrls = useMemo(() => {
    if (!src) return [];
    if (Array.isArray(src)) return src.filter(Boolean);
    return [src];
  }, [src]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setHasLoaded(false);
    setHasFailed(false);
  }, [candidateUrls]);

  const activeSrc = candidateUrls[currentIndex];

  useEffect(() => {
    if (!activeSrc) return;
    let isCancelled = false;

    const img = new Image();
    img.onload = () => {
      if (!isCancelled) {
        setHasLoaded(true);
      }
    };
    img.onerror = () => {
      if (!isCancelled) {
        if (currentIndex < candidateUrls.length - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setHasFailed(true);
        }
      }
    };
    img.src = activeSrc;

    return () => {
      isCancelled = true;
    };
  }, [activeSrc, currentIndex, candidateUrls]);

  if (!activeSrc || hasFailed) {
    return (
      <g>
        <rect x={x} y={y} width={width} height={height} clipPath={clipPath} fill={fallbackColor} />
        <text
          x={x + width / 2}
          y={y + height / 2 - 8}
          fill="#94a3b8"
          fontSize="12"
          fontWeight="500"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          Preview Unavailable
        </text>
        <text
          x={x + width / 2}
          y={y + height / 2 + 12}
          fill="#64748b"
          fontSize="9"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          Try manual image upload
        </text>
      </g>
    );
  }

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} clipPath={clipPath} fill={fallbackColor} />
      <image
        href={activeSrc}
        x={x}
        y={y}
        width={width}
        height={height}
        clipPath={clipPath}
        preserveAspectRatio={preserveAspectRatio}
        style={{
          opacity: hasLoaded ? 1 : 0.2,
          transition: 'opacity 0.4s ease-in-out'
        }}
      />
    </g>
  );
};

export const SmartHtmlImage = ({ src, alt = 'Browser View', className = '' }) => {
  const candidateUrls = useMemo(() => {
    if (!src) return [];
    if (Array.isArray(src)) return src.filter(Boolean);
    return [src];
  }, [src]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setHasLoaded(false);
    setHasFailed(false);
  }, [candidateUrls]);

  const activeSrc = candidateUrls[currentIndex];

  const handleError = () => {
    if (currentIndex < candidateUrls.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setHasFailed(true);
    }
  };

  if (!activeSrc || hasFailed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#111116] text-gray-400 p-6 text-center">
        <p className="text-xs font-semibold text-gray-300 mb-1">Preview Unavailable</p>
        <p className="text-[11px] text-gray-500">Could not load website screenshot.</p>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      onError={handleError}
      onLoad={() => setHasLoaded(true)}
      className={`${className} transition-opacity duration-300 ${hasLoaded ? 'opacity-100' : 'opacity-20'}`}
    />
  );
};

/* ─────────────────────────────────────────────
   iPhone 15 Pro  (393 × 852 logical pixels)
   ───────────────────────────────────────────── */
export const IPhoneFrame = ({ imageSrc, theme = 'dark', className = '' }) => {
  const W = 290;   // outer frame width
  const H = 590;   // outer frame height
  const R = 45;    // outer corner radius
  const bw = 13;   // total bezel = titanium (8) + inner black (5)
  const iR = 36;   // inner screen corner radius

  // screen rectangle - fully inside the frame
  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  // Dynamic Island centered horizontally
  const diW = 110, diH = 33, diR = 18;
  const diX = W / 2 - diW / 2;
  const diY = sy + 12;

  const frameFill = theme === 'dark'
    ? 'url(#titaniumDark)'
    : 'url(#titaniumLight)';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.75))' }}
      >
        <defs>
          <linearGradient id="titaniumDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5a5a62" />
            <stop offset="20%" stopColor="#72727a" />
            <stop offset="45%" stopColor="#3e3e44" />
            <stop offset="70%" stopColor="#65656d" />
            <stop offset="100%" stopColor="#48484f" />
          </linearGradient>
          <linearGradient id="titaniumLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d0d0d8" />
            <stop offset="25%" stopColor="#ebebf0" />
            <stop offset="50%" stopColor="#b8b8c0" />
            <stop offset="75%" stopColor="#dededc" />
            <stop offset="100%" stopColor="#c8c8cf" />
          </linearGradient>
          <linearGradient id="screenGlare" x1="0%" y1="0%" x2="60%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <clipPath id="iphoneScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} />
          </clipPath>
        </defs>

        {/* Outer titanium body */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill={frameFill} />

        {/* Thin highlight edge on top-left */}
        <rect x={0.5} y={0.5} width={W - 1} height={H - 1} rx={R - 0.5} ry={R - 0.5}
          fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

        {/* Side buttons (left) */}
        <rect x={-3} y={120} width={4} height={30} rx={2} fill={theme === 'dark' ? '#4a4a52' : '#c0c0c8'}
          style={{ filter: 'drop-shadow(-1px 0 3px rgba(0,0,0,0.5))' }} />
        <rect x={-3} y={175} width={4} height={60} rx={2} fill={theme === 'dark' ? '#4a4a52' : '#c0c0c8'}
          style={{ filter: 'drop-shadow(-1px 0 3px rgba(0,0,0,0.5))' }} />
        <rect x={-3} y={250} width={4} height={60} rx={2} fill={theme === 'dark' ? '#4a4a52' : '#c0c0c8'}
          style={{ filter: 'drop-shadow(-1px 0 3px rgba(0,0,0,0.5))' }} />

        {/* Side button (right) */}
        <rect x={W - 1} y={200} width={4} height={90} rx={2} fill={theme === 'dark' ? '#4a4a52' : '#c0c0c8'}
          style={{ filter: 'drop-shadow(1px 0 3px rgba(0,0,0,0.5))' }} />

        {/* Bottom USB-C port */}
        <rect x={W / 2 - 22} y={H - 10} width={44} height={7} rx={3.5}
          fill={theme === 'dark' ? '#1a1a1e' : '#888'} />
        {/* Bottom speaker grilles (dots) */}
        {[-30, -20, -10, -2, 8, 18, 28].map((offset, i) => (
          <circle key={i} cx={W / 2 + offset - 8} cy={H - 6} r={1.5}
            fill={theme === 'dark' ? '#222' : '#999'} />
        ))}
        {[-30, -20, -10, -2, 8, 18, 28].map((offset, i) => (
          <circle key={`r${i}`} cx={W / 2 + offset + 16} cy={H - 6} r={1.5}
            fill={theme === 'dark' ? '#222' : '#999'} />
        ))}

        {/* Inner black bezel */}
        <rect x={bw - 3} y={bw - 3} width={W - (bw - 3) * 2} height={H - (bw - 3) * 2}
          rx={iR + 2} ry={iR + 2} fill="#0a0a0a" />

        {/* Screen background */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} fill="#000" />

        {/* Screen image content */}
        <SmartSvgImage
          src={imageSrc}
          x={sx} y={sy}
          width={sw} height={sh}
          clipPath="url(#iphoneScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Glass glare overlay */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR}
          fill="url(#screenGlare)" />

        {/* Dynamic Island */}
        <rect x={diX} y={diY} width={diW} height={diH} rx={diR} ry={diR} fill="#000" />
        <circle cx={diX + diW - 20} cy={diY + diH / 2} r={6}
          fill="#0d0d0d" stroke="#1a1a1a" strokeWidth="1" />
        <circle cx={diX + diW - 20} cy={diY + diH / 2} r={3} fill="#111" />
        <circle cx={diX + diW - 21} cy={diY + diH / 2 - 1} r={1} fill="rgba(60,80,180,0.6)" />

        {/* Home indicator bar */}
        <rect x={W / 2 - 55} y={H - bw - 10} width={110} height={4} rx={2}
          fill="rgba(255,255,255,0.85)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────
   MacBook Pro 16"
   ───────────────────────────────────────────── */
export const MacBookFrame = ({ imageSrc, theme = 'dark', className = '' }) => {
  const LW = 700;    // lid width
  const LH = 420;    // lid height
  const LR = 12;     // lid corner radius
  const LB = 14;     // lid bezel thickness
  const BW = LW + 80; // base/keyboard width
  const BH = 22;     // base height
  const BR = 10;     // base corner radius

  const bodyColor = theme === 'dark' ? '#1c1c1e' : '#dededc';
  const hingeColor = theme === 'dark' ? '#111' : '#aaa';
  const scrColor = theme === 'dark' ? '#0d0d0d' : '#0d0d0d';
  const hiLight = theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.7)';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${BW} ${LH + BH + 2}`} width="100%" height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 35px 70px rgba(0,0,0,0.7))' }}
      >
        <defs>
          <linearGradient id="mbLidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#2a2a2c' : '#f0f0ee'} />
            <stop offset="100%" stopColor={bodyColor} />
          </linearGradient>
          <linearGradient id="mbBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#2c2c2e' : '#e8e8e6'} />
            <stop offset="100%" stopColor={theme === 'dark' ? '#1a1a1c' : '#d4d4d2'} />
          </linearGradient>
          <clipPath id="mbScreenClip">
            <rect x={BW / 2 - LW / 2 + LB} y={LB}
              width={LW - LB * 2} height={LH - LB}
              rx={6} ry={6} />
          </clipPath>
          <linearGradient id="mbGlare" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Lid */}
        <rect x={BW / 2 - LW / 2} y={0} width={LW} height={LH} rx={LR} ry={LR} fill="url(#mbLidGrad)" />
        <rect x={BW / 2 - LW / 2 + 0.5} y={0.5} width={LW - 1} height={LH - 1}
          rx={LR - 0.5} ry={LR - 0.5} fill="none" stroke={hiLight} strokeWidth="1" />

        {/* Rubber gasket */}
        <rect x={BW / 2 - LW / 2 + LB - 3} y={LB - 3}
          width={LW - (LB - 3) * 2} height={LH - LB + 3}
          rx={9} ry={9} fill="#080808" />

        {/* Screen area */}
        <rect x={BW / 2 - LW / 2 + LB} y={LB}
          width={LW - LB * 2} height={LH - LB}
          rx={6} ry={6} fill={scrColor} />

        {/* Screen image */}
        <SmartSvgImage
          src={imageSrc}
          x={BW / 2 - LW / 2 + LB}
          y={LB}
          width={LW - LB * 2}
          height={LH - LB}
          clipPath="url(#mbScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Glare */}
        <rect x={BW / 2 - LW / 2 + LB} y={LB}
          width={LW - LB * 2} height={LH - LB}
          rx={6} ry={6} fill="url(#mbGlare)" />

        {/* Notch */}
        <rect x={BW / 2 - 60} y={0} width={120} height={LB + 2} fill={bodyColor} />
        <rect x={BW / 2 - 55} y={0} width={110} height={LB + 4} fill="#080808" />
        <circle cx={BW / 2} cy={(LB + 2) / 2} r={4} fill="#111" stroke="#1a1a1a" strokeWidth="0.5" />
        <circle cx={BW / 2} cy={(LB + 2) / 2} r={2} fill="#0d0d0d" />
        <circle cx={BW / 2 - 0.8} cy={(LB + 2) / 2 - 0.8} r={0.8} fill="rgba(60,80,180,0.5)" />

        {/* Hinge */}
        <rect x={BW / 2 - LW / 2 + 5} y={LH} width={LW - 10} height={3} fill={hingeColor} />

        {/* Keyboard base */}
        <rect x={0} y={LH + 3} width={BW} height={BH} rx={BR} ry={BR} fill="url(#mbBaseGrad)" />
        <rect x={0.5} y={LH + 3.5} width={BW - 1} height={BH - 1}
          rx={BR - 0.5} ry={BR - 0.5} fill="none" stroke={hiLight} strokeWidth="1" />
        <rect x={BW / 2 - 80} y={LH + 6} width={160} height={10}
          rx={4} fill={theme === 'dark' ? '#111' : '#ccc'} opacity="0.6" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────
   iMac 24"
   ───────────────────────────────────────────── */
export const IMacFrame = ({ imageSrc, theme = 'dark', className = '' }) => {
  const W = 700;   // total width
  const DH = 440;  // display height
  const chin = 40; // chin below screen
  const bw = 10;   // bezel
  const R = 16;    // outer radius
  const sR = 8;    // screen radius

  const bodyColor = theme === 'dark' ? '#1c1c1e' : '#f5f5f7';
  const chinColor = theme === 'dark' ? '#242426' : '#f0f0f0';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${DH + chin + 80}`} width="100%" height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.6))' }}
      >
        <defs>
          <linearGradient id="imacBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#2a2a2c' : '#ffffff'} />
            <stop offset="100%" stopColor={bodyColor} />
          </linearGradient>
          <linearGradient id="imacStandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#2a2a2c' : '#d0d0ce'} />
            <stop offset="50%" stopColor={theme === 'dark' ? '#4a4a4c' : '#e8e8e6'} />
            <stop offset="100%" stopColor={theme === 'dark' ? '#2a2a2c' : '#d0d0ce'} />
          </linearGradient>
          <clipPath id="imacScreenClip">
            <rect x={bw} y={bw} width={W - bw * 2} height={DH - bw} rx={sR} ry={sR} />
          </clipPath>
          <linearGradient id="imacGlare" x1="0%" y1="0%" x2="40%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Display body */}
        <rect x={0} y={0} width={W} height={DH + chin} rx={R} ry={R} fill="url(#imacBodyGrad)" />
        <rect x={0.5} y={0.5} width={W - 1} height={DH + chin - 1} rx={R - 0.5} ry={R - 0.5}
          fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Screen bezel area */}
        <rect x={bw - 2} y={bw - 2} width={W - (bw - 2) * 2} height={DH - bw + 2}
          rx={sR + 2} ry={sR + 2} fill="#050505" />

        {/* Screen */}
        <rect x={bw} y={bw} width={W - bw * 2} height={DH - bw} rx={sR} ry={sR} fill="#000" />

        {/* Screen image */}
        <SmartSvgImage
          src={imageSrc}
          x={bw} y={bw}
          width={W - bw * 2} height={DH - bw}
          clipPath="url(#imacScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Glare */}
        <rect x={bw} y={bw} width={W - bw * 2} height={DH - bw} rx={sR} ry={sR} fill="url(#imacGlare)" />

        {/* Chin area */}
        <rect x={0} y={DH} width={W} height={chin} fill={chinColor} />

        {/* Camera */}
        <circle cx={W / 2} cy={bw / 2 + 1} r={4} fill="#111" stroke="#1a1a1a" strokeWidth="0.5" />
        <circle cx={W / 2} cy={bw / 2 + 1} r={2} fill="#0a0a0a" />
        <circle cx={W / 2 - 0.8} cy={bw / 2} r={0.8} fill="rgba(60,80,180,0.5)" />

        {/* Stand neck */}
        <path
          d={`M ${W / 2 - 22} ${DH + chin} L ${W / 2 + 22} ${DH + chin} L ${W / 2 + 40} ${DH + chin + 55} L ${W / 2 - 40} ${DH + chin + 55} Z`}
          fill="url(#imacStandGrad)"
        />
        <line x1={W / 2} y1={DH + chin + 2} x2={W / 2} y2={DH + chin + 52}
          stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Stand base */}
        <rect x={W / 2 - 100} y={DH + chin + 55} width={200} height={10} rx={5} fill="url(#imacStandGrad)" />
        <rect x={W / 2 - 100} y={DH + chin + 55} width={200} height={10} rx={5}
          fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <ellipse cx={W / 2} cy={DH + chin + 70} rx={110} ry={6} fill="rgba(0,0,0,0.3)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────
   iPad Pro 12.9"
   ───────────────────────────────────────────── */
export const IPadFrame = ({ imageSrc, theme = 'dark', className = '' }) => {
  const W = 300;
  const H = 415;
  const R = 20;
  const bw = 12;

  const bodyColor = theme === 'dark' ? '#1c1c1e' : '#f5f5f7';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.7))' }}
      >
        <defs>
          <linearGradient id="ipadBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#2a2a2c' : '#ffffff'} />
            <stop offset="100%" stopColor={bodyColor} />
          </linearGradient>
          <clipPath id="ipadScreenClip">
            <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={12} ry={12} />
          </clipPath>
          <linearGradient id="ipadGlare" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Body */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill="url(#ipadBodyGrad)" />
        <rect x={0.5} y={0.5} width={W - 1} height={H - 1} rx={R - 0.5} ry={R - 0.5}
          fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

        {/* Inner bezel */}
        <rect x={bw - 3} y={bw - 3} width={W - (bw - 3) * 2} height={H - (bw - 3) * 2}
          rx={14} ry={14} fill="#080808" />

        {/* Screen */}
        <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={12} ry={12} fill="#000" />

        {/* Screen image */}
        <SmartSvgImage
          src={imageSrc}
          x={bw} y={bw}
          width={W - bw * 2}
          height={H - bw * 2}
          clipPath="url(#ipadScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Glare */}
        <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={12} ry={12} fill="url(#ipadGlare)" />

        {/* Camera */}
        <circle cx={bw / 2} cy={H / 2} r={4} fill="#111" />
        <circle cx={bw / 2} cy={H / 2} r={2} fill="#0a0a0a" />
        <circle cx={bw / 2 - 0.5} cy={H / 2 - 0.5} r={0.7} fill="rgba(60,80,180,0.5)" />

        {/* Apple Pencil groove */}
        <rect x={W - 4} y={H / 2 - 55} width={4} height={110} rx={2}
          fill={theme === 'dark' ? '#2a2a2c' : '#e0e0de'} />
        <rect x={W - 4} y={H / 2 - 55} width={1} height={110} rx={0.5} fill="rgba(255,255,255,0.15)" />

        {/* Volume buttons */}
        <rect x={-3} y={H / 2 - 40} width={4} height={35} rx={2} fill={theme === 'dark' ? '#3a3a3c' : '#c8c8c6'} />
        <rect x={-3} y={H / 2 + 10} width={4} height={35} rx={2} fill={theme === 'dark' ? '#3a3a3c' : '#c8c8c6'} />

        {/* Power button */}
        <rect x={W / 2 - 20} y={-3} width={40} height={4} rx={2} fill={theme === 'dark' ? '#3a3a3c' : '#c8c8c6'} />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Safari / macOS Browser Window Frame
   ───────────────────────────────────────────── */
export const SafariWindowFrame = ({ imageSrc, url = 'https://example.com', theme = 'dark', className = '' }) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative rounded-xl overflow-hidden select-none transition-all ${
        isDark
          ? 'bg-[#1c1c1e] border border-[#333] text-gray-200'
          : 'bg-[#f5f5f7] border border-[#d1d1d6] text-gray-800'
      } ${className}`}
      style={{
        boxShadow: isDark
          ? '0 30px 60px -15px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.05)'
          : '0 30px 60px -15px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.8)',
      }}
    >
      {/* Title bar */}
      <div className={`px-4 py-2.5 flex items-center justify-between border-b ${isDark ? 'border-[#2c2c2e]' : 'border-[#e5e5ea]'}`}>
        <div className="flex items-center space-x-1.5 w-20">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
        </div>

        <div className={`flex-1 max-w-sm mx-4 px-3 py-1 rounded-md text-xs flex items-center justify-center space-x-2 ${
          isDark ? 'bg-[#2c2c2e] text-gray-400 border border-[#3a3a3c]' : 'bg-white text-gray-500 border border-[#d1d1d6]'
        }`}>
          <svg className="w-3 h-3 opacity-60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="truncate">{url}</span>
        </div>

        <div className="w-20" />
      </div>

      {/* Content */}
      <div className="relative overflow-hidden bg-white" style={{ aspectRatio: '16/10' }}>
        <SmartHtmlImage src={imageSrc} alt="Browser View" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
};

