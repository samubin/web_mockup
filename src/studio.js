export const models = {
  pro:     { label: 'MacBook Pro 16″', type: 'laptop', screen: 'desktop', w: 1400, h: 850 },
  air:     { label: 'MacBook Air 15″', type: 'laptop', screen: 'desktop', w: 1400, h: 830 },
  xps:     { label: 'Dell XPS 13', type: 'laptop', screen: 'desktop', w: 1400, h: 872 },
  thinkpad:{ label: 'ThinkPad X1 Carbon', type: 'laptop', screen: 'desktop', w: 1400, h: 895 },
  surface: { label: 'Surface Laptop 13.8″', type: 'laptop', screen: 'desktop', w: 1400, h: 922 },
  iphone:  { label: 'iPhone 16 Pro', type: 'phone', screen: 'mobile', w: 414, h: 854 },
  galaxy:  { label: 'Galaxy S24 Ultra', type: 'phone', screen: 'mobile', w: 414, h: 860 },
  pixel:   { label: 'Pixel 9 Pro', type: 'phone', screen: 'mobile', w: 414, h: 874 },
  max:     { label: 'iPhone 17 Pro Max', type: 'phone', screen: 'mobile', w: 414, h: 865 },
  mini:    { label: 'iPhone 13 mini', type: 'phone', screen: 'mobile', w: 414, h: 847 },
  ultra:   { label: 'Galaxy S25 Ultra', type: 'phone', screen: 'mobile', w: 414, h: 867 },
  oneplus: { label: 'OnePlus 13', type: 'phone', screen: 'mobile', w: 414, h: 895 },
  ipad:    { label: 'iPad Pro 13″', type: 'tablet', screen: 'tablet', w: 820, h: 1090 },
  ipadAir: { label: 'iPad Air 11″', type: 'tablet', screen: 'tablet', w: 820, h: 1170 },
  ipadMini:{ label: 'iPad mini', type: 'tablet', screen: 'tablet', w: 820, h: 1200 },
  tab:     { label: 'Galaxy Tab S10 Ultra', type: 'tablet', screen: 'tablet', w: 820, h: 1280 },
  display: { label: 'Studio Display 27″', type: 'desktop', screen: 'desktop', w: 1400, h: 1040 },
  imac:    { label: 'iMac 24″', type: 'desktop', screen: 'desktop', w: 1400, h: 1170 },
  dell:    { label: 'Dell UltraSharp 27″', type: 'desktop', screen: 'desktop', w: 1400, h: 1060 },
  lg:      { label: 'LG UltraWide 34″', type: 'desktop', screen: 'desktop', w: 1400, h: 852 },
  safari:  { label: 'Safari', type: 'browser', screen: 'desktop', w: 1400, h: 920 },
  chrome:  { label: 'Google Chrome', type: 'browser', screen: 'desktop', w: 1400, h: 960 },
  arc:     { label: 'Arc Browser', type: 'browser', screen: 'desktop', w: 1400, h: 900 },
}

export const groups = {
  multi: 'Multi', laptop: 'Laptop', phone: 'Phone', tablet: 'Tablet', desktop: 'Desktop', browser: 'Browser',
}

export const combos = {
  pcTrio: { name: 'PC + Tablet + Phone', ids: ['dell', 'tab', 'ultra'] },
  windowsTrio: { name: 'Laptop + Tablet + Phone', ids: ['xps', 'tab', 'pixel'] },
  appleTrio: { name: 'iMac + iPad Air + iPhone', ids: ['imac', 'ipadAir', 'max'] },
  surfaceDuo: { name: 'Surface Laptop + OnePlus', ids: ['surface', 'oneplus'] },
  pcDuo: { name: 'UltraWide + Galaxy S25 Ultra', ids: ['lg', 'ultra'] },
  desk: { name: 'ThinkPad + UltraSharp', ids: ['thinkpad', 'dell'], arrangement: 'row' },
  phones: { name: 'iPhone + Galaxy + Pixel', ids: ['max', 'ultra', 'pixel'], arrangement: 'row' },
  tablets: { name: 'iPad Air + Galaxy Tab', ids: ['ipadAir', 'tab'], arrangement: 'row' },
  studio: { name: 'Windows studio · 4 devices', ids: ['dell', 'thinkpad', 'tab', 'ultra'] },
}

