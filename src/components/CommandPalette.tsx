import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import '../styles/CommandPalette.css'
import { GITHUB_URL, getLinkedInHref } from '../site'

export type PaletteCommand = {
  id: string
  label: string
  hint?: string
  action: () => void
}

type Props = {
  commands: PaletteCommand[]
}

const CommandPalette = ({ commands }: Props) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlight, setHighlight] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      c =>
        c.label.toLowerCase().includes(q) ||
        c.hint?.toLowerCase().includes(q) ||
        c.id.includes(q)
    )
  }, [commands, query])

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setHighlight(0)
  }, [])

  const run = useCallback(
    (cmd: PaletteCommand) => {
      cmd.action()
      close()
    },
    [close]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      }
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  useEffect(() => {
    if (open) {
      setHighlight(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 0)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    setHighlight(h => Math.min(h, Math.max(0, filtered.length - 1)))
  }, [filtered.length])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight(h => (h + 1) % Math.max(filtered.length, 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight(h => (h - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1))
    }
    if (e.key === 'Enter' && filtered[highlight]) {
      e.preventDefault()
      run(filtered[highlight])
    }
  }

  if (!open) return null

  return createPortal(
    <div className="palette-backdrop" role="presentation" onMouseDown={close}>
      <div
        className="palette-dialog"
        role="dialog"
        aria-label="Command Palette"
        onMouseDown={e => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="palette-input"
          placeholder="Jump to section…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          spellCheck={false}
        />
        <ul className="palette-list">
          {filtered.length === 0 && (
            <li className="palette-empty">No matches</li>
          )}
          {filtered.map((cmd, i) => (
            <li key={cmd.id}>
              <button
                type="button"
                className={`palette-item ${i === highlight ? 'palette-item-active' : ''}`}
                onMouseEnter={() => setHighlight(i)}
                onClick={() => run(cmd)}
              >
                <span>{cmd.label}</span>
                {cmd.hint && <span className="palette-item-hint">{cmd.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Go</span>
          <span><kbd>Esc</kbd> Close</span>
        </div>
      </div>
    </div>,
    document.body
  )
}

export const buildExternalCommands = (): PaletteCommand[] => {
  const out: PaletteCommand[] = []
  if (GITHUB_URL) {
    out.push({
      id: 'ext-github',
      label: 'Open GitHub',
      hint: 'External',
      action: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')
    })
  }
  out.push({
    id: 'ext-linkedin',
    label: 'Open LinkedIn',
    hint: 'External',
    action: () => window.open(getLinkedInHref(), '_blank', 'noopener,noreferrer')
  })
  return out
}

export default CommandPalette
