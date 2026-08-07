/**
 * Screenshot Service
 * Multi-provider screenshot generation with mobile support and Cloudflare awareness.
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
 * 
 * IMPORTANT NOTES:
 * - Microlink: Supports true mobile rendering (isMobile=true, deviceScaleFactor)
 * - mShots (WordPress): Only desktop, cropped to given width — NOT real mobile
 * - Thum.io: Only desktop crop — NOT real mobile
 * 
 * For mobile/tablet, we always prefer Microlink.
 * If Cloudflare blocks a site, no API can bypass it from the client side.
 */
export const getScreenshotUrls = (rawUrl) => {
  if (!rawUrl || !isValidUrl(rawUrl)) return null;
  const url = normalizeUrl(rawUrl);

  return {
    // Desktop — all three providers work
    desktop: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1600&h=1000`,
      `https://image.thum.io/get/width/1600/crop/1000/${url}`
    ],
    // Tablet — Microlink renders real tablet layout; others just crop
    tablet: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=820&viewport.height=1180&viewport.isMobile=true&meta=false&embed=screenshot.url`,
      // fallback: desktop crop at tablet width (not real mobile layout)
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=820&h=1180`,
      `https://image.thum.io/get/width/820/crop/1180/${url}`
    ],
    // Mobile — ONLY Microlink supports true mobile rendering
    // mshots/thum.io cannot render mobile layout, so we always use Microlink for mobile
    mobile: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&viewport.deviceScaleFactor=3&meta=false&embed=screenshot.url`,
      // fallback: still microlink (best we can do without paid API)
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&meta=false&embed=screenshot.url`,
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=375&viewport.height=812&viewport.isMobile=true&meta=false&embed=screenshot.url`
    ]
  };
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
 * Sample Demo Screenshots for instant preview when no URL is provided
 */
export const DEFAULT_DEMO_SCREENS = {
  desktop: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&meta=false&embed=screenshot.url`,
  tablet: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&viewport.width=820&viewport.height=1180&viewport.isMobile=true&meta=false&embed=screenshot.url`,
  mobile: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&viewport.deviceScaleFactor=3&meta=false&embed=screenshot.url`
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
