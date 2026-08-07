/**
 * Screenshot Service
 * Provides automated high-quality website screenshots from URLs using fallback public API endpoints.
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
 * Returns screenshot image URLs for different viewports (Desktop, Tablet, Mobile)
 * using Microlink / WordPress Mshots / Thum.io fallback services.
 */
export const getScreenshotUrls = (rawUrl) => {
  if (!rawUrl || !isValidUrl(rawUrl)) return null;
  const url = normalizeUrl(rawUrl);

  return {
    desktop: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1600&h=1000`,
      `https://image.thum.io/get/width/1600/crop/1000/${url}`
    ],
    tablet: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=820&viewport.height=1180&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=820&h=1180`,
      `https://image.thum.io/get/width/820/crop/1180/${url}`
    ],
    mobile: [
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&meta=false&embed=screenshot.url`,
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=390&h=844`,
      `https://image.thum.io/get/width/390/crop/844/${url}`
    ]
  };
};

/**
 * Default URL shown when the app first loads
 */
export const DEFAULT_URL = 'https://www.upwork.com/freelancers/samubin?mp_source=share';

/**
 * Sample Demo Screenshots for instant preview when no URL is provided
 */
export const DEFAULT_DEMO_SCREENS = {
  desktop: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&meta=false&embed=screenshot.url`,
  tablet: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&viewport.width=820&viewport.height=1180&meta=false&embed=screenshot.url`,
  mobile: `https://api.microlink.io/?url=${encodeURIComponent('https://www.upwork.com/freelancers/samubin?mp_source=share')}&screenshot=true&viewport.width=390&viewport.height=844&viewport.isMobile=true&meta=false&embed=screenshot.url`
};
