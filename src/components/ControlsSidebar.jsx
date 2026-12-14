import { useState } from 'react'
import {
  ArrowRight, Check, ChevronDown, ChevronUp, Globe, ImagePlus, Laptop, Link2, LoaderCircle,
  PanelsTopLeft, Pencil, Plus, RotateCcw, Settings2, SlidersHorizontal, Smartphone, Tablet, Upload, X,
} from 'lucide-react'
import { backgrounds, finishes, groupFor, groups, layouts, models, scene, switchLayout, transforms } from '../studio'
import { ComboBuilder } from './ComboBuilder'
import { providers } from '../services/screenshotService'
import { DeviceThumbnail } from './DeviceThumbnail'
import { Dialog, IconButton, Select } from './UI'

function Slider({ label, name, project, change, min = 0, max = 100, unit = '%' }) {
  const value = project[name]
  return (
    <label className="slider">
      <span>{label}</span>
      <input type="range" value={value} min={min} max={max} aria-label={label}
        style={{ '--progress': (value - min) / (max - min) * 100 + '%' }}
        onChange={event => change({ [name]: Number(event.target.value) }, name)} />
      <output>{value}{unit}</output>
    </label>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <button className="toggle" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}>
      {label}<span />
    </button>
  )
}

function Source({ project, change, chooseFile, upload, capture, loading, cancel, error, clearError, settings, provider, resetMedia }) {
  const [method, setMethod] = useState(Object.keys(project.screens).length && !project.url ? 'upload' : 'url')
  const [address, setAddress] = useState(project.url)
  const [lastUrl, setLastUrl] = useState(project.url)
  if (lastUrl !== project.url) {
    setLastUrl(project.url)
    setAddress(project.url)
  }
  return <>
    <div className="heading">
      <h2>Source</h2>
      <div>
        {!!Object.keys(project.screens).length &&
          <IconButton label="Restore sample website" onClick={() => { resetMedia(); setAddress('') }}><RotateCcw /></IconButton>}
        <IconButton label="Source settings" onClick={settings}><Settings2 /></IconButton>
      </div>
    </div>
    <div className="segmented">
      <button aria-pressed={method === 'url'} onClick={() => { setMethod('url'); clearError() }}><Globe />Website URL</button>
      <button aria-pressed={method === 'upload'} onClick={() => { setMethod('upload'); clearError() }}><Upload />Upload</button>
    </div>
    {method === 'url' ? <>
      <form className="url-field" onSubmit={event => { event.preventDefault(); if (!loading) capture(address) }}>
        <Link2 />
        <input type="text" inputMode="url" placeholder="Enter website URL" aria-label="Website URL" autoCapitalize="none"
          spellCheck="false" value={address} readOnly={loading}
          onChange={event => { setAddress(event.target.value); clearError() }} />
        {loading ? <IconButton label="Cancel capture" onClick={cancel}><X /></IconButton> :
          <button className="action" aria-label="Capture website" title={'Capture website · ' + providers[provider]}><ArrowRight /></button>}
      </form>
    </> : (
      <div className="upload-options">
        <button className="dropzone" onClick={() => chooseFile('all')}
          onDrop={event => { event.preventDefault(); upload(event.dataTransfer.files[0], 'all') }}
          onDragOver={event => event.preventDefault()}>
          <ImagePlus />Upload or drop a screenshot
        </button>
        <div className="individual">
          {[[Laptop, 'desktop'], [Tablet, 'tablet'], [Smartphone, 'mobile']].map(([Icon, key]) =>
            <button key={key} onClick={() => chooseFile(key)} title={'Replace ' + key + ' screenshot'}><Icon />{key}</button>)}
        </div>
      </div>
    )}
    {loading && <p className="capture-progress" role="status"><LoaderCircle className="spin" /> Capturing website… <button onClick={cancel}>Cancel</button></p>}
    {error && <p className="error" role="alert">{error}</p>}
    {!!Object.keys(project.screens).length && (
      <Select label="Screenshot fit" options={{ cover: 'Fill screen · Top', center: 'Fill screen · Center', bottom: 'Fill screen · Bottom', contain: 'Fit entire image', stretch: 'Stretch to fit' }}
        value={project.fit} onChange={fit => change({ fit })} />
    )}
  </>
}

