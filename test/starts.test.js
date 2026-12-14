import assert from 'node:assert/strict'
import test from 'node:test'
import { examples, previewLayouts, startPatch } from '../src/starts.js'
import { backgrounds, initialProject, scene } from '../src/studio.js'

const draft = {
  ...initialProject,
  layout: 'custom',
  screens: { desktop: 'my screenshot' },
  combos: { custom: { ids: ['pro', 'iphone'] } },
  ratio: '1:1', offsets: { pro: { x: 200 } },
}

test('opening the studio directly or with unknown parameters leaves the draft alone', () => {
  for (const query of ['', '?layout=constructor', '?example=toString', '?layout=custom', '?example=unknown']) {
    assert.equal(startPatch(draft, query), null)
  }
})

test('homepage layouts preserve screenshots, custom combos and canvas settings', () => {
  for (const layout of previewLayouts) {
    const project = { ...draft, ...startPatch(draft, '?layout=' + layout) }
    assert.equal(project.layout, layout)
    assert.equal(project.screens, draft.screens)
    assert.equal(project.combos, draft.combos)
    assert.equal(project.ratio, draft.ratio)
    assert.deepEqual(project.offsets, {})
    assert.ok(scene(project).length)
  }
})

test('examples use the displayed artboard, demo and background without replacing uploads', () => {
  for (const example of examples) {
    const project = { ...draft, ...startPatch(draft, '?example=' + example.demo) }
    assert.equal(project.layout, example.layout)
    assert.equal(project.background, example.background)
    assert.ok(backgrounds[project.background])
    assert.equal(project.demo, example.demo)
    assert.equal(project.ratio, initialProject.ratio)
    assert.equal(project.screens, draft.screens)
    assert.equal(project.combos, draft.combos)
    assert.deepEqual(scene(project), scene({ ...initialProject, layout: example.layout }))
  }
})
