import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, CircleAlert, ExternalLink, X } from 'lucide-react'
import { Header } from './components/Header'
import { ControlsSidebar } from './components/ControlsSidebar'
import { Workspace } from './components/Workspace'
import { Dialog, IconButton } from './components/UI'
import { useProject } from './hooks/useProject'
import { captureSite, normalizeUrl, readImage } from './services/screenshotService'
import { downloadImage, renderImage } from './services/export'
import { initialProject, models, ratios } from './studio'
import './App.css'

export default function App() {
  const editor = useProject()
  const { project, change, undo, redo } = editor
  const [preview, setPreview] = useState(false)
  const [comboPreview, setComboPreview] = useState(null)
  const [help, setHelp] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [options, setOptions] = useState({ format: 'png', scale: 2 })
  const [provider, setProvider] = useState('auto')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState(null)
  const canvas = useRef(null)
  const file = useRef(null)
  const target = useRef('all')
  const pending = useRef(null)
  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(null), toast.error ? 6200 : 3300)
    return () => clearTimeout(timeout)
  }, [toast])

  function cancel() {
    pending.current?.abort()
    pending.current = null
    setLoading(false)
    setError('')
  }

  async function capture(address) {
    cancel()
    const controller = new AbortController()
    pending.current = controller
    try {
      const url = normalizeUrl(address)
      setLoading(true)
      const { screens, missing } = await captureSite(url, provider, controller.signal)
      if (controller.signal.aborted) return
      change({ screens, url, address: null })
      setToast(missing.length
        ? { error: true, text: 'Used a fallback image for ' + missing.join(' and ') + '. You can replace it in Upload.' }
        : { text: 'Website captured' })
    } catch (reason) {
      if (!controller.signal.aborted) setError(reason.message)
    } finally {
      if (pending.current === controller) {
        setLoading(false)
        pending.current = null
      }
    }
  }

  function chooseFile(key) {
    target.current = key
    file.current.click()
  }

  async function upload(image, key) {
    if (!image) return
    cancel()
    try {
      const src = await readImage(image)
      if (key === 'background') {
        change({ background: 'photo', wallpaper: src })
      } else if (key === 'all') {
        change({ screens: { desktop: src, tablet: src, mobile: src }, url: '', address: null })
      } else {
        change(p => {
          const screens = { ...p.screens, [key]: src }
          // A new viewport upload supersedes any previous frame overrides for it.
          for (const [id, model] of Object.entries(models)) {
            if (model.screen === key) delete screens[id]
          }
          return { screens }
        })
      }
      setToast({ text: key === 'background' ? 'Background updated' : 'Screenshot updated' })
    } catch (reason) {
      setToast({ error: true, text: reason.message })
    }
  }

  async function exportImage(copy = false) {
    if (exporting || !canvas.current) return
    setExporting(true)
    const [w, h] = ratios[project.ratio]
    const { scale, format } = options
    try {
      const render = renderImage(canvas.current, w, h, scale, copy ? 'png' : format)
      if (copy) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': render })])
      } else {
        const name = project.name.replace(/[<>:"/\\|?*]/g, '-').trim() || 'Mockup'
        downloadImage(await render, `${name}-${w * scale}x${h * scale}.${format}`)
      }
      setToast({ text: copy ? 'PNG copied to clipboard' : `${format.toUpperCase()} exported · ${w * scale} × ${h * scale} px` })
    } catch {
      setToast({ error: true, text: copy ? 'Copy unavailable. Try downloading a PNG.' : 'Export failed. Try PNG or a smaller resolution.' })
    } finally {
      setExporting(false)
    }
  }

  useEffect(() => {
    function onKey(event) {
      if (document.querySelector('dialog[open]') || event.target.matches('input, select, textarea')) return
      const key = event.key.toLowerCase()
      if (event.ctrlKey || event.metaKey) {
        if (key === 'z' || key === 'y') {
          event.preventDefault()
          if (event.shiftKey || key === 'y') redo?.()
          else undo?.()
        }
        if (key === 's') { event.preventDefault(); exportImage() }
      } else if (key === 'escape') setPreview(false)
      else if (key === 'p') setPreview(value => !value)
      else if (key === '?') setHelp(true)
    }
    function onPaste(event) {
      if (event.clipboardData.files[0]?.type.startsWith('image/') && !document.querySelector('dialog[open]')) {
        event.preventDefault()
        upload(event.clipboardData.files[0], 'all')
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('paste', onPaste)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('paste', onPaste)
    }
  })

  if (!editor.ready) return <div className="splash"><img src="/favicon.svg" alt="Loading WebMockup Studio" /></div>
  return (
    <div className={'studio' + (preview ? ' preview-mode' : '')}>
      <Header {...editor} onPreview={() => setPreview(true)} onExport={exportImage} exporting={exporting} options={options} setOptions={setOptions} />
      <ControlsSidebar project={project} change={change} chooseFile={chooseFile} upload={upload} setComboPreview={setComboPreview}
        provider={provider} setProvider={setProvider} capture={capture} loading={loading} cancel={cancel}
        error={error} clearError={() => setError('')} resetMedia={() => { cancel(); change({ url: '', address: null, screens: {} }) }} />
      <Workspace project={comboPreview ? { ...project, ...comboPreview } : project} change={change} canvas={canvas} preview={preview}
        setPreview={setPreview} help={() => setHelp(true)} chooseFile={chooseFile} upload={upload}
        onExport={exportImage} exporting={exporting} />
      <input ref={file} type="file" hidden accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
        onChange={event => { upload(event.target.files[0], target.current); event.target.value = '' }} />
      {toast && <div role="status" className={'toast' + (toast.error ? ' problem' : '')}>
        {toast.error ? <CircleAlert /> : <CheckCircle2 />}{toast.text}
        <IconButton label="Dismiss" onClick={() => setToast(null)}><X /></IconButton>
      </div>}
      {help && <Dialog title="Using WebMockup" onClose={() => setHelp(false)}>
        <p>Capture a public URL or paste a screenshot. Drop a file on one device to replace its screen, or on the canvas to update all devices.</p>
        <p>Drag a device to move it. Select it for layer and size controls. Hold Alt to bypass snapping. Your latest mockup is saved in this browser when storage is available.</p>
        <div className="shortcuts">
          {[['Undo / redo', 'Ctrl Z / Ctrl Shift Z'], ['Nudge device', 'Arrow keys'], ['Preview', 'P'], ['Export', 'Ctrl S'], ['Help', '?']].map(([text, key]) =>
            <div key={text}>{text}<kbd>{key}</kbd></div>)}
        </div>
        <button className="plain-button" onClick={() => { cancel(); change({ ...initialProject, combos: project.combos }); setHelp(false); setPreview(false) }}>Reset to demo</button>
        <a className="credit" href="https://www.upwork.com/freelancers/samubin?mp_source=share" target="_blank" rel="noopener noreferrer">Hire the creator on Upwork <ExternalLink /></a>
      </Dialog>}
    </div>
  )
}
