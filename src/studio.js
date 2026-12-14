export const models = {
  pro:     { label: 'MacBook Pro 16″', type: 'laptop', screen: 'desktop', w: 1400, h: 850 },
  air:     { label: 'MacBook Air 15″', type: 'laptop', screen: 'desktop', w: 1400, h: 830 },
  iphone:  { label: 'iPhone 16 Pro', type: 'phone', screen: 'mobile', w: 414, h: 854 },
  galaxy:  { label: 'Galaxy S24 Ultra', type: 'phone', screen: 'mobile', w: 414, h: 860 },
  pixel:   { label: 'Pixel 9 Pro', type: 'phone', screen: 'mobile', w: 414, h: 874 },
  ipad:    { label: 'iPad Pro 13″', type: 'tablet', screen: 'tablet', w: 820, h: 1090 },
  display: { label: 'Studio Display 27″', type: 'desktop', screen: 'desktop', w: 1400, h: 1040 },
  safari:  { label: 'Safari', type: 'browser', screen: 'desktop', w: 1400, h: 920 },
  chrome:  { label: 'Google Chrome', type: 'browser', screen: 'desktop', w: 1400, h: 960 },
  arc:     { label: 'Arc Browser', type: 'browser', screen: 'desktop', w: 1400, h: 900 },
}

export const groups = {
  multi: 'Multi', laptop: 'Laptop', phone: 'Phone', tablet: 'Tablet', desktop: 'Desktop', browser: 'Browser',
}

export const layouts = {
  duo: 'MacBook Pro + iPhone 16 Pro',
  airDuo: 'MacBook Air + Pixel 9 Pro',
  tabletDuo: 'iPad Pro + iPhone 16 Pro',
  trio: 'MacBook + iPad + iPhone',
  cascade: 'Studio cascade · 4 devices',
  horizon: 'Side by side · 4 devices',
  floating: 'Floating · 4 devices',
}

export const groupFor = id => models[id]?.type ?? 'multi'

export const ratios = {
  '16:10': [1600, 1000], '16:9': [1600, 900], '4:3': [1600, 1200], '3:2': [1500, 1000],
  '1:1': [1200, 1200], '4:5': [1080, 1350], '9:16': [900, 1600],
}

export const finishes = {
  silver: ['Silver', '#c2c3c8', '#74747e'],
  black: ['Space black', '#4d4e55', '#212126'],
  midnight: ['Midnight', '#495976', '#22293f'],
  desert: ['Desert titanium', '#e2c6ad', '#907563'],
}

export const backgrounds = {
  dawn: ['Alpenglow', 'radial-gradient(ellipse 76% 95% at 92% 0%, #ffdebd 0%, #ffd4cd 32%, transparent 74%), radial-gradient(ellipse 84% 96% at 0% 98%, #92b1ff, transparent 76%), linear-gradient(136deg, #c8c5ff 5%, #f1d5fa 55%, #b099fa 100%)'],
  sky: ['Sky', 'linear-gradient(145deg, #bef3ff, #7eb7fc 54%, #6686ee)'],
  coral: ['Coral', 'linear-gradient(138deg, #ffe1aa, #ffae92 50%, #ff799a)'],
  violet: ['Lavender', 'linear-gradient(145deg, #f2dafa, #b59afd 56%, #8265ed)'],
  mint: ['Mint', 'linear-gradient(145deg, #cffaca, #81e0d1 51%, #60b6da)'],
  sand: ['Sand', 'linear-gradient(140deg, #fff1da, #ffda99 56%, #ffa770)'],
  purple: ['Aurora', 'linear-gradient(145deg, #ff93cf, #985aef 50%, #4157db)'],
  ocean: ['Ocean', 'linear-gradient(145deg, #60d8ec, #326df0 57%, #1f2783)'],
  night: ['Midnight', 'linear-gradient(135deg, #515569, #161722)'],
  silver: ['Silver', 'linear-gradient(135deg, #f0f1f5, #bac0ca)'],
  white: ['Pure white', '#ffffff'],
  clear: ['Transparent', 'transparent'],
  sunset: ['Sunset', 'linear-gradient(135deg, #ffbe65, #f8567c, #853fda)'],
  forest: ['Emerald', 'linear-gradient(145deg, #8de8ad, #129093, #052531)'],
  iris: ['Iris', 'radial-gradient(at left bottom, #ffad98, transparent 68%), linear-gradient(135deg, #f7d4ff, #897dfa)'],
  studio: ['Studio white', 'linear-gradient(#fff, #e8e8ed)'],
  plum: ['Plum', 'linear-gradient(145deg, #e7bafb, #571980 61%, #120d31)'],
  graphite: ['Graphite', '#1c1c20'],
}

