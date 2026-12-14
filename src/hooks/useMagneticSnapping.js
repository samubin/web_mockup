// Coordinates are design pixels. Snap only the closest edge on each axis.
function snapAxis(center, extent, limit, others, threshold) {
  let best = { distance: threshold, delta: 0 }
  function consider(from, to) {
    const distance = Math.abs(from - to)
    if (distance < best.distance) best = { distance, delta: to - from, guide: to }
  }
  const start = center - extent / 2
  const end = center + extent / 2
  consider(center, limit / 2)
  consider(start, 0.05 * limit)
  consider(end, 0.95 * limit)
  for (const [other, size] of others) {
    consider(center, other)
    for (const edge of [other - size / 2, other + size / 2]) {
      consider(start, edge)
      consider(end, edge)
    }
  }
  return best
}

export function calculateMagneticSnap(device, scene, width, height, threshold) {
  const others = scene.filter(other => other.id !== device.id)
  return {
    x: snapAxis(device.x, device.w, width, others.map(item => [item.x, item.w]), threshold),
    y: snapAxis(device.y, device.h, height, others.map(item => [item.y, item.h]), threshold),
  }
}
