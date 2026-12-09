import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import './App.css'
import { Envelope } from './components/Envelope'
import { InvitationCard } from './components/InvitationCard'
import { MusicPlayer } from './components/MusicPlayer'

export default function App() {
  const [stage, setStage] = useState<'envelope' | 'welcome' | 'invitation'>('envelope')
  const [musicEnabled, setMusicEnabled] = useState(false)
  const reduced = useReducedMotion()

  const handleOpen = () => {
    setMusicEnabled(true)
    setStage('welcome')
  }

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {stage === 'envelope' && (
          <motion.div
            key="envelope"
            className="stage-wrap"
            exit={{ opacity: 0, scale: reduced ? 1 : 1.02, filter: 'blur(6px)' }}
            transition={{ duration: reduced ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }}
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
            exit={{ opacity: 0, y: reduced ? 0 : -20 }}
            transition={{ duration: reduced ? 0.01 : 0.7 }}
          >
            <InvitationCard initialView="welcome" onEnterInvitation={() => setStage('invitation')} />
          </motion.div>
        )}

        {stage === 'invitation' && (
          <motion.div
            key="invitation"
            className="stage-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.01 : 0.8 }}
          >
            <InvitationCard initialView="invitation" onEnterInvitation={() => {}} />
          </motion.div>
        )}
      </AnimatePresence>

      <MusicPlayer shouldPlay={musicEnabled} />
    </div>
  )
}
