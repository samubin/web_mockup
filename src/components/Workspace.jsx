import { useLayoutEffect, useRef, useState } from 'react'
import {
  AlignEndHorizontal, BringToFront, Check, ChevronDown, CircleHelp, Download, Grid2x2, Hand, Magnet, Maximize,
  Minus, MousePointer2, Plus, Ratio, RotateCcw, Scan, SendToBack, Upload, X,
} from 'lucide-react'
import { backgroundStyle, clamp, models, ratios, scene, switchLayout } from '../studio'
import { calculateMagneticSnap } from '../hooks/useMagneticSnapping'
import { IconButton } from './UI'
import { DeviceFrame } from './DeviceFrames'

function frameTransform(project, angle, scale = 1) {
  const rotation = project.rotation + angle
  if (!project.tiltX && !project.tiltY) return rotation ? `rotate(${rotation}deg)` : 'none'
  return `perspective(${2200 * scale}px) rotateX(${project.tiltX}deg) rotateY(${project.tiltY}deg) rotateZ(${rotation}deg)`
}

function Frame({ device, project }) {
  const { id, w, h, angle } = device
  const model = models[id]
  const intensity = project.shadow / 100
  const blur = Math.min(w, h) * 0.065
  const float = angle !== 0 || model.type === 'browser'
  return (
    <>
      {intensity > 0 && !float && (
        <div style={{
          position: 'absolute', width: '107%', height: blur * 1.25, left: '-3.5%', bottom: -blur * 0.54,
          opacity: intensity, background: 'radial-gradient(ellipse, #080814 14%, #19172f99 50%, transparent 70%)',
          filter: `blur(${blur * 0.19}px)`,
        }} />
      )}
      <div style={{
        position: 'absolute', inset: 0,
        filter: intensity ? `drop-shadow(0 ${blur * 0.7}px ${blur}px rgba(22,17,55,${intensity * 0.65})) drop-shadow(0 ${blur * 0.15}px ${blur * 0.18}px rgba(22,17,55,${intensity * 0.4}))` : 'none',
      }}>
        <DeviceFrame id={id} image={project.screens[id] ?? project.screens[model.screen]} fit={project.fit} url={project.address ?? project.url}
          demo={project.demo} finish={project.finish} status={project.status} menu={project.menu} glare={project.glare} darkBrowser={project.darkBrowser} />
      </div>
    </>
  )
}

