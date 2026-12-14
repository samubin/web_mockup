export const providers = { auto: 'Automatic', microlink: 'Microlink', thumio: 'Thum.io', mshots: 'WordPress mShots', sshot: 'S-shot' }

export function normalizeUrl(value) {
  const text = value.trim()
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(text) ? text : 'https://' + text)
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || !url.hostname.includes('.') ||
        /^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(url.hostname) ||
        /[\s\\]/.test(text) || text.includes('://') && !/^https?:\/\//i.test(text)) throw new Error()
    return url.href
  } catch {
    throw new Error('Enter a public website URL, like example.com.')
  }
}

function endpoints(url, screen) {
  const [w, h] = { desktop: [1600, 1000], tablet: [820, 1180], mobile: [390, 844] }[screen]
  const encoded = encodeURIComponent(url)
  const mobile = screen !== 'desktop' ? '&viewport.isMobile=true&viewport.hasTouch=true&viewport.deviceScaleFactor=2' : ''
  return {
    microlink: `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=${w}&viewport.height=${h}${mobile}`,
    thumio: `https://image.thum.io/get/noanimate/viewportWidth/${w}/width/${w}/crop/${h}/${url}`,
    mshots: `https://s0.wp.com/mshots/v1/${encoded}?w=${w}&h=${h}`,
    sshot: `https://mini.s-shot.ru/${w}x${h}/PNG/${w}/?${url}`,
  }
}

// Keep all images self-contained so exports never need to contact an external server.
export async function readImage(file) {
  if (!/^image\/(png|jpeg|webp|avif|gif)$/i.test(file.type)) throw new Error('Choose a PNG, JPG, WebP, GIF or AVIF image.')
  if (file.size > 20 * 1024 * 1024) throw new Error('Choose an image smaller than 20 MB.')
  const src = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('This image could not be read.'))
    reader.readAsDataURL(file)
  })
  const image = new Image()
  image.src = src
  try {
    await image.decode()
  } catch {
    throw new Error('This image could not be opened.')
  }
  if (image.naturalWidth < 10 || image.naturalHeight < 10) throw new Error('This image is too small.')
  return src
}

async function captureScreen(url, screen, provider, signal) {
  const urls = endpoints(url, screen)
  const order = provider === 'auto' ? Object.keys(urls) : [provider]
  for (const key of order) {
    try {
      const response = await fetch(urls[key], {
        signal: AbortSignal.any([signal, AbortSignal.timeout(provider === 'auto' ? 10000 : 25000)]),
        referrerPolicy: 'no-referrer',
      })
      if (response.status !== 200) continue
      return await readImage(await response.blob())
    } catch {
      if (signal.aborted) throw signal.reason
    }
  }
  return null
}

export async function captureSite(url, provider, signal) {
  const keys = ['desktop', 'mobile', 'tablet']
  const results = await Promise.all(keys.map(key => captureScreen(url, key, provider, signal)))
  const fallback = results.find(Boolean)
  if (!fallback) throw new Error('Capture failed. Try another provider or upload a screenshot.')
  return {
    screens: Object.fromEntries(keys.map((key, i) => [key, results[i] || fallback])),
    missing: keys.filter((_, i) => !results[i]),
  }
}
