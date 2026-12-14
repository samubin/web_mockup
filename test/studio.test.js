import assert from 'node:assert/strict'
import test from 'node:test'
import { backgroundStyle, initialProject, layouts, models, ratios, rememberPositions, scene, switchLayout } from '../src/studio.js'
import { calculateMagneticSnap } from '../src/hooks/useMagneticSnapping.js'
import { captureSite, normalizeUrl } from '../src/services/screenshotService.js'

test('every preset fits the artboard and retains the physical screen ratio', () => {
  for (const layout of Object.keys({ ...models, ...layouts })) {
    for (const [ratio, [width, height]] of Object.entries(ratios)) {
      const devices = scene({ ...initialProject, layout, ratio })
      assert.ok(devices.length > 0)
      assert.equal(new Set(devices.map(d => d.id)).size, devices.length)
      for (const { id, w, h, angle, x, y } of devices) {
        const radians = angle * Math.PI / 180
        const dx = (Math.abs(w * Math.cos(radians)) + Math.abs(h * Math.sin(radians))) / 2
        const dy = (Math.abs(w * Math.sin(radians)) + Math.abs(h * Math.cos(radians))) / 2
        assert.ok(x >= dx && x <= width - dx && y >= dy && y <= height - dy, [layout, ratio, id].join(' '))
        assert.ok(Math.abs(w / h - models[id].w / models[id].h) < 1e-9)
      }
    }
  }
})

test('custom combos keep every chosen model on landscape and portrait canvases', () => {
  const selections = [
    ['xps', 'tab', 'max'], ['lg', 'ipadAir', 'ultra'], ['pixel', 'max'],
    ['imac', 'ipadMini', 'oneplus', 'surface'], ['dell', 'lg', 'pro', 'air', 'mini', 'max'],
  ]
  for (const ids of selections) {
    for (const arrangement of ['auto', 'row', 'grid']) {
      const combos = { custom: { ids, arrangement } }
      for (const [ratio, [width, height]] of Object.entries(ratios)) {
        const devices = scene({ ...initialProject, layout: 'custom', combos, ratio })
        assert.deepEqual(devices.map(d => d.id).sort(), [...ids].sort())
        for (const d of devices) {
          assert.ok(d.x >= d.w / 2 && d.x + d.w / 2 <= width)
          assert.ok(d.y >= d.h / 2 && d.y + d.h / 2 <= height)
        }
        if (arrangement === 'row') assert.deepEqual(devices.map(d => d.id), ids)
      }
    }
  }
})

test('saved combos remember positions per ratio without moving the same model in other presets', () => {
  const project = { ...initialProject, layout: 'custom', combos: { custom: { ids: ['pro', 'iphone'] } } }
  const offsets = { iphone: { x: 22, y: -10, scale: 1.25, z: -1 } }
  const edited = { ...project, ...rememberPositions(project, { offsets }) }
  assert.deepEqual(switchLayout(edited, 'duo').offsets, {})
  assert.deepEqual(switchLayout(edited, 'custom', '9:16').offsets, {})
  assert.deepEqual(switchLayout(edited, 'custom', '16:10').offsets, offsets)
  assert.deepEqual(switchLayout(project, 'custom').offsets, {})
})

test('moving, scaling and reordering a device leaves its sibling alone', () => {
  const [laptop, phone] = scene(initialProject)
  const offsets = { iphone: { x: -50, y: 35, scale: 1.2, z: -1 } }
  const [other, moved] = scene({ ...initialProject, offsets })
  assert.deepEqual(other, laptop)
  assert.deepEqual(moved, { ...phone, x: phone.x - 50, y: phone.y + 35, w: phone.w * 1.2, h: phone.h * 1.2, z: -1 })
})

test('snapping selects the closest edge and can be disabled', () => {
  const other = { id: 'other', x: 400, y: 180, w: 150, h: 200 }
  const device = { id: 'phone', x: 501, y: 198, w: 50, h: 160 }
  const snap = calculateMagneticSnap(device, [other], 1000, 720, 6)
  assert.equal(snap.x.guide, 500)
  assert.equal(snap.y.guide, 280)
  assert.equal(snap.y.delta, 2)
  const free = calculateMagneticSnap(device, [other], 1000, 720, 0)
  assert.equal(free.x.delta, 0)
  assert.equal(free.y.delta, 0)
})

test('transparent backgrounds contain no editor checkerboard', () => {
  assert.deepEqual(backgroundStyle({ background: 'clear' }), { background: 'transparent' })
})

test('capture accepts public website URLs and rejects invalid input', () => {
  assert.equal(normalizeUrl(' example.com/shop?q=a&b=2 '), 'https://example.com/shop?q=a&b=2')
  assert.equal(normalizeUrl('http://example.com'), 'http://example.com/')
  for (const input of ['', 'not a URL', 'file:///test.png', 'http://localhost', '127.0.0.1', 'https://username:pw@example.com']) {
    assert.throws(() => normalizeUrl(input), /public website URL/)
  }
})

test('a rate-limited manual capture reports failure without switching providers', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 429 }))
  const signal = new AbortController().signal
  await assert.rejects(captureSite('https://example.com/', 'microlink', signal), /Capture failed/)
  assert.equal(fetch.mock.callCount(), 3)
  for (const call of fetch.mock.calls) assert.equal(new URL(call.arguments[0]).hostname, 'api.microlink.io')
})

test('cancelling capture stops automatic fallback requests', async t => {
  const controller = new AbortController()
  const fetch = t.mock.method(globalThis, 'fetch', async () => {
    controller.abort()
    throw controller.signal.reason
  })
  await assert.rejects(captureSite('https://example.com/', 'auto', controller.signal), { name: 'AbortError' })
  assert.ok(fetch.mock.callCount() <= 3)
})
