import { useEffect, useReducer, useRef, useState } from 'react'
import { initialProject, rememberPositions } from '../studio'
import { startPatch } from '../starts'

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('webmockup-studio', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('projects')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function draft(value) {
  const db = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('projects', value ? 'readwrite' : 'readonly')
      const store = transaction.objectStore('projects')
      const request = value ? store.put(value, 'current') : store.get('current')
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    db.close()
  }
}

function start(project) {
  return { past: [], project, future: [], group: null }
}

function history(state, action) {
  const { past, project, future } = state
  if (action.type === 'load') return start(action.value)
  if (action.type === 'undo') return past.length ? {
    past: past.slice(0, -1), project: past.at(-1), future: [project, ...future],
  } : state
  if (action.type === 'redo') return future.length ? {
    past: [...past, project], project: future[0], future: future.slice(1),
  } : state
  const patch = typeof action.patch === 'function' ? action.patch(project) : action.patch
  if (Object.keys(patch).every(key => project[key] === patch[key])) return state
  const grouped = action.group && action.group === state.group &&
    (typeof action.group === 'symbol' || action.time - state.time < 800)
  return {
    project: { ...project, ...rememberPositions(project, patch) },
    past: grouped ? past : [...past.slice(-39), project],
    group: action.group, time: action.time, future: [],
  }
}

export function useProject() {
  const [state, dispatch] = useReducer(history, initialProject, start)
  const [ready, setReady] = useState(false)
  const [saveStatus, setSaveStatus] = useState('Loading')
  const pendingSave = useRef(null)
  useEffect(() => {
    let active = true
    draft().catch(() => null).then(value => {
      if (!active) return
      const project = { ...initialProject, ...value }
      const patch = startPatch(project, window.location.search)
      dispatch({ type: 'load', value: project })
      if (patch) {
        dispatch({ patch })
        window.history.replaceState(null, '', '/studio')
      }
      setReady(true)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!ready) return
    let active = true
    setSaveStatus('Saving')
    // Share the same write between autosave and an immediate return home.
    let writing
    const save = () => {
      writing ??= draft(state.project).then(() => {
        if (active) setSaveStatus('Saved to this browser')
        return true
      }).catch(() => {
        if (active) setSaveStatus('Local save unavailable')
        return false
      })
      return writing
    }
    pendingSave.current = save
    const timer = window.setTimeout(save, 250)
    window.addEventListener('pagehide', save)
    return () => {
      active = false
      pendingSave.current = null
      window.clearTimeout(timer)
      window.removeEventListener('pagehide', save)
    }
  }, [state.project, ready])

  async function goHome(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    const saved = await pendingSave.current?.()
    if (saved || window.confirm('Your draft could not be saved. Leave the studio anyway?')) {
      window.location.assign('/')
    }
  }

  return {
    ready, saveStatus, goHome, project: state.project,
    change: (patch, group) => dispatch({ patch, group, time: Date.now() }),
    undo: state.past.length ? () => dispatch({ type: 'undo' }) : null,
    redo: state.future.length ? () => dispatch({ type: 'redo' }) : null,
  }
}