function Devices({ project, change, settings, build }) {
  const group = groupFor(project.layout)
  const options = Object.fromEntries(
    Object.entries(models).filter(([, model]) => model.type === group).map(([key, model]) => [key, model.label]),
  )
  const switchTo = layout => {
    if (layout === 'new') return build(false)
    if (layout !== project.layout) change(switchLayout(project, layout))
  }
  return <>
    <div className="heading">
      <h2>Device</h2>
      <div>
        <button className="create-combo" onClick={() => build(false)}><Plus />Create combo</button>
        <IconButton label="Device settings" onClick={settings}><SlidersHorizontal /></IconButton>
      </div>
    </div>
    <div className="device-grid">
      {Object.entries(groups).map(([id, label]) => (
        <button key={id} aria-pressed={group === id}
          onClick={() => { if (group !== id) switchTo(id === 'multi' ? 'duo' : Object.keys(models).find(key => models[key].type === id)) }}>
          <DeviceThumbnail type={id} />
          <span>{label}</span>
          {group === id && <i className="tick"><Check /></i>}
        </button>
      ))}
    </div>
    {group === 'multi' ? <div className="combo-picker">
      <label className="select">
        <select aria-label="Device model" value={project.layout} onChange={event => switchTo(event.target.value)}>
          <option value="new">+ Create combo</option>
          {!!Object.keys(project.combos).length && <optgroup label="My combos">
            {Object.entries(project.combos).map(([key, combo]) => <option key={key} value={key}>{combo.name}</option>)}
          </optgroup>}
          <optgroup label="Presets">
            {Object.entries(layouts).map(([key, title]) => <option key={key} value={key}>{title}</option>)}
          </optgroup>
        </select>
        <ChevronDown />
      </label>
      {project.combos[project.layout] && <IconButton label="Edit combo" onClick={() => build(true)}><Pencil /></IconButton>}
    </div> : <Select label="Device model" value={project.layout} options={options} onChange={switchTo} />}
  </>
}

function DeviceSettings({ project, change }) {
  const group = groupFor(project.layout)
  const browser = group === 'browser'
  const devices = scene(project)
  return <>
    {browser ? <>
      <Toggle label="Dark browser" checked={project.darkBrowser} onChange={darkBrowser => change({ darkBrowser })} />
      <label className="address-label">Address bar
        <input className="text-input" value={project.address ?? project.url} placeholder="Website address" onChange={event => change({ address: event.target.value }, 'address')} />
      </label>
    </> : <>
      <h3>Frame finish</h3>
      <div className="finish-grid">
        {Object.entries(finishes).map(([key, [title, color]]) =>
          <button key={key} aria-pressed={project.finish === key} onClick={() => change({ finish: key })}>
            <i style={{ backgroundColor: color }} />{title}
          </button>)}
      </div>
      {devices.some(d => d.id === 'pro' || d.id === 'air') &&
        <Toggle label="macOS menu bar" checked={project.menu} onChange={menu => change({ menu })} />}
      {devices.some(d => models[d.id].type === 'phone') &&
        <Toggle label="Phone status bar" checked={project.status} onChange={status => change({ status })} />}
    </>}
    <Toggle label="Glass reflection" checked={project.glare} onChange={glare => change({ glare })} />
    <Toggle label="Snap to guides" checked={project.snap} onChange={snap => change({ snap })} />
  </>
}

function Swatches({ project, change, more = false }) {
  return (
    <div className="swatches">
      {Object.entries(backgrounds).slice(0, more ? undefined : 12).map(([id, [name, background]]) =>
        <button key={id} className={id === 'clear' ? 'checker' : ''} title={name} aria-label={name}
          aria-pressed={project.background === id}
          style={id === 'clear' ? {} : { background }} onClick={() => change({ background: id })}>
          {project.background === id && <Check />}
        </button>)}
    </div>
  )
}

