import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import './App.css'
import { CelestialBackground } from './components/CelestialBackground'
import { Envelope } from './components/Envelope'
import { InvitationCard } from './components/InvitationCard'
import { MusicPlayer } from './components/MusicPlayer'
import type { MusicPlayerHandle } from './components/MusicPlayer'

const isAtDocumentEnd = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

const getActiveSectionIndex = (sections: HTMLElement[]) => {
  if (!sections.length) return 0
  if (isAtDocumentEnd()) return sections.length - 1
  const readingLine = window.innerHeight * 0.45
  let activeIndex = 0
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) activeIndex = index
  })
  return activeIndex
}

export default function App() {
  const [stage, setStage] = useState<'envelope' | 'welcome' | 'invitation'>('envelope')
  const [activeSection, setActiveSection] = useState(0)
  const [sectionCount, setSectionCount] = useState(0)
  const musicRef = useRef<MusicPlayerHandle>(null)
  const rafRef = useRef<number | null>(null)
  const reduced = useReducedMotion()

  // Opening the envelope no longer touches the music.
  const handleOpen = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    setStage('welcome')
  }

  // Enter Invitation is the user gesture that starts the audio, on the exact
  // welcome -> invitation transition. Same call stack as the button click.
  const handleEnterInvitation = () => {
    musicRef.current?.start()
    setStage('invitation')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goToEnvelopeTop = useCallback(() => {
    setStage('envelope')
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }, [reduced])

  const goToWelcome = useCallback(() => {
    setStage('welcome')
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }, [reduced])

  // Track active invitation section from actual scroll position (no heavy work).
  useEffect(() => {
    if (stage !== 'invitation') return

    const getSections = () => Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))

    const update = () => {
      const sections = getSections()
      setSectionCount(sections.length)
      if (!sections.length) {
        setActiveSection(0)
        return
      }
      setActiveSection(getActiveSectionIndex(sections))
    }

    const schedule = () => {
      if (rafRef.current !== null) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        update()
      })
    }

    // Initial sync after mount/layout (async to avoid synchronous setState-in-effect lint).
    const raf = window.requestAnimationFrame(update)
    const t = window.setTimeout(update, 60)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(t)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [stage])

  const effectiveSectionCount = stage === 'invitation' ? sectionCount : 0
  const effectiveActiveSection = stage === 'invitation' ? activeSection : 0

  const handleNavDown = () => {
    if (stage !== 'invitation') return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    if (!sections.length) return
    const current = getActiveSectionIndex(sections)
    const next = sections[Math.min(current + 1, sections.length - 1)]
    if (next && current < sections.length - 1) {
      next.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const handleNavUp = () => {
    if (stage !== 'invitation') return

    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    if (!sections.length) return
    const current = getActiveSectionIndex(sections)

    // Final page (family welcome) -> back to very top of website (envelope).
    if (current >= sections.length - 1) {
      goToEnvelopeTop()
      return
    }

    // First invitation section -> previous logical page is welcome.
    if (current <= 0) {
      goToWelcome()
      return
    }

    const prev = sections[current - 1]
    prev?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  // Navigation arrows appear only on the main invitation (starting at Bismillah/cover).
  // Envelope and separate Welcome page show no arrows.
  const onInvitation = stage === 'invitation'
  const onLastInvitationPage = onInvitation && effectiveSectionCount > 0 && effectiveActiveSection >= effectiveSectionCount - 1
  const showUp = onInvitation
  const showDown = onInvitation && !onLastInvitationPage

  return (
    <div className="app-shell">
      <CelestialBackground />

      <AnimatePresence mode="wait">
        {stage === 'envelope' && (
          <motion.div
            key="envelope"
            className="stage-wrap"
            exit={{ opacity: 0, scale: reduced ? 1 : 1.012, y: reduced ? 0 : -6 }}
            transition={{ duration: reduced ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Envelope onOpen={handleOpen} />
          </motion.div>
        )}

        {stage === 'welcome' && (
          <motion.div
            key="welcome"
            className="stage-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <InvitationCard initialView="welcome" onEnterInvitation={handleEnterInvitation} />
          </motion.div>
        )}

        {stage === 'invitation' && (
          <motion.div
            key="invitation"
            className="stage-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <InvitationCard initialView="invitation" onEnterInvitation={() => {}} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mounted once, outside the stage switch, so the track never restarts on navigation. */}
      <MusicPlayer ref={musicRef} visible={stage === 'invitation'} />

      <nav className="page-nav" aria-label="Page navigation">
        {showUp && (
          <button
            type="button"
            className="page-nav-btn page-nav-up"
            onClick={handleNavUp}
            aria-label={onLastInvitationPage ? 'Back to top' : 'Go to previous page'}
          >
            <ChevronUp size={22} className="page-nav-icon" aria-hidden="true" />
          </button>
        )}
        {showDown && (
          <button
            type="button"
            className="page-nav-btn page-nav-down"
            onClick={handleNavDown}
            aria-label="Go to next page"
          >
            <ChevronDown size={22} className="page-nav-icon" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  )
}