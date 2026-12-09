import { useEffect, useState } from 'react'
import { invitationData } from '../data/invitationData'

type CountdownState = { days: number; hours: number; minutes: number; seconds: number }

export function Countdown() {
  const [time, setTime] = useState<CountdownState>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [reached, setReached] = useState(false)

  useEffect(() => {
    const target = new Date(invitationData.eventDateTime)
    const update = () => {
      const diff = target.getTime() - Date.now()
      if (!Number.isFinite(diff) || diff <= 0) {
        setReached(true)
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      const total = Math.floor(diff / 1000)
      setReached(false)
      setTime({
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
      })
    }
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (reached) {
    return <p className="countdown-arrived">The blessed day has arrived. We are grateful for your presence.</p>
  }

  const items: [string, number][] = [
    ['Days', time.days],
    ['Hours', time.hours],
    ['Minutes', time.minutes],
    ['Seconds', time.seconds],
  ]

  return (
    <div className="countdown-grid" aria-label="Countdown to the Wedding Reception celebration">
      {items.map(([label, value]) => (
        <div className="count-box" key={label}>
          <span className="count-value">{String(value).padStart(2, '0')}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  )
}
