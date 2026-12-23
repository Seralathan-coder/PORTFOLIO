import { useCallback, useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/personalInfo'

const ROWS = ['ABCDEFGH', 'IJKLMNOPQ', 'RSTUVWXYZ']

const BULB_PALETTE = [
  { color: '#ff3b2f', glow: 'rgba(255, 59, 47, 0.85)' },
  { color: '#ffd23f', glow: 'rgba(255, 190, 47, 0.85)' },
  { color: '#3fa7ff', glow: 'rgba(63, 167, 255, 0.85)' },
  { color: '#4cff7a', glow: 'rgba(76, 255, 122, 0.85)' },
]

export function AlphabetWall() {
  const [lit, setLit] = useState<Record<string, boolean>>({})
  const [message, setMessage] = useState('')
  const timersRef = useRef<Record<string, number>>({})

  const lightUp = useCallback((char: string) => {
    const c = char.toUpperCase()
    if (!/^[A-Z]$/.test(c)) return
    setLit((prev) => ({ ...prev, [c]: true }))
    if (timersRef.current[c]) {
      window.clearTimeout(timersRef.current[c])
    }
    timersRef.current[c] = window.setTimeout(() => {
      setLit((prev) => {
        if (!prev[c]) return prev
        const next = { ...prev }
        delete next[c]
        return next
      })
    }, 900)
  }, [])

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t))
    }
  }, [])

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setMessage(value)
    const lastChar = value.slice(-1)
    if (lastChar) lightUp(lastChar)
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent('Hello Seralathan')
    const body = encodeURIComponent(message.trim() || 'Hi Seralathan, I saw your portfolio!')
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
  }

  return (
    <div>
      <div className="ud-wall" aria-label="Interactive Hawkins alphabet wall">
        {ROWS.map((row, rowIdx) => (
          <div className="ud-wall-row" key={row}>
            {row.split('').map((ch, idx) => {
              const palette = BULB_PALETTE[(rowIdx * 5 + idx) % BULB_PALETTE.length]
              const isOn = Boolean(lit[ch])
              return (
                <button
                  key={ch}
                  type="button"
                  className={`ud-letter${isOn ? ' on' : ''}`}
                  style={
                    {
                      '--bulb-color': palette.color,
                      '--bulb-glow': palette.glow,
                    } as React.CSSProperties
                  }
                  onPointerEnter={() => lightUp(ch)}
                  onClick={() => lightUp(ch)}
                  aria-label={`Light letter ${ch}`}
                >
                  <i />
                  {ch}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend}>
        <input
          className="ud-msg-input"
          type="text"
          value={message}
          onChange={handleInput}
          placeholder="Write your message to me"
          aria-label="Your message"
        />
        <button className="ud-btn" type="submit">
          Send with my email app
        </button>
      </form>
    </div>
  )
}
