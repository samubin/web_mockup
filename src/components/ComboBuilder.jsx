import { useLayoutEffect, useState } from 'react'
import { ArrowUp, ChevronDown, Plus, Trash2, X } from 'lucide-react'
import { combos, groups, models, scene } from '../studio'
import { Dialog, IconButton } from './UI'

const hardware = ['laptop', 'phone', 'tablet', 'desktop']
const choices = Object.keys(models).filter(id => hardware.includes(models[id].type))
const arrangements = { auto: 'Auto', row: 'In a row', grid: 'Two rows' }

function startingCombo(project) {
  const preset = project.combos[project.layout] ?? combos[project.layout]
  const ids = preset?.ids ?? scene(project).map(d => d.id).filter(id => choices.includes(id))
  return {
    ids: ids.length ? ids : ['pro', 'iphone'],
    name: '',
    positions: preset?.positions,
    arrangement: preset?.arrangement ?? (project.layout === 'horizon' ? 'row' : 'auto'),
  }
}

export function ComboBuilder({ project, change, editing, setComboPreview, onClose }) {
  const existing = editing ? project.combos[project.layout] : null
  const [draft, setDraft] = useState(() => existing ?? startingCombo(project))
  const [deleting, setDeleting] = useState(false)
  const { ids, name, arrangement } = draft
  const title = ids.map(id => models[id].label.split(' ')[0]).join(' + ')
  const label = name.trim() || title
  const duplicate = Object.entries(project.combos).some(([key, item]) =>
    (!editing || key !== project.layout) && item.name.toLowerCase() === label.toLowerCase())
  const close = () => {
    setComboPreview(null)
    onClose()
  }

  useLayoutEffect(() => {
    setComboPreview(ids.length === 1 ? { layout: ids[0], offsets: {} } : {
      layout: 'previewCombo', combos: { previewCombo: { ids, arrangement } },
      offsets: draft.positions?.[project.ratio] ?? {},
    })
  }, [ids, arrangement, draft.positions, project.ratio, setComboPreview])

  function update(nextIds, nextArrangement = arrangement) {
    if (nextIds === ids && nextArrangement === arrangement) return
    const original = project.combos[project.layout]
    const unchanged = original && nextIds.join() === original.ids.join() && nextArrangement === original.arrangement
    setDraft({ ids: nextIds, name, arrangement: nextArrangement, positions: unchanged ? original.positions : {} })
  }
  function add() {
    const unusedType = choices.find(key => !ids.some(id => models[id].type === models[key].type))
    update([...ids, unusedType ?? choices.find(key => !ids.includes(key))])
  }
  function moveUp(i) {
    const reordered = [...ids]
    reordered.splice(i - 1, 0, ...reordered.splice(i, 1))
    update(reordered, arrangement === 'auto' ? 'row' : arrangement)
  }
  function save() {
    const layout = editing ? project.layout : 'combo-' + Date.now()
    change({
      layout, combos: { ...project.combos, [layout]: { ...draft, name: label } },
      offsets: draft.positions?.[project.ratio] ?? {},
    })
    close()
  }
  function remove() {
    const saved = { ...project.combos }
    delete saved[project.layout]
    change({ combos: saved, layout: 'duo', offsets: {} })
    close()
  }

  return (
    <Dialog title={editing ? 'Edit combo' : 'Create combo'} onClose={close}>
      <label className="address-label">Combo name
        <input className="text-input" value={name} placeholder={title} maxLength={48}
          onChange={event => setDraft({ ...draft, name: event.target.value })} />
      </label>
      {duplicate && <p className="error" role="alert">Choose a different name for this combo.</p>}
      <div className="combo-count"><h3>Devices</h3><span>{ids.length} / 6</span></div>
      <div className="combo-list">
        {ids.map((id, i) => (
          <div className="combo-item" key={id}>
            <label className="select">
              <select aria-label={'Device ' + (i + 1)} value={id}
                onChange={event => update(ids.map((key, j) => i === j ? event.target.value : key))}>
                {hardware.map(type => (
                  <optgroup key={type} label={groups[type]}>
                    {choices.filter(key => models[key].type === type && (key === id || !ids.includes(key)))
                      .map(key => <option key={key} value={key}>{models[key].label}</option>)}
                  </optgroup>
                ))}
              </select>
              <ChevronDown />
            </label>
            <IconButton label={'Move up ' + models[id].label} disabled={!i} onClick={() => moveUp(i)}><ArrowUp /></IconButton>
            <IconButton label={'Remove ' + models[id].label} disabled={ids.length === 1}
              onClick={() => update(ids.filter(key => key !== id))}><X /></IconButton>
          </div>
        ))}
        {ids.length < 6 && <button className="combo-add" onClick={add}><Plus />Add device</button>}
      </div>
      <h3>Arrangement</h3>
      <div className="segmented">
        {Object.entries(arrangements).map(([key, text]) =>
          <button key={key} aria-pressed={arrangement === key} onClick={() => update(ids, key)}>{text}</button>)}
      </div>
      <p>{ids.length < 2 ? 'Add a second device to save your combo.' : 'After saving, drag devices on the canvas to fine-tune their positions.'}</p>
      <button className="action" disabled={duplicate || ids.length < 2} onClick={save}>{editing ? 'Save changes' : 'Save combo'}</button>
      {editing && (deleting ? <div className="combo-confirm">
        <button className="plain-button" onClick={() => setDeleting(false)}>Cancel</button>
        <button className="delete-combo" onClick={remove}>Confirm delete</button>
      </div> : <button className="delete-combo" onClick={() => setDeleting(true)}><Trash2 />Delete combo</button>)}
    </Dialog>
  )
}