export const transforms = { size: 100, shadow: 55, tiltX: 0, tiltY: 0, rotation: 0, offsets: {} }
export const initialProject = {
  name: 'Untitled mockup', layout: 'duo', ratio: '16:10', finish: 'silver',
  menu: false, status: true, glare: false, snap: true, darkBrowser: false,
  background: 'dawn', color: '#b0bdfa', wallpaper: null,
  url: '', address: null, screens: {}, fit: 'cover', ...transforms,
}

export function backgroundStyle(project) {
  if (project.background === 'photo') return { background: 'url("' + project.wallpaper + '") center / cover no-repeat' }
  return { background: backgrounds[project.background]?.[1] ?? project.color }
}

// Composition coordinates are in a 1600 × 1000 design space, anchored to each device's base.
function composition(id, x, base, width, angle = 0) {
  const height = width * models[id].h / models[id].w
  return { id, x: x + width / 2, y: base - height / 2, width, height, angle }
}
const presets = {
  duo: [composition('pro', 144, 841, 1200), composition('iphone', 1186, 889, 251)],
  airDuo: [composition('air', 144, 841, 1200), composition('pixel', 1186, 889, 251)],
  tabletDuo: [composition('ipad', 404, 870, 580), composition('iphone', 920, 903, 268)],
  trio: [composition('pro', 345, 790, 1040), composition('ipad', 86, 846, 360), composition('iphone', 1270, 860, 220)],
  cascade: [composition('display', 382, 799, 890), composition('ipad', 68, 823, 342), composition('pro', 853, 850, 684), composition('iphone', 364, 897, 175)],
  horizon: [composition('display', 515, 727, 616), composition('ipad', 217, 727, 275), composition('pro', 1135, 727, 430), composition('iphone', 38, 727, 154)],
  floating: [composition('display', 399, 748, 816, 3), composition('ipad', 94, 814, 326, -8), composition('pro', 825, 861, 670, 6), composition('iphone', 406, 854, 183, -4)],
}

// For vertical stories, use two rows to keep each screen readable.
const portrait = {
  duo: [composition('pro', 45, 686, 810), composition('iphone', 301, 1238, 298)],
  airDuo: [composition('air', 45, 686, 810), composition('pixel', 301, 1238, 298)],
  trio: [composition('pro', 45, 660, 810), composition('ipad', 114, 1235, 443), composition('iphone', 544, 1249, 241)],
  cascade: [composition('display', 119, 635, 662), composition('pro', 67, 847, 766), composition('ipad', 168, 1250, 342), composition('iphone', 525, 1268, 196)],
  floating: [composition('display', 139, 590, 622, -5), composition('pro', 135, 862, 686, 5), composition('ipad', 154, 1270, 325, -5), composition('iphone', 535, 1278, 199, 4)],
}

export function scene(project) {
  const [width, height] = ratios[project.ratio]
  const single = models[project.layout]
  const vertical = width < height && portrait[project.layout]
  const items = single ? [composition(project.layout, 0, single.h, single.w)] : vertical || presets[project.layout]
  const scale = single
    ? Math.min(width * 0.82 / single.w, height * 0.8 / single.h)
    : vertical ? Math.min(width / 900, height / 1340) : Math.min(width / 1600, height / 1000)
  return items.map((item, i) => {
    const offset = project.offsets[item.id] ?? {}
    const factor = scale * project.size / 100
    return {
      id: item.id, angle: item.angle, z: offset.z ?? i,
      x: width / 2 + (single ? 0 : (item.x - (vertical ? 450 : 800)) * factor) + (offset.x || 0),
      y: height / 2 + (single ? 0 : (item.y - (vertical ? 720 : 500)) * factor) + (offset.y || 0),
      w: item.width * factor * (offset.scale ?? 1),
      h: item.height * factor * (offset.scale ?? 1),
    }
  })
}

export const clamp = (value, min, max) => Math.max(min, Math.min(value, max))
