import { useState } from 'react'
import { ChevronDown, CircleAlert, CloudCheck, Copy, Download, Eye, LoaderCircle, Pencil, Redo2, Undo2 } from 'lucide-react'
import { ratios } from '../studio'
import { Dialog, IconButton, Select } from './UI'

function ProjectName({ name, change, saveStatus }) {
  const [editing, edit] = useState(false)
  const [title, setTitle] = useState(name)
  return <div className="project-name">
    {editing ? <input className="name-editor" value={title} aria-label="Mockup name" maxLength={68}
      autoFocus onFocus={event => event.target.select()} onChange={event => setTitle(event.target.value)}
      onKeyDown={event => {
        if (event.key === 'Enter') event.target.blur()
        if (event.key === 'Escape') edit(false)
      }}
      onBlur={() => { if (title.trim()) change({ name: title.trim() }); edit(false) }} /> :
      <button title="Rename mockup" onClick={() => { setTitle(name); edit(true) }}>
        <span>{name}</span><Pencil />
      </button>}
    <span className="save-status" title={saveStatus} aria-label={saveStatus}>
      {saveStatus === 'Local save unavailable' ? <CircleAlert /> : saveStatus.startsWith('Saved') ? <CloudCheck /> : <LoaderCircle className="spin" />}
    </span>
  </div>
}

export function Header({ project, change, saveStatus, goHome, undo, redo, onPreview, onExport, exporting, options, setOptions }) {
  const [dialog, setDialog] = useState(false)
  const [width, height] = ratios[project.ratio]
  const { format, scale } = options
  const exportNow = () => { setDialog(false); onExport() }
  return (
    <header>
      <a className="brand" href="/" onClick={goHome} aria-label="WebMockup home"><img src="/favicon.svg" alt="" /><h1>WebMockup<span> Studio</span></h1></a>
      <div className="header-rule" />
      <ProjectName name={project.name} change={change} saveStatus={saveStatus} />
      <div className="header-actions">
        <div className="history-actions">
          <IconButton label="Undo (Ctrl+Z)" onClick={undo} disabled={!undo}><Undo2 /></IconButton>
          <IconButton label="Redo (Ctrl+Shift+Z)" onClick={redo} disabled={!redo}><Redo2 /></IconButton>
        </div>
        <div className="header-rule" />
        <button className="plain-button preview-button" onClick={onPreview} aria-label="Preview"><Eye /><span>Preview</span></button>
        <div className="export-actions">
          <button className="action" aria-label="Export" disabled={exporting} onClick={exportNow} title={`Download ${width * scale} × ${height * scale} ${format.toUpperCase()}`}>
            {exporting ? <LoaderCircle className="spin" /> : <Download />}<span>{exporting ? 'Exporting' : 'Export'}</span>
          </button>
          <IconButton label="Export options" disabled={exporting} onClick={() => setDialog(true)}><ChevronDown /></IconButton>
        </div>
      </div>
      {dialog && <Dialog title="Export mockup" onClose={() => setDialog(false)}>
        <h3>File name</h3>
        <input className="text-input" aria-label="File name" value={project.name} maxLength={68}
          placeholder="Mockup" onChange={event => change({ name: event.target.value }, 'name')}
          onBlur={() => { if (!project.name.trim()) change({ name: 'Untitled mockup' }, 'name') }} />
        <h3>Format</h3>
        <div className="segmented">
          {['png', 'jpeg', 'webp'].map(type =>
            <button key={type} aria-pressed={type === format} onClick={() => setOptions({ format: type, scale })}>{type.toUpperCase()}</button>)}
        </div>
        {format === 'jpeg' && project.background === 'clear' && <p>JPEG uses white for transparent areas.</p>}
        <h3>Resolution</h3>
        <Select label="Export resolution" value={scale} onChange={value => setOptions({ format, scale: Number(value) })}
          options={Object.fromEntries([1, 2, 3].map(size => [size, `${size}×   ·   ${width * size} × ${height * size} px`]))} />
        <button className="action" onClick={exportNow}><Download />Download {format.toUpperCase()}</button>
        {navigator.clipboard?.write && <button className="plain-button" onClick={() => { setDialog(false); onExport(true) }}><Copy />Copy as PNG</button>}
      </Dialog>}
    </header>
  )
}
