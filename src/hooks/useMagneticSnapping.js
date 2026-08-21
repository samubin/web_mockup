/**
 * useMagneticSnapping.js
 * High-performance smart magnetic snapping engine for canvas positioning.
 * Snaps to:
 * 1. Canvas Center (X: 50%, Y: 50%)
 * 2. Canvas Margins / Safe Borders (Left, Right, Top, Bottom)
 * 3. Other Device Centers & Edges (Left-Left, Right-Right, Center-Center, Top-Top, Bottom-Bottom, Baseline)
 */

export const SNAP_THRESHOLD_PCT = 2.0; // Snap threshold in percentage of canvas dimension

export function calculateMagneticSnap({
  draggingId,
  currentPos, // { x: percent, y: percent } (center of device or top-left)
  deviceWidthPct, // width of the dragging device in %
  deviceHeightPct, // height of the dragging device in %
  otherDevices = [], // array of { id, x, y, width, height, isVisible }
  snapEnabled = true,
  canvasAspect = 16 / 9
}) {
  if (!snapEnabled) {
    return {
      snappedPos: { x: currentPos.x, y: currentPos.y },
      activeGuides: []
    };
  }

  let snappedX = currentPos.x;
  let snappedY = currentPos.y;
  const activeGuides = [];

  const halfW = deviceWidthPct / 2;
  const halfH = deviceHeightPct / 2;

  // Dragging device edges in % (assuming currentPos is top-left coordinate)
  const left = currentPos.x;
  const right = currentPos.x + deviceWidthPct;
  const centerX = currentPos.x + halfW;

  const top = currentPos.y;
  const bottom = currentPos.y + deviceHeightPct;
  const centerY = currentPos.y + halfH;

  // ──────────────────────────────────────────
  // 1. CANVAS CENTER SNAPPING (50%)
  // ──────────────────────────────────────────

  // Horizontal Center (X = 50%)
  if (Math.abs(centerX - 50) < SNAP_THRESHOLD_PCT) {
    snappedX = 50 - halfW;
    activeGuides.push({
      id: 'guide-center-x',
      type: 'vertical',
      position: 50,
      label: 'Canvas Center X'
    });
  }

  // Vertical Center (Y = 50%)
  if (Math.abs(centerY - 50) < SNAP_THRESHOLD_PCT) {
    snappedY = 50 - halfH;
    activeGuides.push({
      id: 'guide-center-y',
      type: 'horizontal',
      position: 50,
      label: 'Canvas Center Y'
    });
  }

  // ──────────────────────────────────────────
  // 2. CANVAS BASELINE / SAFE BORDER SNAPPING
  // ──────────────────────────────────────────
  const baselineTarget = 88; // standard ground baseline in %
  if (Math.abs(bottom - baselineTarget) < SNAP_THRESHOLD_PCT) {
    snappedY = baselineTarget - deviceHeightPct;
    activeGuides.push({
      id: 'guide-baseline',
      type: 'horizontal',
      position: baselineTarget,
      label: 'Ground Baseline (88%)'
    });
  }

  // Canvas Left Edge (e.g. 5%)
  if (Math.abs(left - 5) < SNAP_THRESHOLD_PCT) {
    snappedX = 5;
    activeGuides.push({
      id: 'guide-left-border',
      type: 'vertical',
      position: 5,
      label: 'Left Margin (5%)'
    });
  }

  // Canvas Right Edge (e.g. 95%)
  if (Math.abs(right - 95) < SNAP_THRESHOLD_PCT) {
    snappedX = 95 - deviceWidthPct;
    activeGuides.push({
      id: 'guide-right-border',
      type: 'vertical',
      position: 95,
      label: 'Right Margin (95%)'
    });
  }

  // ──────────────────────────────────────────
  // 3. DEVICE-TO-DEVICE SNAPPING
  // ──────────────────────────────────────────
  otherDevices.forEach((other) => {
    if (other.id === draggingId || other.hidden) return;

    const otherHalfW = other.width / 2;
    const otherHalfH = other.height / 2;

    const otherLeft = other.x;
    const otherRight = other.x + other.width;
    const otherCenterX = other.x + otherHalfW;

    const otherTop = other.y;
    const otherBottom = other.y + other.height;
    const otherCenterY = other.y + otherHalfH;

    // A. Center-to-Center X
    if (Math.abs(centerX - otherCenterX) < SNAP_THRESHOLD_PCT) {
      snappedX = otherCenterX - halfW;
      activeGuides.push({
        id: `guide-dev-center-x-${other.id}`,
        type: 'vertical',
        position: otherCenterX,
        label: `Center with ${other.name || other.id}`
      });
    }

    // B. Center-to-Center Y
    if (Math.abs(centerY - otherCenterY) < SNAP_THRESHOLD_PCT) {
      snappedY = otherCenterY - halfH;
      activeGuides.push({
        id: `guide-dev-center-y-${other.id}`,
        type: 'horizontal',
        position: otherCenterY,
        label: `Middle with ${other.name || other.id}`
      });
    }

    // C. Shared Bottom / Ground Baseline
    if (Math.abs(bottom - otherBottom) < SNAP_THRESHOLD_PCT) {
      snappedY = otherBottom - deviceHeightPct;
      activeGuides.push({
        id: `guide-dev-bottom-${other.id}`,
        type: 'horizontal',
        position: otherBottom,
        label: `Align Base with ${other.name || other.id}`
      });
    }

    // D. Shared Top Edge
    if (Math.abs(top - otherTop) < SNAP_THRESHOLD_PCT) {
      snappedY = otherTop;
      activeGuides.push({
        id: `guide-dev-top-${other.id}`,
        type: 'horizontal',
        position: otherTop,
        label: `Align Top with ${other.name || other.id}`
      });
    }

    // E. Left-to-Right Edge (Snapping adjacent side-by-side)
    if (Math.abs(left - (otherRight + 2)) < SNAP_THRESHOLD_PCT) {
      snappedX = otherRight + 2;
      activeGuides.push({
        id: `guide-dev-adjacent-right-${other.id}`,
        type: 'vertical',
        position: otherRight,
        label: `Adjacent to ${other.name || other.id}`
      });
    }

    if (Math.abs(right - (otherLeft - 2)) < SNAP_THRESHOLD_PCT) {
      snappedX = otherLeft - 2 - deviceWidthPct;
      activeGuides.push({
        id: `guide-dev-adjacent-left-${other.id}`,
        type: 'vertical',
        position: otherLeft,
        label: `Adjacent to ${other.name || other.id}`
      });
    }
  });

  // Clamp within canvas 0 - 100% bounds
  snappedX = Math.max(-5, Math.min(105 - deviceWidthPct, snappedX));
  snappedY = Math.max(-5, Math.min(105 - deviceHeightPct, snappedY));

  // Deduplicate guides by position & type
  const uniqueGuides = [];
  const seen = new Set();
  for (const g of activeGuides) {
    const key = `${g.type}-${Math.round(g.position * 10) / 10}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueGuides.push(g);
    }
  }

  return {
    snappedPos: { x: snappedX, y: snappedY },
    activeGuides: uniqueGuides
  };
}