export const layouts = {
  duo: 'MacBook Pro + iPhone 16 Pro',
  trio: 'MacBook + iPad + iPhone',
  ...Object.fromEntries(Object.entries(combos).map(([id, combo]) => [id, combo.name])),
  airDuo: 'MacBook Air + Pixel 9 Pro',
  tabletDuo: 'iPad Pro + iPhone 16 Pro',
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
  name: 'Untitled mockup', layout: 'duo', ratio: '16:10', finish: 'silver', demo: 'alpine',
  menu: false, status: true, glare: false, snap: true, darkBrowser: false,
  background: 'dawn', color: '#b0bdfa', wallpaper: null,
  url: '', address: null, screens: {}, fit: 'cover', combos: {}, ...transforms,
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

// Reuse the hand-placed compositions when the chosen device types match.
function showcase(ids, vertical) {
  const byType = new Map(ids.map(id => [models[id].type, id]))
  if (byType.size !== ids.length || !byType.has('phone')) return
  let template
  if (ids.length === 4) template = 'cascade'
  if (ids.length === 3 && byType.has('tablet')) template = 'trio'
  if (ids.length === 2) template = byType.has('tablet') ? 'tabletDuo' : 'duo'
  if (!template) return
  const tall = vertical && portrait[template]
  let slots = tall || presets[template]
  if (!tall && template === 'trio' && byType.has('desktop')) {
    slots = [composition('display', 355, 815, 972), composition('ipad', 64, 855, 320), composition('iphone', 1260, 881, 224)]
  }
  const items = slots.map(slot => {
    const id = byType.get(models[slot.id].type) ?? byType.get('desktop')
    const { w, h } = models[id]
    const factor = Math.min(slot.width / w, slot.height / h)
    return { ...slot, id, width: w * factor, height: h * factor }
  })
  return { items, tall: Boolean(tall) }
}

// Normalize heights before fitting rows so phones and tablets keep their proportions.
function arrangeRows(ids, width, height, mode) {
  const gap = 0.08
  const heights = { desktop: 1, laptop: 0.86, tablet: 0.78, phone: 0.65 }
  const pieces = ids.map(id => {
    const model = models[id]
    const h = heights[model.type]
    return { id, width: h * model.w / model.h, height: h }
  })
  function pack(columns) {
    const items = []
    let totalWidth = 0
    let totalHeight = 0
    for (let i = 0; i < pieces.length; i += columns) {
      const row = pieces.slice(i, i + columns)
      const rowWidth = row.reduce((sum, item) => sum + item.width + gap, -gap)
      totalWidth = Math.max(totalWidth, rowWidth)
      totalHeight += Math.max(...row.map(item => item.height))
      let x = -rowWidth / 2
      for (const item of row) {
        items.push(composition(item.id, x, totalHeight, item.width))
        x += item.width + gap
      }
      totalHeight += gap
    }
    totalHeight -= gap
    const scale = Math.min(width * 0.88 / totalWidth, height * 0.78 / totalHeight)
    return { items, scale, centerX: 0, centerY: totalHeight / 2 }
  }
  if (mode === 'row') return pack(ids.length)
  if (mode === 'grid') return pack(Math.ceil(ids.length / 2))
  const choices = ids.map((_, i) => pack(i + 1))
  return choices.sort((a, b) => b.scale - a.scale)[0]
}

function placement(project, width, height) {
  const single = models[project.layout]
  if (single) return {
    items: [composition(project.layout, 0, single.h, single.w)],
    centerX: single.w / 2, centerY: single.h / 2,
    scale: Math.min(width * 0.82 / single.w, height * 0.8 / single.h),
  }
  const combo = project.combos?.[project.layout] ?? combos[project.layout]
  let tall = width < height && Boolean(portrait[project.layout])
  let items = (tall ? portrait : presets)[project.layout]
  if (combo) {
    const { ids, arrangement = 'auto' } = combo
    const match = arrangement === 'auto' && showcase(ids, width < height)
    if (!match) return arrangeRows(ids, width, height, arrangement)
    tall = match.tall
    items = match.items
  }
  return tall
    ? { items, centerX: 450, centerY: 720, scale: Math.min(width / 900, height / 1340) }
    : { items, centerX: 800, centerY: 500, scale: Math.min(width / 1600, height / 1000) }
}

export function scene(project) {
  const [width, height] = ratios[project.ratio]
  const { items, centerX, centerY, scale } = placement(project, width, height)
  return items.map((item, i) => {
    const offset = project.offsets[item.id] ?? {}
    const factor = scale * project.size / 100
    return {
      id: item.id, angle: item.angle, z: offset.z ?? i,
      x: width / 2 + (item.x - centerX) * factor + (offset.x || 0),
      y: height / 2 + (item.y - centerY) * factor + (offset.y || 0),
      w: item.width * factor * (offset.scale ?? 1),
      h: item.height * factor * (offset.scale ?? 1),
    }
  })
}

export const clamp = (value, min, max) => Math.max(min, Math.min(value, max))

// Keep edits to a saved combo separate for each canvas ratio.
export function rememberPositions(project, patch) {
  if (!patch.offsets || patch.layout || patch.ratio || !project.combos[project.layout]) return patch
  const combo = project.combos[project.layout]
  const positions = { ...combo.positions, [project.ratio]: patch.offsets }
  return { ...patch, combos: { ...project.combos, [project.layout]: { ...combo, positions } } }
}

export function switchLayout(project, layout, ratio = project.ratio) {
  return { layout, ratio, offsets: project.combos[layout]?.positions?.[ratio] ?? {} }
}
