import React, { useState, useRef } from 'react';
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
import { getScreenshotUrls, DEFAULT_DEMO_SCREENS, DEFAULT_URL } from './services/screenshotService';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Download, Sparkles, RefreshCw } from 'lucide-react';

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
  const [deviceTheme, setDeviceTheme] = useState('dark'); // 'dark' or 'light'
  const [bgPreset, setBgPreset] = useState('cyber');
  const [customBg, setCustomBg] = useState(null);
  const [aspectRatio, setAspectRatio] = useState('auto');
  const [padding, setPadding] = useState(40);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [scale, setScale] = useState(1);
  const [provider, setProvider] = useState('microlink');

  // Canvas export reference
  const canvasRef = useRef(null);

  // Fetch website screenshots from API
  const handleFetchScreenshot = (urlToFetch, selectedProvider = provider) => {
    if (!urlToFetch || !urlToFetch.trim()) return;

    setIsLoadingScreenshot(true);
    const urls = getScreenshotUrls(urlToFetch);

    if (urls) {
      // Set screenshot URLs with fallback options based on selected provider
      const pIndex = selectedProvider === 'microlink' ? 0 : selectedProvider === 'mshots' ? 1 : 2;
      setScreens({
        desktop: urls.desktop[pIndex],
        tablet: urls.tablet[pIndex],
        mobile: urls.mobile[pIndex]
      });
      setActiveUrl(urlToFetch);
    }
    
    // Brief loading delay simulation for UX feedback
    setTimeout(() => {
      setIsLoadingScreenshot(false);
    }, 1200);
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
        cacheBust: true,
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
  const activeBgClass = activeBgObj ? activeBgObj.class : 'bg-slate-900';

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
          deviceTheme={deviceTheme}
          setDeviceTheme={setDeviceTheme}
          bgPreset={bgPreset}
          setBgPreset={setBgPreset}
          customBg={customBg}
          setCustomBg={setCustomBg}
          aspectRatio={aspectRatio}
          setAspectRatio={setAspectRatio}
          padding={padding}
          setPadding={setPadding}
          rotateX={rotateX}
          setRotateX={setRotateX}
          rotateY={rotateY}
          setRotateY={setRotateY}
          scale={scale}
          setScale={setScale}
          provider={provider}
          setProvider={setProvider}
        />

        {/* Right Canvas Mockup Workspace */}
        <main className="flex-1 relative flex flex-col items-stretch overflow-hidden bg-[#09090c]">
          
          {/* Export Canvas Container — fills entire area */}
          <div
            ref={canvasRef}
            className={`flex-1 relative flex items-center justify-center transition-all duration-300 ${activeBgClass}`}
            style={{
              padding: `${padding}px`,
              minHeight: 0,
              transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* 1. All-in-One Multi-Device Layout */}
            {selectedLayout === 'multi' && (
              <div className="w-full h-full flex items-center justify-center">
                <MultiDeviceShowcase 
                  screens={screens}
                  deviceTheme={deviceTheme}
                  onDownloadDark={() => handleExportPng('dark')}
                  onDownloadLight={() => handleExportPng('light')}
                  showDownloadButtons={true}
                />
              </div>
            )}

            {/* 2. Laptop & Mobile Duo */}
            {selectedLayout === 'duo' && (
              <div className="w-full max-w-4xl flex items-end justify-center gap-4 select-none px-10">
                <div className="flex-1 max-w-[70%] transition-transform hover:scale-[1.01]">
                  <MacBookFrame imageSrc={screens.desktop} theme={deviceTheme} />
                </div>
                <div className="w-[20%] mb-2 z-20 transition-transform hover:scale-[1.03]">
                  <IPhoneFrame imageSrc={screens.mobile || screens.desktop} theme={deviceTheme} />
                </div>
              </div>
            )}

            {/* 3. Safari Window Frame */}
            {selectedLayout === 'browser' && (
              <div className="w-full max-w-4xl px-6">
                <SafariWindowFrame 
                  imageSrc={screens.desktop} 
                  url={activeUrl || 'https://espn.com'} 
                  theme={deviceTheme} 
                />
              </div>
            )}

            {/* 4. iMac Focus */}
            {selectedLayout === 'imac' && (
              <div className="w-full max-w-3xl px-16 flex justify-center">
                <IMacFrame imageSrc={screens.desktop} theme={deviceTheme} />
              </div>
            )}

            {/* 5. MacBook Focus */}
            {selectedLayout === 'macbook' && (
              <div className="w-full max-w-3xl px-14 flex justify-center">
                <MacBookFrame imageSrc={screens.desktop} theme={deviceTheme} />
              </div>
            )}

            {/* 6. iPhone Focus */}
            {selectedLayout === 'iphone' && (
              <div className="h-full flex items-center justify-center">
                <div style={{ maxHeight: '75%', maxWidth: 300 }}>
                  <IPhoneFrame imageSrc={screens.mobile || screens.desktop} theme={deviceTheme} />
                </div>
              </div>
            )}

            {/* 7. iPad Focus */}
            {selectedLayout === 'ipad' && (
              <div className="h-full flex items-center justify-center">
                <div style={{ maxHeight: '75%', maxWidth: 420 }}>
                  <IPadFrame imageSrc={screens.tablet || screens.desktop} theme={deviceTheme} />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
