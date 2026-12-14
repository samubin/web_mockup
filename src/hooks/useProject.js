import { useEffect, useReducer, useState } from 'react'
import { initialProject } from '../studio'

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
    project: { ...project, ...patch },
    past: grouped ? past : [...past.slice(-39), project],
    group: action.group, time: action.time, future: [],
  }
}

export function useProject() {
  const [state, dispatch] = useReducer(history, initialProject, start)
  const [ready, setReady] = useState(false)
  const [saveStatus, setSaveStatus] = useState('Loading')
  useEffect(() => {
    let active = true
    draft().then(value => {
      if (active && value) dispatch({ type: 'load', value: { ...initialProject, ...value } })
    }).catch(() => {}).finally(() => {
      if (active) setReady(true)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!ready) return
    let active = true
    setSaveStatus('Saving')
    const save = () => draft(state.project).then(() => {
      if (active) setSaveStatus('Saved to this browser')
    }).catch(() => {
      if (active) setSaveStatus('Local save unavailable')
    })
    const timer = window.setTimeout(save, 250)
    window.addEventListener('pagehide', save)
    return () => {
      active = false
      window.clearTimeout(timer)
      window.removeEventListener('pagehide', save)
    }
  }, [state.project, ready])

  return {
    ready, saveStatus, project: state.project,
    change: (patch, group) => dispatch({ patch, group, time: Date.now() }),
    undo: state.past.length ? () => dispatch({ type: 'undo' }) : null,
    redo: state.future.length ? () => dispatch({ type: 'redo' }) : null,
  }
}