function BackgroundSettings({ project, change, chooseFile }) {
  return <>
    <Swatches project={project} change={change} more />
    <label className="color-picker">Custom color
      <span>{project.color.toUpperCase()}</span>
      <input type="color" value={project.color} onChange={event => change({ color: event.target.value, background: 'color' }, 'color')} />
    </label>
    <button className="plain-button" onClick={() => chooseFile('background')}><ImagePlus />Upload background</button>
    {project.wallpaper && <button className="wallpaper" onClick={() => change({ background: 'photo' })}>
      <img src={project.wallpaper} alt="Use previous background" />
    </button>}
  </>
}

function Adjustments({ project, change, open, toggle }) {
  return <>
    <div className="heading">
      <h2>Adjustments</h2>
      <IconButton label="Reset adjustments and positions" onClick={() => change(transforms)}><RotateCcw /></IconButton>
    </div>
    <Slider project={project} change={change} label="Scale" name="size" min={40} max={160} />
    <Slider project={project} change={change} label="Shadow" name="shadow" />
    <button className="perspective" onClick={toggle} aria-expanded={open}>3D perspective {open ? <ChevronUp /> : <ChevronDown />}</button>
    {open && <>
      <Slider project={project} change={change} label="Tilt X" name="tiltX" min={-40} max={40} unit="°" />
      <Slider project={project} change={change} label="Tilt Y" name="tiltY" min={-40} max={40} unit="°" />
      <Slider project={project} change={change} label="Rotate" name="rotation" min={-180} max={180} unit="°" />
    </>}
  </>
}

export function ControlsSidebar(props) {
  const { project, change, provider, setProvider, chooseFile } = props
  const [tab, setTab] = useState('Source')
  const [dialog, setDialog] = useState(null)
  const [open, setOpen] = useState(false)
  const controls = { project, change }
  const tabs = { Source: Globe, Device: PanelsTopLeft, Background: ImagePlus, Adjust: SlidersHorizontal }
  return (
    <aside className="sidebar" aria-label="Mockup controls">
      <nav className="mobile-tabs">
        {Object.entries(tabs).map(([name, Icon]) => (
          <button key={name} onClick={() => setTab(name)} aria-pressed={tab === name}><Icon />{name}</button>
        ))}
      </nav>
      <div className="sidebar-scroll">
        <section className={tab === 'Source' ? 'current' : ''}>
          <Source {...props} settings={() => setDialog('Source settings')} />
        </section>
        <section className={tab === 'Device' ? 'current' : ''}>
          <Devices {...controls} settings={() => setDialog('Device settings')} build={edit => setDialog(edit ? 'edit' : 'create')} />
        </section>
        <section className={tab === 'Background' ? 'current' : ''}>
          <div className="heading">
            <h2>Background</h2>
            <IconButton label="More backgrounds, custom color or image" onClick={() => setDialog('Background')}><Plus /></IconButton>
          </div>
          <Swatches {...controls} />
          {['color', 'photo'].includes(project.background) && <button className="plain-button" onClick={() => setDialog('Background')}>Edit custom background</button>}
        </section>
        <section className={tab === 'Adjust' ? 'current' : ''}>
          <Adjustments {...controls} open={open} toggle={() => setOpen(!open)} />
        </section>
      </div>
      {dialog === 'create' || dialog === 'edit' ?
        <ComboBuilder {...controls} editing={dialog === 'edit'} setComboPreview={props.setComboPreview} onClose={() => setDialog(null)} /> :
        dialog && <Dialog title={dialog} onClose={() => setDialog(null)}>
        {dialog === 'Device settings' && <DeviceSettings {...controls} />}
        {dialog === 'Background' && <BackgroundSettings {...controls} chooseFile={target => { setDialog(null); chooseFile(target) }} />}
        {dialog === 'Source settings' && <>
          <h3>Screenshot provider</h3>
          <Select label="Screenshot provider" value={provider} onChange={setProvider} options={providers} />
          <p>Only capture public sites. Automatic mode tries Microlink, Thum.io, WordPress and S-shot in order until a service returns an image. Uploads stay in this browser.</p>
          <h3>Try a website</h3>
          <div className="samples">
            {['apple.com', 'stripe.com', 'github.com', 'dribbble.com'].map(site =>
              <button key={site} onClick={() => { setDialog(null); props.capture(site) }}>{site}</button>)}
          </div>
        </>}
        <button className="action" onClick={() => setDialog(null)}>Done</button>
      </Dialog>}
    </aside>
  )
}
