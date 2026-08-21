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

/* ─────────────────────────────────────────────────────────────────────────────
   1. iPhone 16 Pro (Titanium Finish, Dynamic Island, Chamfered Edge, Status Bar)
   ───────────────────────────────────────────────────────────────────────────── */
export const IPhoneFrame = ({
  imageSrc,
  theme = 'dark',
  showStatusBar = true,
  showReflection = true,
  className = ''
}) => {
  const W = 300;   // outer frame width
  const H = 610;   // outer frame height
  const R = 48;    // outer corner radius
  const bw = 12;   // ultra-thin modern titanium bezel
  const iR = 38;   // inner screen corner radius

  // Screen bounds
  const sx = bw;
  const sy = bw;
  const sw = W - bw * 2;
  const sh = H - bw * 2;

  // Dynamic Island
  const diW = 100, diH = 28, diR = 14;
  const diX = W / 2 - diW / 2;
  const diY = sy + 10;

  const isDark = theme === 'dark';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 28px 56px rgba(0,0,0,0.75))' }}
      >
        <defs>
          {/* Grade 5 Titanium Finishes */}
          <linearGradient id="iphoneTitaniumDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#484850" />
            <stop offset="25%" stopColor="#2c2c32" />
            <stop offset="50%" stopColor="#555560" />
            <stop offset="75%" stopColor="#222228" />
            <stop offset="100%" stopColor="#3a3a42" />
          </linearGradient>

          <linearGradient id="iphoneTitaniumLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8e8f0" />
            <stop offset="25%" stopColor="#c8c8d2" />
            <stop offset="50%" stopColor="#f4f4fa" />
            <stop offset="75%" stopColor="#b8b8c4" />
            <stop offset="100%" stopColor="#dedee8" />
          </linearGradient>

          {/* Chamfer rim highlight */}
          <linearGradient id="iphoneRimSpecular" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="30%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
          </linearGradient>

          {/* Diagonal Glass Sheen */}
          <linearGradient id="iphoneScreenGlare" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.09)" />
            <stop offset="35%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="60%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>

          {/* Optical Camera Glare */}
          <radialGradient id="cameraLensBlue" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#1e1b4b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>

          <clipPath id="iphoneScreenClip">
            <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} />
          </clipPath>
        </defs>

        {/* Outer Titanium Chassis */}
        <rect
          x={0}
          y={0}
          width={W}
          height={H}
          rx={R}
          ry={R}
          fill={isDark ? 'url(#iphoneTitaniumDark)' : 'url(#iphoneTitaniumLight)'}
        />

        {/* Chamfered Metallic Edge Stroke */}
        <rect
          x={0.75}
          y={0.75}
          width={W - 1.5}
          height={H - 1.5}
          rx={R - 0.75}
          ry={R - 0.75}
          fill="none"
          stroke="url(#iphoneRimSpecular)"
          strokeWidth="1.5"
        />

        {/* Antenna Bands (Left & Right) */}
        <line x1={0} y1={80} x2={bw - 4} y2={80} stroke={isDark ? '#1a1a20' : '#a0a0a8'} strokeWidth="1.5" />
        <line x1={0} y1={H - 80} x2={bw - 4} y2={H - 80} stroke={isDark ? '#1a1a20' : '#a0a0a8'} strokeWidth="1.5" />
        <line x1={W - bw + 4} y1={80} x2={W} y2={80} stroke={isDark ? '#1a1a20' : '#a0a0a8'} strokeWidth="1.5" />
        <line x1={W - bw + 4} y1={H - 80} x2={W} y2={H - 80} stroke={isDark ? '#1a1a20' : '#a0a0a8'} strokeWidth="1.5" />

        {/* Left Side Buttons: Action Button & Volume */}
        <rect x={-3.5} y={115} width={4.5} height={28} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} stroke="#1e1e24" strokeWidth="0.5" />
        <rect x={-3.5} y={160} width={4.5} height={52} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} stroke="#1e1e24" strokeWidth="0.5" />
        <rect x={-3.5} y={225} width={4.5} height={52} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} stroke="#1e1e24" strokeWidth="0.5" />

        {/* Right Side Power Button */}
        <rect x={W - 1} y={180} width={4.5} height={75} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} stroke="#1e1e24" strokeWidth="0.5" />

        {/* Inner OLED Matrix Bezel */}
        <rect
          x={bw - 2}
          y={bw - 2}
          width={W - (bw - 2) * 2}
          height={H - (bw - 2) * 2}
          rx={iR + 1}
          ry={iR + 1}
          fill="#050507"
        />

        {/* Screen Background Canvas */}
        <rect x={sx} y={sy} width={sw} height={sh} rx={iR} ry={iR} fill="#000000" />

        {/* Screen Image Content */}
        <SmartSvgImage
          src={imageSrc}
          x={sx}
          y={sy}
          width={sw}
          height={sh}
          clipPath="url(#iphoneScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Realistic Glass Sheen / Glare */}
        {showReflection && (
          <rect
            x={sx}
            y={sy}
            width={sw}
            height={sh}
            rx={iR}
            ry={iR}
            fill="url(#iphoneScreenGlare)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        )}

        {/* Dynamic Island Assembly */}
        <rect x={diX} y={diY} width={diW} height={diH} rx={diR} ry={diR} fill="#000000" />
        
        {/* Dynamic Island TrueDepth sensor & Camera Lens */}
        <circle cx={diX + diW - 18} cy={diY + diH / 2} r={6.5} fill="#0b0b12" stroke="#1c1c24" strokeWidth="0.75" />
        <circle cx={diX + diW - 18} cy={diY + diH / 2} r={3.5} fill="url(#cameraLensBlue)" />
        <circle cx={diX + diW - 19.5} cy={diY + diH / 2 - 1.5} r={1.2} fill="rgba(255,255,255,0.75)" />
        
        {/* FaceID Flood Illuminator */}
        <circle cx={diX + 20} cy={diY + diH / 2} r={3} fill="#07070a" />

        {/* iOS Status Bar (Clock & Icons) */}
        {showStatusBar && (
          <g fill="#ffffff" style={{ opacity: 0.9 }}>
            {/* Clock 9:41 */}
            <text x={sx + 24} y={diY + diH / 2 + 4} fontSize="11" fontWeight="600" fontFamily="sans-serif" textAnchor="start">
              9:41
            </text>

            {/* Cellular Signal Bars */}
            <g transform={`translate(${sx + sw - 62}, ${diY + 6})`}>
              <rect x="0" y="8" width="2.5" height="4" rx="0.5" />
              <rect x="4" y="6" width="2.5" height="6" rx="0.5" />
              <rect x="8" y="3" width="2.5" height="9" rx="0.5" />
              <rect x="12" y="0" width="2.5" height="12" rx="0.5" />
            </g>

            {/* Wi-Fi Icon */}
            <path
              d={`M ${sx + sw - 42} ${diY + 12} A 6 6 0 0 1 ${sx + sw - 32} ${diY + 12} M ${sx + sw - 40} ${diY + 14} A 4 4 0 0 1 ${sx + sw - 34} ${diY + 14} M ${sx + sw - 38} ${diY + 16} A 2 2 0 0 1 ${sx + sw - 36} ${diY + 16}`}
              stroke="#ffffff"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Battery Indicator Capsule */}
            <rect x={sx + sw - 26} y={diY + 7} width="18" height="9.5" rx="3" fill="none" stroke="#ffffff" strokeWidth="1.2" />
            <rect x={sx + sw - 24} y={diY + 9} width="12" height="5.5" rx="1.5" fill="#ffffff" />
            <path d={`M ${sx + sw - 7} ${diY + 10} v 3.5`} stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        )}

        {/* Bottom Home Indicator Bar */}
        <rect x={W / 2 - 58} y={H - bw - 10} width={116} height={4.5} rx={2.25} fill="rgba(255,255,255,0.85)" />

        {/* Bottom USB-C Port & Speaker Cutouts */}
        <rect x={W / 2 - 18} y={H - 7} width={36} height={5} rx={2.5} fill={isDark ? '#141418' : '#707078'} />
        {[-32, -24, -16, 16, 24, 32].map((offset, i) => (
          <circle key={i} cx={W / 2 + offset} cy={H - 4.5} r={1.5} fill={isDark ? '#141418' : '#888890'} />
        ))}
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   2. MacBook Pro 16" (Liquid Retina XDR, Display Notch, Speaker Grilles, Aluminum)
   ───────────────────────────────────────────────────────────────────────────── */
export const MacBookFrame = ({
  imageSrc,
  theme = 'dark',
  showReflection = true,
  className = ''
}) => {
  const LW = 720;    // lid width
  const LH = 435;    // lid height
  const LR = 14;     // lid corner radius
  const LB = 13;     // lid bezel
  const BW = LW + 80; // unibody base width
  const BH = 24;     // unibody base height
  const BR = 10;     // base corner radius

  const isDark = theme === 'dark';
  const lidX = BW / 2 - LW / 2;

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${BW} ${LH + BH + 6}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 36px 72px rgba(0,0,0,0.75))' }}
      >
        <defs>
          <linearGradient id="mbUnibodyDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#323238" />
            <stop offset="10%" stopColor="#24242a" />
            <stop offset="90%" stopColor="#1a1a20" />
            <stop offset="100%" stopColor="#141418" />
          </linearGradient>

          <linearGradient id="mbUnibodyLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f4f4f6" />
            <stop offset="10%" stopColor="#e2e2e6" />
            <stop offset="90%" stopColor="#d0d0d6" />
            <stop offset="100%" stopColor="#b8b8c0" />
          </linearGradient>

          <linearGradient id="mbBaseDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#303036" />
            <stop offset="40%" stopColor="#222228" />
            <stop offset="100%" stopColor="#121216" />
          </linearGradient>

          <linearGradient id="mbBaseLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ececf0" />
            <stop offset="40%" stopColor="#dadade" />
            <stop offset="100%" stopColor="#c0c0c8" />
          </linearGradient>

          <linearGradient id="mbSpecularHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
          </linearGradient>

          <linearGradient id="mbScreenGlare" x1="0%" y1="0%" x2="60%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <clipPath id="mbScreenClip">
            <rect
              x={lidX + LB}
              y={LB}
              width={LW - LB * 2}
              height={LH - LB}
              rx={8}
              ry={8}
            />
          </clipPath>
        </defs>

        {/* Display Lid Aluminum Shell */}
        <rect
          x={lidX}
          y={0}
          width={LW}
          height={LH}
          rx={LR}
          ry={LR}
          fill={isDark ? 'url(#mbUnibodyDark)' : 'url(#mbUnibodyLight)'}
        />

        {/* Lid Specular Rim Highlight */}
        <rect
          x={lidX + 0.5}
          y={0.5}
          width={LW - 1}
          height={LH - 1}
          rx={LR - 0.5}
          ry={LR - 0.5}
          fill="none"
          stroke="url(#mbSpecularHighlight)"
          strokeWidth="1"
        />

        {/* Thin Rubber Protective Gasket */}
        <rect
          x={lidX + LB - 2.5}
          y={LB - 2.5}
          width={LW - (LB - 2.5) * 2}
          height={LH - LB + 2.5}
          rx={10}
          ry={10}
          fill="#060608"
        />

        {/* Screen Background Canvas */}
        <rect
          x={lidX + LB}
          y={LB}
          width={LW - LB * 2}
          height={LH - LB}
          rx={8}
          ry={8}
          fill="#000000"
        />

        {/* Screen Image Content */}
        <SmartSvgImage
          src={imageSrc}
          x={lidX + LB}
          y={LB}
          width={LW - LB * 2}
          height={LH - LB}
          clipPath="url(#mbScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Display Glare Overlay */}
        {showReflection && (
          <rect
            x={lidX + LB}
            y={LB}
            width={LW - LB * 2}
            height={LH - LB}
            rx={8}
            ry={8}
            fill="url(#mbScreenGlare)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        )}

        {/* MacBook Camera Notch (Liquid Retina XDR) */}
        <path
          d={`
            M ${BW / 2 - 58} ${LB}
            q 0 -4 4 -8
            q 4 -4 8 -4
            h 92
            q 4 0 8 4
            q 4 4 4 8
            v 8
            q 0 6 -6 6
            h -104
            q -6 0 -6 -6
            z
          `}
          fill="#050508"
        />
        {/* FaceTime 1080p Lens */}
        <circle cx={BW / 2} cy={LB + 4} r={4.5} fill="#0d0d16" stroke="#222" strokeWidth="0.5" />
        <circle cx={BW / 2} cy={LB + 4} r={2.2} fill="#1e1b4b" />
        <circle cx={BW / 2 - 1} cy={LB + 3} r={0.9} fill="rgba(255,255,255,0.7)" />
        {/* Camera Active Green LED Indicator */}
        <circle cx={BW / 2 + 15} cy={LB + 4} r={1.2} fill="#10b981" opacity="0.85" />

        {/* Precision Hinge Bar */}
        <rect x={lidX + 8} y={LH - 2} width={LW - 16} height={6} rx={2} fill={isDark ? '#0e0e12' : '#888890'} />

        {/* Aluminum Unibody Keyboard Base */}
        <rect
          x={0}
          y={LH + 4}
          width={BW}
          height={BH}
          rx={BR}
          ry={BR}
          fill={isDark ? 'url(#mbBaseDark)' : 'url(#mbBaseLight)'}
        />

        {/* Base Rim Chamfer Stroke */}
        <rect
          x={0.5}
          y={LH + 4.5}
          width={BW - 1}
          height={BH - 1}
          rx={BR - 0.5}
          ry={BR - 0.5}
          fill="none"
          stroke="url(#mbSpecularHighlight)"
          strokeWidth="1"
        />

        {/* Front Opening Thumb Notch */}
        <path
          d={`
            M ${BW / 2 - 42} ${LH + 4}
            q 6 6 14 6
            h 56
            q 8 0 14 -6
            z
          `}
          fill={isDark ? '#141418' : '#a8a8b0'}
        />

        {/* Precision Laser-Drilled Stereo Speaker Holes on Base */}
        <g fill={isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.18)'}>
          {[-320, -300, -280, 280, 300, 320].map((offset) => (
            <rect key={offset} x={BW / 2 + offset} y={LH + 10} width={14} height={2} rx={1} />
          ))}
        </g>

        {/* Soft Underside Surface Shadow */}
        <ellipse cx={BW / 2} cy={LH + BH + 5} rx={BW * 0.46} ry={4} fill="rgba(0,0,0,0.5)" filter="blur(3px)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   3. iMac 24" (Ultra-Thin Profile, Anodized Chin, Magnetic Cable Neck Stand)
   ───────────────────────────────────────────────────────────────────────────── */
export const IMacFrame = ({
  imageSrc,
  theme = 'dark',
  showReflection = true,
  className = ''
}) => {
  const W = 720;    // total width
  const DH = 445;   // display height
  const chin = 44;  // lower aluminum chin
  const bw = 10;    // bezel
  const R = 16;     // display corner radius
  const sR = 8;     // screen inner radius

  const isDark = theme === 'dark';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${DH + chin + 90}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.65))' }}
      >
        <defs>
          <linearGradient id="imacBodyDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#303036" />
            <stop offset="100%" stopColor="#1e1e22" />
          </linearGradient>

          <linearGradient id="imacBodyLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e8e8ec" />
          </linearGradient>

          <linearGradient id="imacChinDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#25252b" />
            <stop offset="50%" stopColor="#3a3a44" />
            <stop offset="100%" stopColor="#25252b" />
          </linearGradient>

          <linearGradient id="imacChinLight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dadade" />
            <stop offset="50%" stopColor="#f4f4f8" />
            <stop offset="100%" stopColor="#dadade" />
          </linearGradient>

          <linearGradient id="imacStandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isDark ? '#282830' : '#c8c8ce'} />
            <stop offset="50%" stopColor={isDark ? '#464652' : '#f0f0f4'} />
            <stop offset="100%" stopColor={isDark ? '#282830' : '#c8c8ce'} />
          </linearGradient>

          <clipPath id="imacScreenClip">
            <rect x={bw} y={bw} width={W - bw * 2} height={DH - bw} rx={sR} ry={sR} />
          </clipPath>

          <linearGradient id="imacGlare" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Display Glass / Shell Body */}
        <rect
          x={0}
          y={0}
          width={W}
          height={DH + chin}
          rx={R}
          ry={R}
          fill={isDark ? 'url(#imacBodyDark)' : 'url(#imacBodyLight)'}
        />

        {/* Outer Edge Chamfer */}
        <rect
          x={0.75}
          y={0.75}
          width={W - 1.5}
          height={DH + chin - 1.5}
          rx={R - 0.75}
          ry={R - 0.75}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)'}
          strokeWidth="1.5"
        />

        {/* Screen Matrix Border */}
        <rect x={bw - 2} y={bw - 2} width={W - (bw - 2) * 2} height={DH - bw + 2} rx={sR + 1} ry={sR + 1} fill="#050508" />

        {/* Screen Canvas */}
        <rect x={bw} y={bw} width={W - bw * 2} height={DH - bw} rx={sR} ry={sR} fill="#000" />

        {/* Screen Image Content */}
        <SmartSvgImage
          src={imageSrc}
          x={bw}
          y={bw}
          width={W - bw * 2}
          height={DH - bw}
          clipPath="url(#imacScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Glare Sheen */}
        {showReflection && (
          <rect
            x={bw}
            y={bw}
            width={W - bw * 2}
            height={DH - bw}
            rx={sR}
            ry={sR}
            fill="url(#imacGlare)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        )}

        {/* Lower Anodized Aluminum Chin */}
        <rect
          x={0}
          y={DH}
          width={W}
          height={chin}
          fill={isDark ? 'url(#imacChinDark)' : 'url(#imacChinLight)'}
        />
        {/* Subtle Chin separator line */}
        <line x1={0} y1={DH} x2={W} y2={DH} stroke={isDark ? '#141418' : '#c0c0c6'} strokeWidth="1" />

        {/* 1080p FaceTime HD Camera in Top Bezel */}
        <circle cx={W / 2} cy={bw / 2 + 1} r={4.5} fill="#0c0c12" stroke="#1c1c24" strokeWidth="0.5" />
        <circle cx={W / 2} cy={bw / 2 + 1} r={2.2} fill="#1e1b4b" />
        <circle cx={W / 2 - 0.8} cy={bw / 2} r={0.8} fill="rgba(255,255,255,0.7)" />

        {/* Precision Stand Neck (with Cable Pass-Through Hole) */}
        <path
          d={`
            M ${W / 2 - 24} ${DH + chin}
            L ${W / 2 + 24} ${DH + chin}
            L ${W / 2 + 42} ${DH + chin + 64}
            L ${W / 2 - 42} ${DH + chin + 64}
            Z
          `}
          fill="url(#imacStandGrad)"
        />

        {/* Cable Pass-Through Hole in Stand Neck */}
        <circle
          cx={W / 2}
          cy={DH + chin + 34}
          r={10}
          fill={isDark ? '#14141a' : '#888892'}
          stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.15)'}
          strokeWidth="1"
        />

        {/* Anodized Stand Foot Base */}
        <rect
          x={W / 2 - 110}
          y={DH + chin + 64}
          width={220}
          height={11}
          rx={5.5}
          fill="url(#imacStandGrad)"
        />
        <rect
          x={W / 2 - 110}
          y={DH + chin + 64}
          width={220}
          height={11}
          rx={5.5}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.8)'}
          strokeWidth="1"
        />

        {/* Ground Surface Shadow */}
        <ellipse cx={W / 2} cy={DH + chin + 80} rx={120} ry={7} fill="rgba(0,0,0,0.4)" filter="blur(4px)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   4. iPad Pro 12.9" (Liquid Retina XDR, Apple Pencil Magnetic Strip, Quad Audio)
   ───────────────────────────────────────────────────────────────────────────── */
