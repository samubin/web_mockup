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
      if (!isCancelled) setHasLoaded(true);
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

/* ─────────────────────────────────────────────────────────────────────────────
   1. MacBook Pro 16" (M4 Max) - Clean Liquid Retina XDR & Seamless macOS Menu Bar
   ───────────────────────────────────────────────────────────────────────────── */
export const MacBookProFrame = ({
  imageSrc,
  finish = 'spaceblack', // 'spaceblack', 'silver', 'midnight'
  showMenuBar = true,
  showReflection = true,
  className = ''
}) => {
  const LW = 720;    // lid width
  const LH = 450;    // lid height
  const LR = 14;     // lid corner radius
  const LB = 13;     // lid bezel
  const BW = LW + 80; // unibody base width
  const BH = 24;     // unibody base height
  const BR = 10;     // base corner radius

  const lidX = BW / 2 - LW / 2;
  const menuH = showMenuBar ? 22 : 0; // macOS top menu bar height

  // Screen display area inside bezels
  const sx = lidX + LB;
  const sy = LB + menuH;
  const sw = LW - LB * 2;
  const sh = LH - LB * 2 - menuH;

  // Finish styling
  const isSilver = finish === 'silver';
  const isMidnight = finish === 'midnight';
  const bodyFill = isSilver ? 'url(#mbSilverGrad)' : isMidnight ? 'url(#mbMidnightGrad)' : 'url(#mbSpaceBlackGrad)';
  const baseFill = isSilver ? 'url(#mbBaseSilver)' : isMidnight ? 'url(#mbBaseMidnight)' : 'url(#mbBaseSpaceBlack)';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${BW} ${LH + BH + 6}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 36px 72px rgba(0,0,0,0.75))' }}
      >
        <defs>
          <linearGradient id="mbSpaceBlackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2c2c32" />
            <stop offset="15%" stopColor="#1e1e24" />
            <stop offset="85%" stopColor="#16161c" />
            <stop offset="100%" stopColor="#101014" />
          </linearGradient>
          <linearGradient id="mbSilverGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f5f5f7" />
            <stop offset="15%" stopColor="#e4e4ea" />
            <stop offset="85%" stopColor="#d2d2da" />
            <stop offset="100%" stopColor="#b8b8c2" />
          </linearGradient>
          <linearGradient id="mbMidnightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a202c" />
            <stop offset="15%" stopColor="#121620" />
            <stop offset="85%" stopColor="#0d1118" />
            <stop offset="100%" stopColor="#080a0f" />
          </linearGradient>

          <linearGradient id="mbBaseSpaceBlack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a2a30" />
            <stop offset="40%" stopColor="#1c1c22" />
            <stop offset="100%" stopColor="#101014" />
          </linearGradient>
          <linearGradient id="mbBaseSilver" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eeeeee" />
            <stop offset="40%" stopColor="#dbdbdf" />
            <stop offset="100%" stopColor="#bebec6" />
          </linearGradient>
          <linearGradient id="mbBaseMidnight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1c2230" />
            <stop offset="40%" stopColor="#121622" />
            <stop offset="100%" stopColor="#0a0d14" />
          </linearGradient>

          <linearGradient id="mbGlare" x1="0%" y1="0%" x2="55%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.015)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <clipPath id="mbProScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={4} ry={4} />
          </clipPath>
        </defs>

        {/* Display Lid CNC Aluminum Shell */}
        <rect x={lidX} y={0} width={LW} height={LH} rx={LR} ry={LR} fill={bodyFill} />

        {/* Specular Rim Stroke */}
        <rect
          x={lidX + 0.5}
          y={0.5}
          width={LW - 1}
          height={LH - 1}
          rx={LR - 0.5}
          ry={LR - 0.5}
          fill="none"
          stroke={isSilver ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.18)'}
          strokeWidth="1"
        />

        {/* Ultra-thin Rubber Screen Gasket */}
        <rect x={lidX + LB - 2.5} y={LB - 2.5} width={LW - (LB - 2.5) * 2} height={LH - (LB - 2.5) * 2} rx={8} ry={8} fill="#050508" />

        {/* Full Screen Area (Black Display Canvas) */}
        <rect x={lidX + LB} y={LB} width={LW - LB * 2} height={LH - LB * 2} rx={6} ry={6} fill="#000000" />

        {/* ── Optional Photorealistic macOS Menu Bar with Integrated Notch ── */}
        {showMenuBar ? (
          <g>
            {/* Dark Frosted macOS Sequoia Menu Bar */}
            <rect x={lidX + LB} y={LB} width={LW - LB * 2} height={menuH} fill="#0e0e14" />

            {/* Apple Logo  & Menu Items (Left) */}
            <g fill="#e2e8f0" fontSize="9.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500" opacity="0.9">
              {/* Apple Icon */}
              <path
                d={`M ${lidX + LB + 14} ${LB + 13} c 1 -1.4 0.6 -2.8 0.6 -2.8 c -1.2 0 -2.4 0.8 -2.8 2.2 c 1.4 0.8 2.2 0.6 2.2 0.6 z M ${lidX + LB + 13} ${LB + 14} c -0.8 0 -2 0.6 -2.6 0.6 c -0.7 0 -1.6 -0.6 -2.4 -0.6 c -1.4 0 -3 1.2 -3 3.6 c 0 2.4 2.2 5.4 3.4 5.4 c 0.7 0 1.3 -0.5 2.1 -0.5 c 0.8 0 1.3 0.5 2.1 0.5 c 1.3 0 2.4 -1.6 3 -2.7 c -1.6 -0.8 -1.8 -3.2 -0.2 -4.1 c -0.7 -1.2 -1.7 -1.8 -2.4 -1.8 z`}
                transform={`translate(0, -5) scale(0.6)`}
                fill="#ffffff"
              />
              <text x={lidX + LB + 28} y={LB + 14.5} fontWeight="600">Finder</text>
              <text x={lidX + LB + 66} y={LB + 14.5}>File</text>
              <text x={lidX + LB + 92} y={LB + 14.5}>Edit</text>
              <text x={lidX + LB + 118} y={LB + 14.5}>View</text>
              <text x={lidX + LB + 148} y={LB + 14.5}>Go</text>
              <text x={lidX + LB + 168} y={LB + 14.5}>Window</text>
              <text x={lidX + LB + 214} y={LB + 14.5}>Help</text>
            </g>

            {/* Seamless Camera Notch in Center of Menu Bar */}
            <path
              d={`
                M ${BW / 2 - 50} ${LB}
                h 100
                v ${menuH - 3}
                q 0 4 -4 4
                h -92
                q -4 0 -4 -4
                z
              `}
              fill="#000000"
            />
            {/* FaceTime 1080p Lens */}
            <circle cx={BW / 2} cy={LB + menuH / 2 - 1} r={3.5} fill="#0d0d16" stroke="#222" strokeWidth="0.5" />
            <circle cx={BW / 2} cy={LB + menuH / 2 - 1} r={1.8} fill="#1e1b4b" />
            <circle cx={BW / 2 - 0.7} cy={LB + menuH / 2 - 1.8} r={0.7} fill="rgba(255,255,255,0.7)" />
            {/* Green LED Indicator */}
            <circle cx={BW / 2 + 13} cy={LB + menuH / 2 - 1} r={1} fill="#10b981" opacity="0.9" />

            {/* System Status Icons (Right) */}
            <g fill="#e2e8f0" fontSize="9.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500" opacity="0.9">
              {/* Battery */}
              <rect x={LW + lidX - LB - 56} y={LB + 6.5} width="16" height="8.5" rx="2" fill="none" stroke="#ffffff" strokeWidth="1" />
              <rect x={LW + lidX - LB - 54} y={LB + 8} width="10" height="5.5" rx="1" fill="#ffffff" />
              <path d={`M ${LW + lidX - LB - 39} ${LB + 9} v 3.5`} stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />

              {/* Wi-Fi */}
              <path
                d={`M ${LW + lidX - LB - 72} ${LB + 13} a 4 4 0 0 1 6 0 M ${LW + lidX - LB - 74} ${LB + 10.5} a 7 7 0 0 1 10 0`}
                stroke="#ffffff"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
              />

              {/* Clock 9:41 AM */}
              <text x={LW + lidX - LB - 28} y={LB + 14.5} textAnchor="start">
                9:41 AM
              </text>
            </g>
          </g>
        ) : (
          /* When Menu Bar is toggled Off: Bezel camera notch */
          <g>
            <circle cx={BW / 2} cy={LB / 2 + 1} r={3.5} fill="#0d0d16" stroke="#222" strokeWidth="0.5" />
            <circle cx={BW / 2} cy={LB / 2 + 1} r={1.8} fill="#1e1b4b" />
          </g>
        )}

        {/* Screen Image Content — Cleanly rendered with ZERO cut off text */}
        <SmartSvgImage
          src={imageSrc}
          x={sx}
          y={sy}
          width={sw}
          height={sh}
          clipPath="url(#mbProScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Display Glare Overlay */}
        {showReflection && (
          <rect
            x={sx}
            y={sy}
            width={sw}
            height={sh}
            rx={4}
            ry={4}
            fill="url(#mbGlare)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        )}

        {/* Precision Display Hinge */}
        <rect x={lidX + 12} y={LH - 2} width={LW - 24} height={6} rx={2} fill="#0d0d12" />

        {/* Aluminum Unibody Keyboard Base */}
        <rect x={0} y={LH + 4} width={BW} height={BH} rx={BR} ry={BR} fill={baseFill} />

        {/* Base Specular Chamfer Stroke */}
        <rect
          x={0.5}
          y={LH + 4.5}
          width={BW - 1}
          height={BH - 1}
          rx={BR - 0.5}
          ry={BR - 0.5}
          fill="none"
          stroke={isSilver ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.18)'}
          strokeWidth="1"
        />

        {/* Front Opening Thumb Notch */}
        <path
          d={`
            M ${BW / 2 - 40} ${LH + 4}
            q 6 5 14 5
            h 52
            q 8 0 14 -5
            z
          `}
          fill={isSilver ? '#a8a8b2' : '#0c0c10'}
        />

        {/* Laser-Drilled Stereo Speaker Arrays on Left & Right */}
        <g fill={isSilver ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.6)'}>
          {[-320, -300, -280, 280, 300, 320].map((offset) => (
            <rect key={offset} x={BW / 2 + offset} y={LH + 10} width={14} height={2} rx={1} />
          ))}
        </g>

        {/* Underside Contact Shadow */}
        <ellipse cx={BW / 2} cy={LH + BH + 5} rx={BW * 0.46} ry={4} fill="rgba(0,0,0,0.5)" filter="blur(3px)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   2. MacBook Air 15" (Ultra-Thin Wedge Unibody & Clean Bezels)
   ───────────────────────────────────────────────────────────────────────────── */
export const MacBookAirFrame = ({
  imageSrc,
  finish = 'midnight', // 'midnight', 'starlight', 'spacegray', 'silver'
  showReflection = true,
  className = ''
}) => {
  const LW = 700;
  const LH = 435;
  const LR = 12;
  const LB = 11;
  const BW = LW + 60;
  const BH = 18;
  const BR = 8;

  const lidX = BW / 2 - LW / 2;
  const sx = lidX + LB;
  const sy = LB;
  const sw = LW - LB * 2;
  const sh = LH - LB * 2;

  const isStarlight = finish === 'starlight';
  const isSilver = finish === 'silver';
  const isMidnight = finish === 'midnight';

  const bodyFill = isStarlight ? '#e6dfd5' : isSilver ? '#e4e4e8' : isMidnight ? '#141a24' : '#282830';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${BW} ${LH + BH + 5}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 32px 64px rgba(0,0,0,0.7))' }}>
        <defs>
          <clipPath id="mbAirClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={4} ry={4} />
          </clipPath>
        </defs>
        {/* Lid */}
        <rect x={lidX} y={0} width={LW} height={LH} rx={LR} ry={LR} fill={bodyFill} />
        {/* Screen Bezel */}
        <rect x={sx - 1} y={sy - 1} width={sw + 2} height={sh + 2} rx={6} ry={6} fill="#050508" />
        {/* Screen */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={4} ry={4} fill="#000" />
        <SmartSvgImage src={imageSrc} x={sx} y={sy} width={sw} height={sh} clipPath="url(#mbAirClip)" preserveAspectRatio="xMidYMin slice" />
        {/* Camera in Bezel */}
        <circle cx={BW / 2} cy={LB / 2 + 1} r={3} fill="#0c0c14" />
        <circle cx={BW / 2} cy={LB / 2 + 1} r={1.5} fill="#1e1b4b" />
        {/* Base */}
        <rect x={0} y={LH + 2} width={BW} height={BH} rx={BR} ry={BR} fill={bodyFill} />
        <rect x={BW / 2 - 35} y={LH + 2} width={70} height={4} rx={2} fill="rgba(0,0,0,0.25)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   3. iPhone 16 Pro Max (1.15mm Micro-Bezel, Titanium, Dynamic Island & Camera Control)
   ───────────────────────────────────────────────────────────────────────────── */
export const IPhone16ProFrame = ({
  imageSrc,
  finish = 'desert', // 'desert', 'natural', 'black', 'white'
  showStatusBar = true,
  showReflection = true,
  className = ''
}) => {
  const W = 310;
  const H = 640;
  const R = 50;
  const bw = 9;   // Ultra-thin 1.15mm micro-bezel
  const iR = 42;

  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  const diW = 104, diH = 28, diR = 14;
  const diX = W / 2 - diW / 2;
  const diY = sy + 9;

  // Grade 5 Titanium Finishes
  let titaniumGradientId = 'titaniumDesert';
  if (finish === 'natural') titaniumGradientId = 'titaniumNatural';
  else if (finish === 'black') titaniumGradientId = 'titaniumBlack';
  else if (finish === 'white') titaniumGradientId = 'titaniumWhite';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.75))' }}>
        <defs>
          <linearGradient id="titaniumDesert" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d6beaa" />
            <stop offset="25%" stopColor="#bfa58f" />
            <stop offset="50%" stopColor="#e8d5c4" />
            <stop offset="75%" stopColor="#aa907a" />
            <stop offset="100%" stopColor="#c8b09c" />
          </linearGradient>
          <linearGradient id="titaniumNatural" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8c8a86" />
            <stop offset="25%" stopColor="#a3a19d" />
            <stop offset="50%" stopColor="#6b6965" />
            <stop offset="75%" stopColor="#94928e" />
            <stop offset="100%" stopColor="#7a7874" />
          </linearGradient>
          <linearGradient id="titaniumBlack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3c3b3e" />
            <stop offset="25%" stopColor="#252427" />
            <stop offset="50%" stopColor="#48474a" />
            <stop offset="75%" stopColor="#1e1d20" />
            <stop offset="100%" stopColor="#2f2e32" />
          </linearGradient>
          <linearGradient id="titaniumWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5f5f7" />
            <stop offset="25%" stopColor="#dcdce0" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#c8c8ce" />
            <stop offset="100%" stopColor="#e2e2e8" />
          </linearGradient>

          <linearGradient id="iphone16Glare" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="35%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <clipPath id="ip16ScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} />
          </clipPath>
        </defs>

        {/* Outer Grade 5 Titanium Chassis */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill={`url(#${titaniumGradientId})`} />

        {/* Specular Chamfer Highlight */}
        <rect x={0.75} y={0.75} width={W - 1.5} height={H - 1.5} rx={R - 0.75} ry={R - 0.75} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

        {/* Left Action Button & Volume */}
        <rect x={-3.5} y={120} width={4.5} height={28} rx={2} fill="#444" stroke="#222" strokeWidth="0.5" />
        <rect x={-3.5} y={165} width={4.5} height={52} rx={2} fill="#444" stroke="#222" strokeWidth="0.5" />
        <rect x={-3.5} y={230} width={4.5} height={52} rx={2} fill="#444" stroke="#222" strokeWidth="0.5" />

        {/* Right Power Button */}
        <rect x={W - 1} y={170} width={4.5} height={70} rx={2} fill="#444" stroke="#222" strokeWidth="0.5" />

        {/* Brand New iPhone 16 Camera Control Button (Lower Right) */}
        <rect x={W - 1} y={420} width={4.5} height={50} rx={2} fill="#333" stroke="rgba(255,255,255,0.25)" strokeWidth="0.75" />

        {/* Inner OLED Matrix Border */}
        <rect x={bw - 1.5} y={bw - 1.5} width={W - (bw - 1.5) * 2} height={H - (bw - 1.5) * 2} rx={iR + 1} ry={iR + 1} fill="#050508" />

        {/* Screen Canvas */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} fill="#000000" />
        <SmartSvgImage src={imageSrc} x={sx} y={sy} width={sw} height={sh} clipPath="url(#ip16ScreenClip)" preserveAspectRatio="xMidYMin slice" />

        {/* Glass Glare */}
        {showReflection && <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} fill="url(#iphone16Glare)" style={{ mixBlendMode: 'screen', pointerEvents: 'none' }} />}

        {/* Dynamic Island */}
        <rect x={diX} y={diY} width={diW} height={diH} rx={diR} ry={diR} fill="#000000" />
        <circle cx={diX + diW - 18} cy={diY + diH / 2} r={6} fill="#0b0b14" stroke="#1c1c24" strokeWidth="0.75" />
        <circle cx={diX + diW - 18} cy={diY + diH / 2} r={3} fill="#1e1b4b" />
        <circle cx={diX + diW - 19.5} cy={diY + diH / 2 - 1.5} r={1} fill="rgba(255,255,255,0.75)" />

        {/* iOS 18 Status Bar */}
        {showStatusBar && (
          <g fill="#ffffff" style={{ opacity: 0.9 }}>
            <text x={sx + 24} y={diY + diH / 2 + 4} fontSize="11" fontWeight="600" fontFamily="sans-serif">9:41</text>
            <g transform={`translate(${sx + sw - 62}, ${diY + 6})`}>
              <rect x="0" y="8" width="2.5" height="4" rx="0.5" />
              <rect x="4" y="6" width="2.5" height="6" rx="0.5" />
              <rect x="8" y="3" width="2.5" height="9" rx="0.5" />
              <rect x="12" y="0" width="2.5" height="12" rx="0.5" />
            </g>
            <rect x={sx + sw - 26} y={diY + 7} width="18" height="9.5" rx="3" fill="none" stroke="#ffffff" strokeWidth="1.2" />
            <rect x={sx + sw - 24} y={diY + 9} width="12" height="5.5" rx="1.5" fill="#ffffff" />
          </g>
        )}

        {/* Bottom Home Bar */}
        <rect x={W / 2 - 56} y={H - bw - 10} width={112} height={4.5} rx={2.25} fill="rgba(255,255,255,0.85)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   4. Samsung Galaxy S24 Ultra (Sharp 90-Degree Boxy Titanium & Centered Punch-Hole)
   ───────────────────────────────────────────────────────────────────────────── */
export const GalaxyS24UltraFrame = ({
  imageSrc,
  finish = 'titaniumgray', // 'titaniumgray', 'titaniumblack', 'titaniumviolet', 'titaniumyellow'
  showStatusBar = true,
  showReflection = true,
  className = ''
}) => {
  const W = 310;
  const H = 640;
  const R = 6;    // Iconic Sharp Boxy Corners
  const bw = 9;   // S24 Ultra razor-thin symmetric bezel
  const sR = 3;

  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  let bodyColor = '#5c5a58';
  if (finish === 'titaniumblack') bodyColor = '#242426';
  else if (finish === 'titaniumviolet') bodyColor = '#4a4458';
  else if (finish === 'titaniumyellow') bodyColor = '#d8cf9c';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.75))' }}>
        <defs>
          <clipPath id="s24ScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={sR} ry={sR} />
          </clipPath>
        </defs>

        {/* Sharp Boxy Titanium Frame */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill={bodyColor} />
        <rect x={0.75} y={0.75} width={W - 1.5} height={H - 1.5} rx={R - 0.75} ry={R - 0.75} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

        {/* Right Volume & Power Buttons */}
        <rect x={W - 1} y={150} width={4} height={55} rx={2} fill="#3a3a3e" />
        <rect x={W - 1} y={230} width={4} height={40} rx={2} fill="#3a3a3e" />

        {/* Screen Matrix */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={sR} ry={sR} fill="#000" />
        <SmartSvgImage src={imageSrc} x={sx} y={sy} width={sw} height={sh} clipPath="url(#s24ScreenClip)" preserveAspectRatio="xMidYMin slice" />

        {/* Centered Infinity-O Micro Selfie Punch-Hole */}
        <circle cx={W / 2} cy={sy + 15} r={4.5} fill="#08080f" stroke="#161620" strokeWidth="0.75" />
        <circle cx={W / 2} cy={sy + 15} r={2} fill="#1e1b4b" />

        {/* Android OneUI Status Bar */}
        {showStatusBar && (
          <g fill="#ffffff" style={{ opacity: 0.9 }}>
            <text x={sx + 16} y={sy + 18} fontSize="10.5" fontWeight="600" fontFamily="sans-serif">12:45</text>
            <g transform={`translate(${sx + sw - 48}, ${sy + 9})`}>
              <rect x="0" y="6" width="2" height="4" rx="0.5" />
              <rect x="3" y="4" width="2" height="6" rx="0.5" />
              <rect x="6" y="2" width="2" height="8" rx="0.5" />
              <rect x="9" y="0" width="2" height="10" rx="0.5" />
              {/* Battery */}
              <rect x="18" y="0" width="14" height="9" rx="2" fill="none" stroke="#fff" strokeWidth="1" />
              <rect x="20" y="2" width="9" height="5" rx="1" fill="#fff" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   5. Google Pixel 9 Pro (Modern Pill Curved Frame & Centered Punch-Hole)
   ───────────────────────────────────────────────────────────────────────────── */
export const Pixel9ProFrame = ({
  imageSrc,
  finish = 'obsidian', // 'obsidian', 'porcelain', 'hazel', 'rose'
  showStatusBar = true,
  className = ''
}) => {
  const W = 300;
  const H = 620;
  const R = 44;
  const bw = 10;
  const iR = 34;

  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  let bodyColor = '#26262a';
  if (finish === 'porcelain') bodyColor = '#e8e8ea';
  else if (finish === 'hazel') bodyColor = '#808882';
  else if (finish === 'rose') bodyColor = '#e2b8be';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 28px 56px rgba(0,0,0,0.75))' }}>
        <defs>
          <clipPath id="pixel9ScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} />
          </clipPath>
        </defs>

        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill={bodyColor} />
        <rect x={0.75} y={0.75} width={W - 1.5} height={H - 1.5} rx={R - 0.75} ry={R - 0.75} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

        {/* Right Power & Volume */}
        <rect x={W - 1} y={160} width={4} height={35} rx={2} fill="#3a3a3e" />
        <rect x={W - 1} y={220} width={4} height={60} rx={2} fill="#3a3a3e" />

        {/* Screen */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} fill="#000" />
        <SmartSvgImage src={imageSrc} x={sx} y={sy} width={sw} height={sh} clipPath="url(#pixel9ScreenClip)" preserveAspectRatio="xMidYMin slice" />

        {/* Centered Punch-Hole */}
        <circle cx={W / 2} cy={sy + 16} r={4.5} fill="#08080f" stroke="#161620" strokeWidth="0.75" />
        <circle cx={W / 2} cy={sy + 16} r={2} fill="#1e1b4b" />

        {/* Material You Android 15 Status Bar */}
        {showStatusBar && (
          <g fill="#ffffff" style={{ opacity: 0.9 }}>
            <text x={sx + 20} y={sy + 19} fontSize="11" fontWeight="600" fontFamily="sans-serif">9:30</text>
            <circle cx={sx + sw - 22} cy={sy + 15} r="4" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   6. Apple Studio Display 27" (Edge-to-Edge Pure Chinless Screen & Aluminum Stand)
   ───────────────────────────────────────────────────────────────────────────── */
export const StudioDisplayFrame = ({
  imageSrc,
  showReflection = true,
  className = ''
}) => {
  const W = 740;
  const H = 460;
  const bw = 12; // Continuous edge-to-edge black border
  const R = 14;

  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H + 90}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.65))' }}>
        <defs>
          <clipPath id="studioDispClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={6} ry={6} />
          </clipPath>
          <linearGradient id="studioStandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#303038" />
            <stop offset="50%" stopColor="#50505c" />
            <stop offset="100%" stopColor="#303038" />
          </linearGradient>
        </defs>

        {/* Anodized Aluminum Outer Enclosure */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill="#1e1e24" />
        <rect x={0.75} y={0.75} width={W - 1.5} height={H - 1.5} rx={R - 0.75} ry={R - 0.75} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />

        {/* Screen */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={6} ry={6} fill="#000" />
        <SmartSvgImage src={imageSrc} x={sx} y={sy} width={sw} height={sh} clipPath="url(#studioDispClip)" preserveAspectRatio="xMidYMin slice" />

        {/* 12MP Ultra-Wide Center Stage Camera in Top Bezel */}
        <circle cx={W / 2} cy={bw / 2 + 1} r={3.5} fill="#0c0c14" stroke="#1c1c24" strokeWidth="0.5" />
        <circle cx={W / 2} cy={bw / 2 + 1} r={1.8} fill="#1e1b4b" />

        {/* Studio Display Tilt/Height Stand Neck */}
        <path d={`M ${W / 2 - 24} ${H} L ${W / 2 + 24} ${H} L ${W / 2 + 38} ${H + 65} L ${W / 2 - 38} ${H + 65} Z`} fill="url(#studioStandGrad)" />
        {/* Stand Base */}
        <rect x={W / 2 - 110} y={H + 65} width={220} height={12} rx={6} fill="url(#studioStandGrad)" />
        <ellipse cx={W / 2} cy={H + 82} rx={120} ry={6} fill="rgba(0,0,0,0.4)" filter="blur(4px)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   7. Google Chrome Browser Frame (Material You Tabs & Omnibox Address Bar)
   ───────────────────────────────────────────────────────────────────────────── */
export const ChromeBrowserFrame = ({
  imageSrc,
  url = 'https://apple.com',
  theme = 'dark',
  className = ''
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative rounded-2xl overflow-hidden select-none transition-all ${
        isDark ? 'bg-[#1e1f22] border border-white/10 text-gray-200' : 'bg-[#f0f2f5] border border-black/10 text-gray-800'
      } ${className}`}
      style={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.7)' }}
    >
      {/* Chrome Top Tabs Bar */}
      <div className={`px-3 pt-2.5 pb-1 flex items-center justify-between border-b ${isDark ? 'bg-[#18191c] border-black/20' : 'bg-[#dde1e6] border-black/10'}`}>
        <div className="flex items-center space-x-1 flex-1">
          {/* Active Chrome Tab */}
          <div className={`flex items-center space-x-2 px-4 py-1.5 rounded-t-xl text-xs font-medium max-w-[200px] shadow-sm ${
            isDark ? 'bg-[#1e1f22] text-gray-200' : 'bg-[#f0f2f5] text-gray-800'
          }`}>
            <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-red-500 via-yellow-400 to-green-500 flex-shrink-0" />
            <span className="truncate">{url.replace(/^https?:\/\//, '')}</span>
            <span className="text-gray-400 hover:text-gray-200 cursor-pointer text-xs ml-auto">×</span>
          </div>
          {/* New Tab '+' button */}
          <div className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 text-sm cursor-pointer">+</div>
        </div>

        {/* Window Controls (Min, Max, Close) */}
        <div className="flex items-center space-x-3 pr-2 text-gray-400">
          <span className="text-xs font-mono">−</span>
          <span className="text-[10px] border border-gray-400 w-2.5 h-2.5 block" />
          <span className="text-sm">×</span>
        </div>
      </div>

      {/* Chrome Navigation & Omnibox Address Bar */}
      <div className={`px-4 py-2 flex items-center space-x-3 border-b ${isDark ? 'bg-[#1e1f22] border-white/5' : 'bg-[#f0f2f5] border-black/5'}`}>
        {/* Navigation Buttons: Back, Forward, Reload */}
        <div className="flex items-center space-x-2 text-gray-400">
          <span className="hover:text-gray-200 cursor-pointer">←</span>
          <span className="hover:text-gray-200 cursor-pointer opacity-40">→</span>
          <span className="hover:text-gray-200 cursor-pointer">⟳</span>
        </div>

        {/* Chrome Omnibox */}
        <div className={`flex-1 flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs transition-all ${
          isDark ? 'bg-[#2b2d31] text-gray-300 border border-white/5' : 'bg-white text-gray-700 border border-black/10'
        }`}>
          <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="truncate font-medium">{url}</span>
        </div>

        {/* Extensions & Profile Icons */}
        <div className="flex items-center space-x-2 text-gray-400">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-[10px] text-white flex items-center justify-center font-bold">U</div>
        </div>
      </div>

      {/* Webpage Content */}
      <div className="relative overflow-hidden bg-black" style={{ aspectRatio: '16/10' }}>
        <SmartHtmlImage src={imageSrc} alt="Chrome View" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   8. Arc Browser Frame (Modern Floating Glass Strip)
   ───────────────────────────────────────────────────────────────────────────── */
export const ArcBrowserFrame = ({
  imageSrc,
  url = 'https://apple.com',
  theme = 'dark',
  className = ''
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative rounded-2xl overflow-hidden select-none p-2 transition-all ${
        isDark ? 'bg-[#15151c] border border-white/10 text-gray-200' : 'bg-[#e8ebf0] border border-black/10 text-gray-800'
      } ${className}`}
      style={{ boxShadow: '0 32px 64px -16px rgba(0,0,0,0.85)' }}
    >
      <div className="flex items-stretch gap-2" style={{ aspectRatio: '16/10' }}>
        {/* Arc Sidebar Strip */}
        <div className={`w-14 rounded-xl p-2 flex flex-col items-center justify-between border ${
          isDark ? 'bg-[#1c1c26]/90 border-white/5' : 'bg-white/80 border-black/5'
        }`}>
          {/* Traffic lights */}
          <div className="flex flex-col space-y-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          </div>
          {/* Space icons */}
          <div className="flex flex-col space-y-2 text-xs opacity-60">
            <span>●</span>
            <span>★</span>
            <span>❖</span>
          </div>
        </div>

        {/* Web Content Area with Top URL Pill */}
        <div className="flex-1 flex flex-col rounded-xl overflow-hidden border border-white/5 bg-black">
          <div className={`px-3 py-1.5 flex items-center justify-center border-b ${isDark ? 'bg-[#181820] border-white/5' : 'bg-white border-black/5'}`}>
            <span className="text-[11px] font-medium text-gray-400 truncate max-w-xs">{url}</span>
          </div>
          <div className="flex-1 relative overflow-hidden">
            <SmartHtmlImage src={imageSrc} alt="Arc View" className="w-full h-full object-cover object-top" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   Legacy / Backward Compatibility Wrappers
   ───────────────────────────────────────────────────────────────────────────── */
export const IMacFrame = ({ imageSrc, finish = 'spaceblack', theme = 'dark', showReflection = true, className = '' }) => {
  return <StudioDisplayFrame imageSrc={imageSrc} showReflection={showReflection} className={className} />;
};

export const MacBookFrame = ({ imageSrc, finish = 'spaceblack', theme = 'dark', showMenuBar = true, showReflection = true, className = '' }) => {
  const f = finish || (theme === 'light' ? 'silver' : 'spaceblack');
  return <MacBookProFrame imageSrc={imageSrc} finish={f} showMenuBar={showMenuBar} showReflection={showReflection} className={className} />;
};

export const IPhoneFrame = ({ imageSrc, finish = 'desert', theme = 'dark', showStatusBar = true, showReflection = true, className = '' }) => {
  const f = finish || (theme === 'light' ? 'natural' : 'desert');
  return <IPhone16ProFrame imageSrc={imageSrc} finish={f} showStatusBar={showStatusBar} showReflection={showReflection} className={className} />;
};

export const IPadFrame = ({ imageSrc, finish = 'spaceblack', theme = 'dark', showReflection = true, className = '' }) => {
  const W = 320;
  const H = 435;
  const R = 22;
  const bw = 11;
  const isSilver = finish === 'silver' || theme === 'light';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="auto" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 26px 52px rgba(0,0,0,0.7))' }}>
        <defs>
          <clipPath id="ipad13Clip">
            <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={14} ry={14} />
          </clipPath>
        </defs>
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill={isSilver ? '#e4e4ea' : '#24242a'} />
        <rect x={0.75} y={0.75} width={W - 1.5} height={H - 1.5} rx={R - 0.75} ry={R - 0.75} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={14} ry={14} fill="#000" />
        <SmartSvgImage src={imageSrc} x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} clipPath="url(#ipad13Clip)" preserveAspectRatio="xMidYMin slice" />
        <circle cx={W / 2} cy={bw / 2 + 1} r={3.5} fill="#0c0c14" />
        <rect x={W - 3.5} y={H / 2 - 50} width={3.5} height={100} rx={1.75} fill="#3a3a42" />
      </svg>
    </div>
  );
};

export const SafariWindowFrame = ({ imageSrc, url = 'https://apple.com', theme = 'dark', className = '' }) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative rounded-2xl overflow-hidden select-none transition-all ${
        isDark ? 'bg-[#18181f]/90 border border-white/10 text-gray-200' : 'bg-[#f4f4f8]/95 border border-black/10 text-gray-800'
      } ${className}`}
      style={{
        boxShadow: isDark
          ? '0 32px 64px -16px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 32px 64px -16px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className={`px-4 py-3 flex items-center justify-between border-b ${isDark ? 'border-white/5 bg-[#14141a]/60' : 'border-black/5 bg-white/60'}`}>
        <div className="flex items-center space-x-2 w-24">
          <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
          <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29]" />
        </div>
        <div className={`flex-1 max-w-md mx-3 px-3 py-1.5 rounded-xl text-xs flex items-center justify-center space-x-2 ${
          isDark ? 'bg-[#22222d]/80 text-gray-300 border border-white/5' : 'bg-white/90 text-gray-600 border border-black/5'
        }`}>
          <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="truncate font-medium">{url}</span>
        </div>
        <div className="w-24" />
      </div>
      <div className="relative overflow-hidden bg-black" style={{ aspectRatio: '16/10' }}>
        <SmartHtmlImage src={imageSrc} alt="Browser View" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
};
