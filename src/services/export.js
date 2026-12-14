import { readImage } from './screenshotService'

// Serialize a snapshot so edits and the editor's zoom, selection and guides
// can't affect an export that's already in progress.
export async function renderImage(node, width, height, scale, format) {
  const snapshot = node.cloneNode(true)
  const demoScreens = snapshot.querySelectorAll('image:not([href^="data:"])')
  if (demoScreens.length) {
    const response = await fetch(demoScreens[0].getAttribute('href'))
    const image = await readImage(await response.blob())
    demoScreens.forEach(screen => screen.setAttribute('href', image))
  }
  const markup = new XMLSerializer().serializeToString(snapshot)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width * scale}" height="${height * scale}" viewBox="0 0 ${width} ${height}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`
  const image = new Image()
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const context = canvas.getContext('2d')
  if (format === 'jpeg') {
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
  }
  context.drawImage(image, 0, 0)
  const mime = 'image/' + format
  const blob = await new Promise(resolve => canvas.toBlob(resolve, mime, 0.96))
  if (blob?.type !== mime) throw new Error('Unsupported export format')
  return blob
}

export function downloadImage(blob, filename) {
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
