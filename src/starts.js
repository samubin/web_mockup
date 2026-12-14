import { initialProject, switchLayout, transforms } from './studio.js'

export const previewLayouts = ['trio', 'pro', 'iphone', 'ipad', 'display', 'safari']

export const examples = [
  { title: 'Audio store', demo: 'sound', layout: 'chrome', background: 'sand' },
  { title: 'Travel guide', demo: 'alpine', layout: 'phones', background: 'dawn' },
  { title: 'Architecture portfolio', demo: 'cabin', layout: 'imac', background: 'silver' },
]

// Start from a known layout without taking arbitrary project data from the URL.
export function startPatch(project, search) {
  const params = new URLSearchParams(search)
  const example = examples.find(item => item.demo === params.get('example'))
  if (example) {
    const { layout, background, demo } = example
    return { ...transforms, ...switchLayout(project, layout, initialProject.ratio), background, demo }
  }
  const layout = params.get('layout')
  if (!previewLayouts.includes(layout)) return null
  return { ...switchLayout(project, layout), demo: 'alpine' }
}