export function Workspace({ project, change, canvas, preview, setPreview, help, chooseFile, upload, onExport, exporting }) {
  const view = useRef(null)
  const drag = useRef(null)
  const [bounds, setBounds] = useState([0, 0])
  const [zoom, setZoom] = useState(100)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [tool, setTool] = useState('pointer')
  const [selected, select] = useState(null)
  const [guides, setGuides] = useState(null)
  const [grid, setGrid] = useState(false)
  const [dropping, setDropping] = useState(false)
  const [width, height] = ratios[project.ratio]
  const devices = scene(project)
  const active = devices.find(device => device.id === selected)
  const fit = Math.min(bounds[0] / width, bounds[1] / height)
  const factor = fit * (preview ? 1 : zoom / 100)
  const hand = tool === 'hand'

  function fitView() {
    setPan({ x: 0, y: 0 })
    setZoom(100)
  }
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setBounds([width, height])
    })
    observer.observe(view.current)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    select(null)
    fitView()
  }, [project.layout, project.ratio, preview])

  function updateDevice(patch, group, id = selected) {
    change(p => ({ offsets: { ...p.offsets, [id]: { ...p.offsets[id], ...patch } } }), group)
  }
  function scaleDevice(delta) {
    updateDevice({ scale: clamp((project.offsets[selected]?.scale ?? 1) + delta, 0.4, 2) }, 'scale' + selected)
  }
  function alignDevices() {
    const baseline = Math.max(...devices.map(d => d.y + d.h / 2))
    const offsets = { ...project.offsets }
    for (const d of devices) offsets[d.id] = { ...offsets[d.id], y: (offsets[d.id]?.y || 0) + baseline - d.y - d.h / 2 }
    change({ offsets })
  }

  function onPointerDown(event, device) {
    if (preview || drag.current || (event.button !== 0 && event.button !== 1)) return
    event.stopPropagation()
    const movingCanvas = hand || event.button === 1
    select(movingCanvas ? null : device?.id ?? null)
    if (!movingCanvas && !device) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      pointer: event.pointerId, device: movingCanvas ? null : device,
      startX: event.clientX, startY: event.clientY, pan,
      offset: project.offsets[device?.id] || {}, group: Symbol('drag'),
    }
  }

  function onPointerMove(event) {
    const start = drag.current
    if (!start || start.pointer !== event.pointerId) return
    const dx = event.clientX - start.startX
    const dy = event.clientY - start.startY
    const d = start.device
    if (!d) {
      setPan({ x: start.pan.x + dx, y: start.pan.y + dy })
      return
    }
    const proposed = { ...d, x: d.x + dx / factor, y: d.y + dy / factor }
    const snap = calculateMagneticSnap(proposed, devices, width, height, project.snap && !event.altKey ? 5 / factor : 0)
    setGuides({ x: snap.x.guide, y: snap.y.guide })
    updateDevice({
      x: (start.offset.x || 0) + clamp(proposed.x + snap.x.delta, 0, width) - d.x,
      y: (start.offset.y || 0) + clamp(proposed.y + snap.y.delta, 0, height) - d.y,
    }, start.group, d.id)
  }
  function stopDrag() {
    drag.current = null
    setGuides(null)
  }

  function nudge(event, d) {
    if (event.key === 'Escape') return select(null)
    if (event.key === 'Enter') return chooseFile(d.id)
    const arrow = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key]
    if (!arrow) return
    event.preventDefault()
    const step = event.shiftKey ? 10 : 1
    const old = project.offsets[d.id] || {}
    updateDevice({
      x: (old.x || 0) + clamp(d.x + arrow[0] * step, 0, width) - d.x,
      y: (old.y || 0) + clamp(d.y + arrow[1] * step, 0, height) - d.y,
    }, 'nudge' + d.id, d.id)
  }

  return (
    <main className={'workspace' + (hand ? ' pan-tool' : '') + (preview ? ' preview' : '')}
      onDragOver={event => { event.preventDefault(); setDropping(true) }}
      onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget)) setDropping(false) }}
      onDrop={event => {
        event.preventDefault()
        setDropping(false)
        const screen = event.target.closest('[data-screen]')?.dataset.screen
        upload(event.dataTransfer.files[0], screen ?? 'all')
      }}>
      <div className="canvas-controls">
        {preview ? <>
          <button className="plain-button" onClick={() => setPreview(false)}><X />Exit preview</button>
          <button className="action" onClick={() => onExport()} disabled={exporting}><Download />{exporting ? 'Exporting' : 'Export'}</button>
        </> :
          active ? <div className="tool-group layer-tools">
            {devices.length > 1 ? <label className="layer-choice">
              {models[selected].label}<ChevronDown />
              <select aria-label="Selected device" value={selected} onChange={event => select(event.target.value)}>
                {devices.map(d => <option key={d.id} value={d.id}>{models[d.id].label}</option>)}
              </select>
            </label> : <span>{models[selected].label}</span>}
            <IconButton label="Replace screenshot" onClick={() => chooseFile(selected)}><Upload /></IconButton>
            <i />
            <IconButton label="Shrink device" onClick={() => scaleDevice(-0.05)}><Minus /></IconButton>
            <IconButton label="Enlarge device" onClick={() => scaleDevice(0.05)}><Plus /></IconButton>
            {devices.length > 1 && <>
              <i />
              <IconButton label="Bring to front" onClick={() => updateDevice({ z: Math.max(...devices.map(d => d.z)) + 1 })}><BringToFront /></IconButton>
              <IconButton label="Send to back" onClick={() => updateDevice({ z: Math.min(...devices.map(d => d.z)) - 1 })}><SendToBack /></IconButton>
              <IconButton label="Align bottoms" onClick={alignDevices}><AlignEndHorizontal /></IconButton>
            </>}
            <IconButton label="Reset device" onClick={() => updateDevice({ x: 0, y: 0, scale: 1, z: undefined })}><RotateCcw /></IconButton>
            <i />
            <IconButton label="Deselect" onClick={() => select(null)}><Check /></IconButton>
          </div> :
          <div className="dimensions">
            <label className="ratio-control">
              <Ratio size={18} />{project.ratio}<ChevronDown size={14} />
              <select aria-label="Aspect ratio" value={project.ratio}
                onChange={event => change(switchLayout(project, project.layout, event.target.value))}>
                {Object.keys(ratios).map(key => <option key={key}>{key}</option>)}
              </select>
            </label>
            <span>{width} × {height} px</span>
          </div>}
        {!preview && <div className="tool-group stage-options">
          <IconButton label="Snap to guides" aria-pressed={project.snap} onClick={() => change({ snap: !project.snap })}><Magnet /></IconButton>
          <IconButton label="Toggle canvas grid" aria-pressed={grid} onClick={() => setGrid(!grid)}><Grid2x2 /></IconButton>
          <i />
          <IconButton label="Expand preview" onClick={() => setPreview(true)}><Maximize /></IconButton>
        </div>}
      </div>

      <div className="viewport" ref={view} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={stopDrag} onPointerCancel={stopDrag} onLostPointerCapture={stopDrag}>
        <div className={'artboard' + (project.background === 'clear' ? ' checker' : '')}
          style={{ width: width * factor, height: height * factor,
            transform: preview ? 'none' : `translate(${pan.x}px,${pan.y}px)` }}>
          <div style={{ transformOrigin: '0 0', width, height, transform: `scale(${factor})` }}>
            <div ref={canvas} style={{ width, height, position: 'relative', isolation: 'isolate', overflow: 'hidden', ...backgroundStyle(project) }}>
              {devices.map(d => (
                <div key={d.id} className="device" data-screen={d.id}
                  role="button" aria-label={models[d.id].label} tabIndex={preview || hand ? -1 : 0}
                  onPointerDown={event => onPointerDown(event, d)}
                  onFocus={() => { if (!hand && !preview) select(d.id) }}
                  onDoubleClick={() => !hand && !preview && chooseFile(d.id)}
                  onKeyDown={event => nudge(event, d)}
                  style={{ position: 'absolute', width: d.w, height: d.h, left: d.x - d.w / 2, top: d.y - d.h / 2,
                    zIndex: d.z, transform: frameTransform(project, d.angle) }}>
                  <Frame device={d} project={project} />
                </div>
              ))}
            </div>
          </div>
          {grid && !preview && <div className="guide-grid" />}
          {active && !preview && <div className="selection" style={{
            width: active.w * factor, height: active.h * factor,
            left: (active.x - active.w / 2) * factor, top: (active.y - active.h / 2) * factor,
            transform: frameTransform(project, active.angle, factor),
          }} />}
          {guides?.x != null && <div className="guide vertical" style={{ left: guides.x * factor }} />}
          {guides?.y != null && <div className="guide" style={{ top: guides.y * factor }} />}
        </div>
      </div>
      {!preview && <div className="workspace-footer">
        <div className="tool-group zoom-tools">
          <IconButton label="Select and move devices" aria-pressed={!hand} onClick={() => setTool('pointer')}><MousePointer2 fill="currentColor" /></IconButton>
          <IconButton label="Pan canvas" aria-pressed={hand} onClick={() => { select(null); setTool('hand') }}><Hand /></IconButton>
          <i />
          <IconButton label="Zoom out" disabled={zoom <= 25} onClick={() => setZoom(zoom - 25)}><Minus /></IconButton>
          <button className="zoom-readout" title="Reset zoom and position" onClick={fitView}>{zoom}%</button>
          <IconButton label="Zoom in" disabled={zoom >= 300} onClick={() => setZoom(zoom + 25)}><Plus /></IconButton>
          <i />
          <IconButton label="Fit to window" onClick={fitView}><Scan /></IconButton>
        </div>
        <IconButton label="Help and shortcuts" className="help-button" onClick={help}><CircleHelp /></IconButton>
      </div>}
      {dropping && <div className="drop-hint">Drop on a device to replace its screenshot, or on the background for all screens.</div>}
    </main>
  )
}
