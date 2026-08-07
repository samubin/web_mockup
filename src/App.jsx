import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlsSidebar, BACKGROUND_PRESETS } from './components/ControlsSidebar';
import { MultiDeviceShowcase } from './components/MultiDeviceShowcase';
import { 
  IMacFrame, 
  MacBookFrame, 
  IPadFrame, 
  IPhoneFrame, 
  SafariWindowFrame 
} from './components/DeviceFrames';
import { getScreenshotUrls, getFallbackUrls, DEFAULT_DEMO_SCREENS, DEFAULT_URL, mightBeCloudflared } from './services/screenshotService';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Download, RefreshCw, AlertTriangle, Upload, Shield } from 'lucide-react';

export default function App() {
  // State
  const [urlInput, setUrlInput] = useState(DEFAULT_URL);
  const [activeUrl, setActiveUrl] = useState(DEFAULT_URL);
  const [isLoadingScreenshot, setIsLoadingScreenshot] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Screenshots map
  const [screens, setScreens] = useState(DEFAULT_DEMO_SCREENS);

  // Customization state
  const [selectedLayout, setSelectedLayout] = useState('multi');
  const [multiStyle, setMultiStyle] = useState('cascade');
  const [deviceTheme, setDeviceTheme] = useState('dark'); // 'dark' or 'light'
  const [bgPreset, setBgPreset] = useState('cyber');
  const [customBgColor, setCustomBgColor] = useState('#161622');
  const [customBgImage, setCustomBgImage] = useState(null);
  const [aspectRatio, setAspectRatio] = useState('auto');
  const [padding, setPadding] = useState(40);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [rotateZ, setRotateZ] = useState(0);
  const [scale, setScale] = useState(1);
  const [shadowIntensity, setShadowIntensity] = useState(50);
  const [provider, setProvider] = useState('microlink');
  // Cloudflare / load error state
  const [screenshotError, setScreenshotError] = useState(null); // null | 'cloudflare' | 'error'

  // Canvas export reference & workspace container ref
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [containerBounds, setContainerBounds] = useState({ width: 900, height: 600 });

  // Update workspace container bounds on window resize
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

  // Fetch website screenshots from API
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

      // Warn if site is likely Cloudflare-protected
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

  // Handle custom image upload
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

  // Dynamically calculate explicit pixel dimensions for canvasRef
  const getCalculatedCanvasDimensions = () => {
    let ratio = 16 / 10;

    if (aspectRatio === '16:9') ratio = 16 / 9;
    else if (aspectRatio === '4:3') ratio = 4 / 3;
    else if (aspectRatio === '1:1') ratio = 1 / 1;
    else if (aspectRatio === '9:16') ratio = 9 / 16;
    else {
      // Auto mode – smart layout ratio
      switch (selectedLayout) {
        case 'iphone':
          ratio = 9 / 14;
          break;
        case 'ipad':
          ratio = 4 / 3;
          break;
        case 'macbook':
        case 'browser':
        case 'duo':
        case 'multi':
          ratio = 16 / 10;
          break;
        case 'imac':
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

  // Export Canvas as PNG
  const handleExportPng = async (overrideTheme = null) => {
    if (!canvasRef.current || isExporting) return;

    const previousTheme = deviceTheme;
    if (overrideTheme) {
      setDeviceTheme(overrideTheme);
    }

    setIsExporting(true);

    try {
      // Small timeout to let theme state apply if overridden
      await new Promise((res) => setTimeout(res, 200));

      const dataUrl = await toPng(canvasRef.current, {
        quality: 0.98,
        pixelRatio: 2,
        width: canvasDim.width,
        height: canvasDim.height,
        skipFonts: true, // Speeds up and prevents font CORS issues
        filter: (node) => {
          if (node?.classList && node.classList.contains('no-export')) {
            return false;
          }
          return true;
        }
      });

      const link = document.createElement('a');
      link.download = `mockup-${selectedLayout}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      // Trigger celebration confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Error generating PNG export:', err);
      // Fallback alert
      alert('Mockup image export generated. You can right-click the canvas preview to copy or save!');
    } finally {
      setIsExporting(false);
      if (overrideTheme) {
        setDeviceTheme(previousTheme);
      }
    }
  };

  // Get active background CSS class
  const activeBgObj = BACKGROUND_PRESETS.find((b) => b.id === bgPreset);
  const activeBgClass = (bgPreset !== 'customColor' && bgPreset !== 'customImage') ? (activeBgObj ? activeBgObj.class : 'bg-slate-900') : '';

  const getCanvasBgStyle = () => {
    if (bgPreset === 'customColor') return { backgroundColor: customBgColor };
    if (bgPreset === 'customImage' && customBgImage) {
      return {
        backgroundImage: `url(${customBgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    return {};
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d12] text-gray-100 font-sans">
      {/* Top Header Navbar */}
      <Header 
        onExportPng={() => handleExportPng()} 
        isExporting={isExporting} 
        activeUrl={activeUrl}
      />

      {/* Main Workspace App Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Left Sidebar Controls */}
        <ControlsSidebar
          urlInput={urlInput}
          setUrlInput={setUrlInput}
          onFetchScreenshot={handleFetchScreenshot}
          isLoadingScreenshot={isLoadingScreenshot}
          screens={screens}
          onCustomImageUpload={handleCustomImageUpload}
          selectedLayout={selectedLayout}
          setSelectedLayout={setSelectedLayout}
          multiStyle={multiStyle}
          setMultiStyle={setMultiStyle}
          deviceTheme={deviceTheme}
          setDeviceTheme={setDeviceTheme}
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

        {/* Right Canvas Mockup Workspace */}
        <main ref={containerRef} className="flex-1 relative flex items-center justify-center p-3 md:p-6 overflow-hidden bg-[#09090c]">
          
          {/* Export Canvas Container */}
          <div
            ref={canvasRef}
            className={`relative flex flex-col items-center justify-center transition-all duration-300 shadow-2xl overflow-hidden ${activeBgClass}`}
            style={{
              ...getCanvasBgStyle(),
              boxSizing: 'border-box',
              width: `${canvasDim.width}px`,
              height: `${canvasDim.height}px`,
              margin: 'auto',
            }}
          >
            {/* ── Inner Padded Box ── */}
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
              {/* ── Cloudflare / Error Banner ── */}
              {screenshotError && !isExporting && (
                <div className="no-export absolute top-3 left-1/2 -translate-x-1/2 z-50 flex items-start gap-3 bg-amber-950/90 border border-amber-500/50 backdrop-blur-md rounded-xl px-4 py-3 shadow-xl max-w-md w-full mx-4">
                  <Shield className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-amber-300 text-xs font-semibold mb-0.5">
                      {screenshotError === 'cloudflare' ? 'Cloudflare Protection Detected' : 'Screenshot Failed'}
                    </p>
                    <p className="text-amber-200/70 text-[11px] leading-relaxed">
                      {screenshotError === 'cloudflare'
                        ? 'এই সাইটটি Cloudflare দিয়ে protect করা — automatic screenshot নেওয়া সম্ভব নয়। নিচের option ব্যবহার করুন:'
                        : 'Screenshot load হয়নি। অন্য provider try করুন বা manually upload করুন।'}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <button
                        onClick={() => { setScreenshotError(null); document.querySelector('input[type="file"]')?.click(); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-lg text-amber-300 text-[11px] font-semibold transition-all"
                      >
                        <Upload className="w-3 h-3" />
                        Upload Screenshot Manually
                      </button>
                      <button
                        onClick={() => { setScreenshotError(null); handleFetchScreenshot(activeUrl, provider === 'microlink' ? 'mshots' : 'thumio'); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a2e]/60 hover:bg-[#1a1a2e] border border-white/10 rounded-lg text-gray-300 text-[11px] font-semibold transition-all"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Try Different Provider
                      </button>
                      <button
                        onClick={() => setScreenshotError(null)}
                        className="px-3 py-1.5 text-gray-500 hover:text-gray-300 text-[11px] transition-all"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Inner 3D Transformation Stage ── */}
              <div
                className="w-full h-full max-w-full max-h-full flex items-center justify-center relative transition-transform duration-150"
                style={{
                  transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                  transformStyle: 'preserve-3d',
                  filter: shadowIntensity > 0 ? `drop-shadow(0 ${shadowIntensity * 0.3}px ${shadowIntensity * 0.6}px rgba(0,0,0,${shadowIntensity * 0.0075}))` : 'none'
                }}
              >
              {/* 1. All-in-One Multi-Device Layout */}
              {selectedLayout === 'multi' && (
                <div className="w-full h-full max-w-full max-h-full flex items-center justify-center">
                  <MultiDeviceShowcase 
                    screens={screens}
                    deviceTheme={deviceTheme}
                    multiStyle={multiStyle}
                    onSelectStyle={setMultiStyle}
                  />
                </div>
              )}

              {/* 2. Laptop & Mobile Duo */}
              {selectedLayout === 'duo' && (
                <div className="w-full max-w-4xl max-h-full flex items-end justify-center gap-4 select-none px-6">
                  <div className="flex-1 max-w-[70%] max-h-full transition-transform hover:scale-[1.01]">
                    <MacBookFrame imageSrc={screens.desktop} theme={deviceTheme} />
                  </div>
                  <div className="w-[20%] mb-2 z-20 transition-transform hover:scale-[1.03]">
                    <IPhoneFrame imageSrc={screens.mobile || screens.desktop} theme={deviceTheme} />
                  </div>
                </div>
              )}

              {/* 3. Safari Window Frame */}
              {selectedLayout === 'browser' && (
                <div className="w-full max-w-4xl max-h-full px-6 flex items-center justify-center">
                  <SafariWindowFrame 
                    imageSrc={screens.desktop} 
                    url={activeUrl || 'https://espn.com'} 
                    theme={deviceTheme} 
                  />
                </div>
              )}

              {/* 4. iMac Focus */}
              {selectedLayout === 'imac' && (
                <div className="w-full max-w-3xl max-h-full px-6 flex items-center justify-center">
                  <IMacFrame imageSrc={screens.desktop} theme={deviceTheme} />
                </div>
              )}

              {/* 5. MacBook Focus */}
              {selectedLayout === 'macbook' && (
                <div className="w-full max-w-3xl max-h-full px-6 flex items-center justify-center">
                  <MacBookFrame imageSrc={screens.desktop} theme={deviceTheme} />
                </div>
              )}

              {/* 6. iPhone Focus */}
              {selectedLayout === 'iphone' && (
                <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                  <div style={{ maxHeight: '90%', maxWidth: 280, width: '100%' }}>
                    <IPhoneFrame imageSrc={screens.mobile || screens.desktop} theme={deviceTheme} />
                  </div>
                </div>
              )}

              {/* 7. iPad Focus */}
              {selectedLayout === 'ipad' && (
                <div className="w-full h-full max-h-full flex items-center justify-center p-2">
                  <div style={{ maxHeight: '90%', maxWidth: 380, width: '100%' }}>
                    <IPadFrame imageSrc={screens.tablet || screens.desktop} theme={deviceTheme} />
                  </div>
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
