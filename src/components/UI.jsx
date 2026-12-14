import { useEffect, useRef } from 'react'
import { ChevronDown, X } from 'lucide-react'

export function IconButton({ label, children, className = '', ...props }) {
  return <button type="button" className={'icon-button ' + className} aria-label={label} title={label} {...props}>{children}</button>
}

export function Select({ label, value, onChange, options, children, className = '' }) {
  return (
    <label className={'select ' + className}>
      {children}
      <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
        {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
      <ChevronDown size={15} />
    </label>
  )
}

export function Dialog({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const element = ref.current
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog ref={ref} aria-label={title} onCancel={onClose}
      onClick={event => { if (event.target === ref.current) onClose() }}>
      <div className="dialog-content">
        <div className="heading"><h2>{title}</h2><IconButton label="Close" onClick={onClose}><X /></IconButton></div>
        {children}
      </div>
    </dialog>
  )
}
