/**
 * Screenshot Service
 * Multi-provider screenshot generation with mobile & tablet support, Cloudflare awareness, and automatic fallbacks.
 */

// Normalizes URL by ensuring https protocol
export const normalizeUrl = (url) => {
  if (!url) return '';
  let cleanUrl = url.trim();
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = 'https://' + cleanUrl;
  }
  return cleanUrl;
};

// Validates URL format
export const isValidUrl = (url) => {
  try {
    const normalized = normalizeUrl(url);
    new URL(normalized);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * Returns screenshot image URLs for different viewports.
 * Providers:
 * 0: Microlink API (high fidelity, responsive viewport emulation)
 * 1: WordPress mShots (super fast, high availability)
 * 2: Thum.io (fast crop renderer)
 */
export const getScreenshotUrls = (rawUrl) => {
  if (!rawUrl || !isValidUrl(rawUrl)) return null;
  const url = normalizeUrl(rawUrl);
  const encodedUrl = encodeURIComponent(url);

  return {
    desktop: [
      `https://api.microlink.io/?url=${encodedUrl}&screenshot=true&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodedUrl}?w=1600&h=1000`,
      `https://image.thum.io/get/width/1600/crop/1000/${url}`
    ],
    tablet: [
      `https://api.microlink.io/?url=${encodedUrl}&screenshot=true&viewport.width=820&viewport.height=1180&viewport.isMobile=true&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodedUrl}?w=820&h=1180`,
      `https://image.thum.io/get/width/820/crop/1180/${url}`
    ],
    mobile: [
      `https://api.microlink.io/?url=${encodedUrl}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&viewport.deviceScaleFactor=2&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodedUrl}?w=390&h=844`,
      `https://image.thum.io/get/width/390/crop/844/${url}`
    ]
  };
};

/**
 * Returns an ordered array of fallback URLs for a given device type and selected provider index.
 */
export const getFallbackUrls = (rawUrl, deviceType = 'desktop', preferredProviderIndex = 0) => {
  const allUrls = getScreenshotUrls(rawUrl);
  if (!allUrls || !allUrls[deviceType]) return [];

  const providerUrls = allUrls[deviceType];
  const preferred = providerUrls[preferredProviderIndex] || providerUrls[0];
  const remaining = providerUrls.filter((_, idx) => idx !== preferredProviderIndex);

  return [preferred, ...remaining];
};

/**
 * Checks if an image URL actually loaded valid image data.
 * Used to detect Cloudflare challenge pages or API errors.
 */
export const checkImageLoads = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      // Cloudflare returns a tiny HTML page — check if it has suspicious dimensions
      const suspicious = img.naturalWidth < 50 || img.naturalHeight < 50;
      resolve(!suspicious);
    };
    img.onerror = () => resolve(false);
    img.src = src;
  });

/**
 * Default URL shown when the app first loads
 */
export const DEFAULT_URL = 'https://www.upwork.com/freelancers/samubin?mp_source=share';

/**
 * Sample Demo Screenshots for instant preview when no URL is provided.
 */
export const DEFAULT_DEMO_SCREENS = {
  desktop: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
  tablet: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
  mobile: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'
};

/**
 * Known Cloudflare-protected domains (partial list for UX hints)
 */
export const CLOUDFLARE_HINTS = [
  'cloudflare', 'discord', 'twitter', 'x.com', 'facebook', 'instagram',
  'tiktok', 'reddit', 'shopify', 'medium', 'notion', 'linkedin'
];

export const mightBeCloudflared = (url) => {
  const lower = url.toLowerCase();
  return CLOUDFLARE_HINTS.some(h => lower.includes(h));
};