export const IPadFrame = ({
  imageSrc,
  theme = 'dark',
  showReflection = true,
  className = ''
}) => {
  const W = 320;
  const H = 435;
  const R = 22;
  const bw = 12;

  const isDark = theme === 'dark';

  return (
    <div className={`relative inline-block select-none ${className}`} style={{ width: '100%', lineHeight: 0 }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height="auto"
        style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 26px 52px rgba(0,0,0,0.7))' }}
      >
        <defs>
          <linearGradient id="ipadUnibodyDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#404048" />
            <stop offset="50%" stopColor="#24242a" />
            <stop offset="100%" stopColor="#303038" />
          </linearGradient>

          <linearGradient id="ipadUnibodyLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0f0f4" />
            <stop offset="50%" stopColor="#d6d6dc" />
            <stop offset="100%" stopColor="#e4e4ea" />
          </linearGradient>

          <clipPath id="ipadScreenClip">
            <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={14} ry={14} />
          </clipPath>

          <linearGradient id="ipadGlare" x1="0%" y1="0%" x2="60%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Aluminum Chassis */}
        <rect
          x={0}
          y={0}
          width={W}
          height={H}
          rx={R}
          ry={R}
          fill={isDark ? 'url(#ipadUnibodyDark)' : 'url(#ipadUnibodyLight)'}
        />

        {/* Chamfer Edge Highlight */}
        <rect
          x={0.75}
          y={0.75}
          width={W - 1.5}
          height={H - 1.5}
          rx={R - 0.75}
          ry={R - 0.75}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.85)'}
          strokeWidth="1.5"
        />

        {/* Inner OLED Matrix Bezel */}
        <rect x={bw - 2} y={bw - 2} width={W - (bw - 2) * 2} height={H - (bw - 2) * 2} rx={16} ry={16} fill="#060608" />

        {/* Screen Background Canvas */}
        <rect x={bw} y={bw} width={W - bw * 2} height={H - bw * 2} rx={14} ry={14} fill="#000" />

        {/* Screen Image Content */}
        <SmartSvgImage
          src={imageSrc}
          x={bw}
          y={bw}
          width={W - bw * 2}
          height={H - bw * 2}
          clipPath="url(#ipadScreenClip)"
          preserveAspectRatio="xMidYMin slice"
        />

        {/* Screen Glare */}
        {showReflection && (
          <rect
            x={bw}
            y={bw}
            width={W - bw * 2}
            height={H - bw * 2}
            rx={14}
            ry={14}
            fill="url(#ipadGlare)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        )}

        {/* TrueDepth Camera in Landscape Bezel */}
        <circle cx={W / 2} cy={bw / 2 + 1} r={3.5} fill="#0c0c14" stroke="#1c1c24" strokeWidth="0.5" />
        <circle cx={W / 2} cy={bw / 2 + 1} r={1.8} fill="#1e1b4b" />

        {/* Apple Pencil 2nd Gen Magnetic Wireless Charging Pad on Right Edge */}
        <rect
          x={W - 3.5}
          y={H / 2 - 50}
          width={3.5}
          height={100}
          rx={1.75}
          fill={isDark ? '#2e2e36' : '#bebec6'}
        />

        {/* Volume Buttons (Right Side) */}
        <rect x={W - 1} y={50} width={4} height={32} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} />
        <rect x={W - 1} y={90} width={4} height={32} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} />

        {/* Top Power Button with TouchID */}
        <rect x={W - 75} y={-3.5} width={40} height={4.5} rx={2} fill={isDark ? '#3a3a42' : '#b0b0ba'} />

        {/* Bottom Home Indicator Bar */}
        <rect x={W / 2 - 50} y={H - bw - 9} width={100} height={4} rx={2} fill="rgba(255,255,255,0.8)" />
      </svg>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   5. Safari macOS Sequoia Glass Window Frame
   ───────────────────────────────────────────────────────────────────────────── */
export const SafariWindowFrame = ({
  imageSrc,
  url = 'https://example.com',
  theme = 'dark',
  className = ''
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative rounded-2xl overflow-hidden select-none transition-all ${
        isDark
          ? 'bg-[#18181f]/90 border border-white/10 text-gray-200'
          : 'bg-[#f4f4f8]/95 border border-black/10 text-gray-800'
      } ${className}`}
      style={{
        boxShadow: isDark
          ? '0 32px 64px -16px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 32px 64px -16px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Title Bar with macOS Traffic Lights & Unified URL Capsule */}
      <div className={`px-4 py-3 flex items-center justify-between border-b ${isDark ? 'border-white/5 bg-[#14141a]/60' : 'border-black/5 bg-white/60'}`}>
        
        {/* macOS Traffic Lights (Interactive Hover Glow) */}
        <div className="flex items-center space-x-2 w-24">
          <div className="group w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center cursor-pointer shadow-sm">
            <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-red-950 transition-opacity">×</span>
          </div>
          <div className="group w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center cursor-pointer shadow-sm">
            <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-yellow-950 transition-opacity">−</span>
          </div>
          <div className="group w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center cursor-pointer shadow-sm">
            <span className="opacity-0 group-hover:opacity-100 text-[8px] font-bold text-green-950 transition-opacity">+</span>
          </div>
        </div>

        {/* Unified Safari Search & Security Capsule */}
        <div
          className={`flex-1 max-w-md mx-3 px-3 py-1.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all ${
            isDark
              ? 'bg-[#22222d]/80 text-gray-300 border border-white/5 shadow-inner'
              : 'bg-white/90 text-gray-600 border border-black/5 shadow-sm'
          }`}
        >
          <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="truncate font-medium">{url}</span>
        </div>

        {/* Right Action Icons (Share, Tabs, Reload) */}
        <div className="w-24 flex items-center justify-end space-x-2 text-gray-400">
          <svg className="w-3.5 h-3.5 opacity-60 hover:opacity-100 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <svg className="w-3.5 h-3.5 opacity-60 hover:opacity-100 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </div>
      </div>

      {/* Browser Viewport Content */}
      <div className="relative overflow-hidden bg-black" style={{ aspectRatio: '16/10' }}>
        <SmartHtmlImage src={imageSrc} alt="Browser View" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
};
