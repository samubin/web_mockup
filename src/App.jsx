import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { ControlsSidebar, BACKGROUND_PRESETS } from './components/ControlsSidebar';
import { MultiDeviceShowcase } from './components/MultiDeviceShowcase';
import { 
  MacBookProFrame,
  MacBookAirFrame,
  IPhone16ProFrame,
  GalaxyS24UltraFrame,
  Pixel9ProFrame,
  StudioDisplayFrame,
  IPadFrame,
  SafariWindowFrame,
  ChromeBrowserFrame,
  ArcBrowserFrame
} from './components/DeviceFrames';
import { getFallbackUrls, DEFAULT_DEMO_SCREENS, DEFAULT_URL, mightBeCloudflared } from './services/screenshotService';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { RefreshCw, Upload, Shield } from 'lucide-react';

export default function App() {
  // State
  const [urlInput, setUrlInput] = useState(DEFAULT_URL);
  const [activeUrl, setActiveUrl] = useState(DEFAULT_URL);
  const [isLoadingScreenshot, setIsLoadingScreenshot] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Screenshots map
  const [screens, setScreens] = useState(DEFAULT_DEMO_SCREENS);

  // Layout & Device Selection
  const [selectedLayout, setSelectedLayout] = useState('multi');
  const [multiStyle, setMultiStyle] = useState('cascade');
  const [deviceFinish, setDeviceFinish] = useState('desert'); // 'desert', 'natural', 'spaceblack', 'midnight'
  
  // Hardware Display Toggles
  const [showMenuBar, setShowMenuBar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(true);
  const [showReflection, setShowReflection] = useState(true);
  const [snapEnabled, setSnapEnabled] = useState(true);

  // Studio & 3D Parameters
  const [bgPreset, setBgPreset] = useState('white');
  const [customBgColor, setCustomBgColor] = useState('#ffffff');
  const [customBgImage, setCustomBgImage] = useState(null);
  const [aspectRatio, setAspectRatio] = useState('auto');
  const [padding, setPadding] = useState(40);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [rotateZ, setRotateZ] = useState(0);
  const [scale, setScale] = useState(1);
  const [shadowIntensity, setShadowIntensity] = useState(50);
  const [provider, setProvider] = useState('microlink');
  
  // Cloudflare error state
  const [screenshotError, setScreenshotError] = useState(null);

  // Canvas refs
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [containerBounds, setContainerBounds] = useState({ width: 900, height: 600 });

  useEffect(() => {
    if (!containerRef.current) return;
    const updateBounds = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerBounds({
          width: Math.max(rect.width - 48, 300),
          height: Math.max(rect.height - 48, 300)
        });
      }
    };

    updateBounds();
    window.addEventListener('resize', updateBounds);
    const observer = new ResizeObserver(updateBounds);
    observer.observe(containerRef.current);

    return () => {
      window.removeEventListener('resize', updateBounds);
      observer.disconnect();
    };
  }, []);

  const handleFetchScreenshot = (urlToFetch, selectedProvider = provider) => {
    if (!urlToFetch || !urlToFetch.trim()) return;

    setIsLoadingScreenshot(true);
    setScreenshotError(null);

    const pIndex = selectedProvider === 'microlink' ? 0 : selectedProvider === 'sshot' ? 1 : selectedProvider === 'thumio' ? 2 : 3;
    const desktopFallbacks = getFallbackUrls(urlToFetch, 'desktop', pIndex);
    const tabletFallbacks = getFallbackUrls(urlToFetch, 'tablet', pIndex);
    const mobileFallbacks = getFallbackUrls(urlToFetch, 'mobile', pIndex);

    if (desktopFallbacks.length > 0) {
      setScreens({
        desktop: desktopFallbacks,
        tablet: tabletFallbacks,
        mobile: mobileFallbacks
      });
      setActiveUrl(urlToFetch);

      if (mightBeCloudflared(urlToFetch)) {
        setTimeout(() => {
          setScreenshotError('cloudflare');
          setIsLoadingScreenshot(false);
        }, 4000);
        return;
      }
    }

    setTimeout(() => setIsLoadingScreenshot(false), 1200);
  };

  const handleCustomImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const customImgSrc = e.target.result;
      setScreens({
        desktop: customImgSrc,
        tablet: customImgSrc,
        mobile: customImgSrc
      });
      setActiveUrl('Custom Image Upload');
    };
    reader.readAsDataURL(file);
  };

  const handleIndividualImageUpload = (deviceType, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imgSrc = e.target.result;
      setScreens((prev) => ({
        ...prev,
        [deviceType]: imgSrc
      }));
    };
    reader.readAsDataURL(file);
  };

  const getCalculatedCanvasDimensions = () => {
    let ratio = 16 / 10;

    if (aspectRatio === '16:9') ratio = 16 / 9;
    else if (aspectRatio === '4:3') ratio = 4 / 3;
    else if (aspectRatio === '1:1') ratio = 1 / 1;
    else if (aspectRatio === '9:16') ratio = 9 / 16;
    else {
      switch (selectedLayout) {
        case 'iphone16pro':
        case 's24ultra':
        case 'pixel9pro':
          ratio = 9 / 14;
          break;
        case 'ipad':
          ratio = 4 / 3;
          break;
        case 'macbookpro':
        case 'macbookair':
        case 'safari':
        case 'chrome':
        case 'arc':
        case 'duo':
        case 'multi':
          ratio = 16 / 10;
          break;
        case 'studiodisplay':
          ratio = 16 / 11;
          break;
        default:
          ratio = 16 / 10;
      }
    }

    const maxW = containerBounds.width;
    const maxH = containerBounds.height;

    let width = maxW;
    let height = width / ratio;

    if (height > maxH) {
      height = maxH;
      width = height * ratio;
    }

    return {
      width: Math.round(width),
      height: Math.round(height),
      ratio
    };
  };

  const canvasDim = getCalculatedCanvasDimensions();

  const urlToDataUri = async (src) => {
    if (!src || typeof src !== 'string') return src;
    if (src.startsWith('data:')) return src;
    try {
      const resp = await fetch(src, { mode: 'cors', cache: 'force-cache' });
      if (!resp.ok) throw new Error('fetch failed');
      const blob = await resp.blob();
      return await new Promise((res) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.readAsDataURL(blob);
      });
    } catch {
      return new Promise((res) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const cv = document.createElement('canvas');
          cv.width = img.naturalWidth || 1;
          cv.height = img.naturalHeight || 1;
          cv.getContext('2d')?.drawImage(img, 0, 0);
          try { res(cv.toDataURL('image/png')); } catch { res(src); }
        };
        img.onerror = () => res(src);
        img.src = src + (src.includes('?') ? '&' : '?') + '_cb=' + Date.now();
      });
    }
  };

  const preloadScreensAsDataUris = async (screenMap) => {
    const resolve = async (val) => {
      if (!val) return val;
      if (Array.isArray(val)) {
        for (const url of val) {
          const uri = await urlToDataUri(url);
          if (uri && uri.startsWith('data:')) return uri;
        }
        return val[0];
      }
      return urlToDataUri(val);
    };
    return {
      desktop: await resolve(screenMap.desktop),
      tablet:  await resolve(screenMap.tablet),
      mobile:  await resolve(screenMap.mobile),
    };
  };

  const handleExportPng = async () => {
    if (!canvasRef.current || isExporting) return;
    setIsExporting(true);
    const originalScreens = screens;

    try {
      const resolvedScreens = await preloadScreensAsDataUris(screens);
      setScreens(resolvedScreens);

      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      await new Promise((res) => setTimeout(res, 200));

      const node = canvasRef.current;
      const nodeWidth = node.offsetWidth || canvasDim.width;
      const nodeHeight = node.offsetHeight || canvasDim.height;

      // 3x High-definition crisp export
      const pixelRatio = 3;

      const dataUrl = await toPng(node, {
        width: nodeWidth,
        height: nodeHeight,
        canvasWidth: Math.round(nodeWidth * pixelRatio),
        canvasHeight: Math.round(nodeHeight * pixelRatio),
        pixelRatio: pixelRatio,
        cacheBust: true,
        skipFonts: false,
        backgroundColor: bgPreset === 'transparent' ? null : (bgPreset === 'white' ? '#ffffff' : undefined),
        filter: (child) => {
          if (child?.classList?.contains('no-export')) return false;
          return true;
        },
      });

      const link = document.createElement('a');
      link.download = `mockup-${selectedLayout}-${Math.round(nodeWidth * pixelRatio)}x${Math.round(nodeHeight * pixelRatio)}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } });
    } catch (err) {
      console.error('[Export PNG] Error:', err);
      alert(`Export failed: ${err?.message || 'Unknown error'}. Try saving manually.`);
    } finally {
      setIsExporting(false);
      setTimeout(() => setScreens(originalScreens), 300);
    }
  };

  const activeBgObj = BACKGROUND_PRESETS.find((b) => b.id === bgPreset);
  const activeBgClass = (bgPreset !== 'customColor' && bgPreset !== 'customImage') ? (activeBgObj ? activeBgObj.class : 'bg-white') : '';

  const getCanvasBgStyle = () => {
    if (bgPreset === 'white') return { backgroundColor: '#ffffff' };
    if (bgPreset === 'studiowhite') return { background: 'linear-gradient(to bottom, #ffffff, #f5f5f7, #e8e8ed)' };
    if (bgPreset === 'cyber') return { background: 'linear-gradient(to bottom, #111116, #1a1a24, #0c0c10)' };
    if (bgPreset === 'aurora') return { background: 'linear-gradient(to top right, #030712, #581c87, #020617)' };
    if (bgPreset === 'sunset') return { background: 'linear-gradient(to top right, #e11d48, #9333ea, #4338ca)' };
    if (bgPreset === 'ocean') return { background: 'linear-gradient(to top right, #0891b2, #1d4ed8, #030712)' };
    if (bgPreset === 'emerald') return { background: 'linear-gradient(to top right, #065f46, #134e4a, #020617)' };
    if (bgPreset === 'pastel') return { background: 'linear-gradient(to top right, #fbcfe8, #e9d5ff, #c7d2fe)' };
    if (bgPreset === 'studio') return { background: 'linear-gradient(to bottom, #e5e7eb, #d1d5db, #9ca3af)' };
    if (bgPreset === 'transparent') return { backgroundColor: 'transparent' };
    if (bgPreset === 'customColor') return { backgroundColor: customBgColor };
    if (bgPreset === 'customImage' && customBgImage) {
      return {
        backgroundImage: `url(${customBgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    return { backgroundColor: '#ffffff' };
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#08080c] text-gray-100 font-sans selection:bg-indigo-500/30">
      <Header onExportPng={() => handleExportPng()} isExporting={isExporting} activeUrl={activeUrl} />

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        <ControlsSidebar
          urlInput={urlInput}
          setUrlInput={setUrlInput}
          onFetchScreenshot={handleFetchScreenshot}
          isLoadingScreenshot={isLoadingScreenshot}
          screens={screens}
          onCustomImageUpload={handleCustomImageUpload}
          onIndividualImageUpload={handleIndividualImageUpload}
          selectedLayout={selectedLayout}
          setSelectedLayout={setSelectedLayout}
          multiStyle={multiStyle}
          setMultiStyle={setMultiStyle}
          deviceFinish={deviceFinish}
          setDeviceFinish={setDeviceFinish}
          showMenuBar={showMenuBar}
          setShowMenuBar={setShowMenuBar}
          showStatusBar={showStatusBar}
          setShowStatusBar={setShowStatusBar}
          showReflection={showReflection}
          setShowReflection={setShowReflection}
          snapEnabled={snapEnabled}
          setSnapEnabled={setSnapEnabled}
          bgPreset={bgPreset}
          setBgPreset={setBgPreset}
          customBgColor={customBgColor}
          setCustomBgColor={setCustomBgColor}
          customBgImage={customBgImage}
          setCustomBgImage={setCustomBgImage}
          aspectRatio={aspectRatio}
          setAspectRatio={setAspectRatio}
          padding={padding}
          setPadding={setPadding}
          rotateX={rotateX}
          setRotateX={setRotateX}
          rotateY={rotateY}
          setRotateY={setRotateY}
          rotateZ={rotateZ}
          setRotateZ={setRotateZ}
          scale={scale}
          setScale={setScale}
          shadowIntensity={shadowIntensity}
          setShadowIntensity={setShadowIntensity}
          provider={provider}
          setProvider={setProvider}
        />

        {/* Canvas Workspace */}
        <main ref={containerRef} className="flex-1 relative flex items-center justify-center p-3 md:p-6 overflow-hidden bg-[#060609] bg-studio-grid">
          <div
            ref={canvasRef}
            className={`relative flex flex-col items-center justify-center transition-all duration-300 shadow-2xl rounded-2xl overflow-hidden ${activeBgClass}`}
            style={{
              ...getCanvasBgStyle(),
              boxSizing: 'border-box',
              width: `${canvasDim.width}px`,
              height: `${canvasDim.height}px`,
              margin: 'auto',
            }}
          >
            <div
              className="w-full h-full flex items-center justify-center relative overflow-hidden"
              style={{
                padding: `${padding}px`,
                boxSizing: 'border-box',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {screenshotError && !isExporting && (
                <div className="no-export absolute top-3 left-1/2 -translate-x-1/2 z-50 flex items-start gap-3 bg-amber-950/95 border border-amber-500/60 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl max-w-md w-full mx-4">
                  <Shield className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-amber-300 text-xs font-semibold mb-0.5">Cloudflare Protection Detected</p>
                    <p className="text-amber-200/70 text-[11px]">Screenshot blocked by target site security. Upload screenshot manually:</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button onClick={() => { setScreenshotError(null); document.querySelector('input[type="file"]')?.click(); }} className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-lg text-amber-300 text-[11px] font-semibold">
                        <Upload className="w-3 h-3" /> Upload Screenshot
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 3D Transformation Stage */}
              <div
                className="w-full h-full max-w-full max-h-full flex items-center justify-center relative transition-transform duration-150"
                style={{
                  transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                  transformStyle: 'preserve-3d',
                  filter: shadowIntensity > 0 ? `drop-shadow(0 ${shadowIntensity * 0.3}px ${shadowIntensity * 0.6}px rgba(0,0,0,${shadowIntensity * 0.0075}))` : 'none'
                }}
              >
                {/* 1. All-in-One Showcase */}
                {selectedLayout === 'multi' && (
                  <div className="w-full h-full max-w-full max-h-full flex items-center justify-center">
                    <MultiDeviceShowcase 
                      screens={screens}
                      deviceFinish={deviceFinish}
                      showMenuBar={showMenuBar}
                      showStatusBar={showStatusBar}
                      showReflection={showReflection}
                      multiStyle={multiStyle}
                      onSelectStyle={setMultiStyle}
                      snapEnabled={snapEnabled}
                      setSnapEnabled={setSnapEnabled}
                    />
                  </div>
                )}

                {/* 2. Laptop & Mobile Duo */}
                {selectedLayout === 'duo' && (
                  <div className="w-full max-w-4xl max-h-full flex items-end justify-center gap-4 select-none px-6">
                    <div className="flex-1 max-w-[70%] max-h-full">
                      <MacBookProFrame imageSrc={screens.desktop} finish={deviceFinish === 'natural' ? 'silver' : 'spaceblack'} showMenuBar={showMenuBar} showReflection={showReflection} />
                    </div>
                    <div className="w-[20%] mb-2 z-20">
                      <IPhone16ProFrame imageSrc={screens.mobile || screens.desktop} finish={deviceFinish} showStatusBar={showStatusBar} showReflection={showReflection} />
                    </div>
                  </div>
                )}

                {/* 3. iPhone 16 Pro Max */}
                {selectedLayout === 'iphone16pro' && (
                  <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                    <div style={{ maxHeight: '90%', maxWidth: 300, width: '100%' }}>
                      <IPhone16ProFrame imageSrc={screens.mobile || screens.desktop} finish={deviceFinish} showStatusBar={showStatusBar} showReflection={showReflection} />
                    </div>
                  </div>
                )}

                {/* 4. Samsung Galaxy S24 Ultra */}
                {selectedLayout === 's24ultra' && (
                  <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                    <div style={{ maxHeight: '90%', maxWidth: 300, width: '100%' }}>
                      <GalaxyS24UltraFrame imageSrc={screens.mobile || screens.desktop} finish={deviceFinish === 'natural' ? 'titaniumgray' : 'titaniumblack'} showStatusBar={showStatusBar} showReflection={showReflection} />
                    </div>
                  </div>
                )}

                {/* 5. Google Pixel 9 Pro */}
                {selectedLayout === 'pixel9pro' && (
                  <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                    <div style={{ maxHeight: '90%', maxWidth: 290, width: '100%' }}>
                      <Pixel9ProFrame imageSrc={screens.mobile || screens.desktop} finish={deviceFinish === 'natural' ? 'porcelain' : 'obsidian'} showStatusBar={showStatusBar} />
                    </div>
                  </div>
                )}

                {/* 6. MacBook Pro 16" (M4) */}
                {selectedLayout === 'macbookpro' && (
                  <div className="w-full max-w-3xl max-h-full px-6 flex items-center justify-center">
                    <MacBookProFrame imageSrc={screens.desktop} finish={deviceFinish === 'natural' ? 'silver' : 'spaceblack'} showMenuBar={showMenuBar} showReflection={showReflection} />
                  </div>
                )}

                {/* 7. MacBook Air 15" (M3) */}
                {selectedLayout === 'macbookair' && (
                  <div className="w-full max-w-3xl max-h-full px-6 flex items-center justify-center">
                    <MacBookAirFrame imageSrc={screens.desktop} finish={deviceFinish === 'natural' ? 'silver' : 'midnight'} showReflection={showReflection} />
                  </div>
                )}

                {/* 8. Apple Studio Display 27" */}
                {selectedLayout === 'studiodisplay' && (
                  <div className="w-full max-w-3xl max-h-full px-6 flex items-center justify-center">
                    <StudioDisplayFrame imageSrc={screens.desktop} showReflection={showReflection} />
                  </div>
                )}

                {/* 9. iPad Pro 13" (M4) */}
                {selectedLayout === 'ipad' && (
                  <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                    <div style={{ maxHeight: '90%', maxWidth: 380, width: '100%' }}>
                      <IPadFrame imageSrc={screens.tablet || screens.desktop} finish={deviceFinish} showReflection={showReflection} />
                    </div>
                  </div>
                )}

                {/* 10. Safari (macOS Sequoia) */}
                {selectedLayout === 'safari' && (
                  <div className="w-full max-w-4xl max-h-full px-6 flex items-center justify-center">
                    <SafariWindowFrame imageSrc={screens.desktop} url={activeUrl || 'https://apple.com'} theme={deviceFinish === 'natural' ? 'light' : 'dark'} />
                  </div>
                )}

                {/* 11. Google Chrome */}
                {selectedLayout === 'chrome' && (
                  <div className="w-full max-w-4xl max-h-full px-6 flex items-center justify-center">
                    <ChromeBrowserFrame imageSrc={screens.desktop} url={activeUrl || 'https://apple.com'} theme={deviceFinish === 'natural' ? 'light' : 'dark'} />
                  </div>
                )}

                {/* 12. Arc Browser */}
                {selectedLayout === 'arc' && (
                  <div className="w-full max-w-4xl max-h-full px-6 flex items-center justify-center">
                    <ArcBrowserFrame imageSrc={screens.desktop} url={activeUrl || 'https://apple.com'} theme={deviceFinish === 'natural' ? 'light' : 'dark'} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
