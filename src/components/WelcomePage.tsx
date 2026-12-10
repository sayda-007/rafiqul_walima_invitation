import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { invitationData } from '../data/invitationData'

type Props = { onContinue: () => void }

export function WelcomePage({ onContinue }: Props) {
  const reduced = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  const d = (desktop: number, mobile: number) => (reduced ? 0.01 : (isMobile ? mobile : desktop))
  const y = (desktop: number, mobile: number) => (reduced ? 0 : (isMobile ? mobile : desktop))

  return (
    <section className="welcome-screen" aria-labelledby="welcome-heading">
      <div className="welcome-bg" aria-hidden="true">
        <div className="welcome-bg-glow welcome-bg-glow-a" />
        <div className="welcome-bg-glow welcome-bg-glow-b" />
      </div>

      <motion.div
        className="welcome-frame"
        initial={reduced ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.65, ease }}
      >
        <div className="welcome-frame-inner" aria-hidden="true" />
        <OrnateCorner className="w-corner tl" />
        <OrnateCorner className="w-corner tr" />
        <OrnateCorner className="w-corner bl" />
        <OrnateCorner className="w-corner br" />

        <motion.div
          className="welcome-content"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0.01 : 0.45, delay: reduced ? 0 : 0.1 }}
        >
          <motion.div
            className="welcome-kicker"
            initial={reduced ? false : { opacity: 0, y: y(-10, -6) }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.4, 0.3), delay: reduced ? 0 : 0.08, ease }}
          >
            <span className="welcome-kicker-line" />
            <span className="welcome-kicker-gem" />
            <span className="welcome-kicker-line" />
          </motion.div>

          <motion.h1
            id="welcome-heading"
            className="welcome-heading"
            initial={reduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: d(0.46, 0.34), delay: reduced ? 0 : 0.14, ease }}
          >
            {invitationData.salamEnglish}
          </motion.h1>

          <motion.div
            className="welcome-divider"
            initial={reduced ? false : { opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: d(0.42, 0.3), delay: reduced ? 0 : 0.22, ease }}
            aria-hidden="true"
          >
            <span className="wd-line" />
            <span className="wd-diamond" />
            <span className="wd-line" />
          </motion.div>

          <motion.p
            className="welcome-bengali welcome-salam-bn"
            lang="bn"
            initial={reduced ? false : { opacity: 0, y: y(10, 6) }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.4, 0.3), delay: reduced ? 0 : 0.28, ease }}
          >
            {invitationData.salamBengali}
          </motion.p>

          <motion.p
            className="welcome-intro"
            initial={reduced ? false : { opacity: 0, y: y(10, 6) }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.4, 0.3), delay: reduced ? 0 : 0.34, ease }}
          >
            {invitationData.welcomeIntro}
          </motion.p>

          <motion.button
            type="button"
            className="welcome-continue"
            onClick={onContinue}
            initial={reduced ? false : { opacity: 0, y: y(8, 5) }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: d(0.38, 0.28), delay: reduced ? 0 : 0.42, ease }}
            whileHover={reduced ? undefined : { y: -2 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
          >
            <span>Enter Invitation</span>
            <ChevronDown size={18} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

function OrnateCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 140 140" aria-hidden="true">
      <g fill="none" stroke="#b9afbf" strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 134 L6 36 Q6 6 36 6 L134 6" />
        <path d="M16 124 L16 42 Q16 16 42 16 L124 16" opacity=".5" />
        <path d="M36 6 Q62 32 44 54 Q26 76 52 94" opacity=".7" />
        <path d="M6 36 Q32 62 54 44 Q76 26 94 52" opacity=".7" />
        <path d="M70 24 Q86 40 76 58 Q66 76 84 90" opacity=".42" />
        <path d="M24 70 Q40 86 58 76 Q76 66 90 84" opacity=".42" />
        <circle cx="36" cy="36" r="10" opacity=".35" />
      </g>
      <g fill="#c5a15b">
        <circle cx="36" cy="36" r="3.2" />
        <circle cx="64" cy="64" r="2.2" opacity=".85" />
        <circle cx="94" cy="44" r="1.8" opacity=".7" />
        <circle cx="44" cy="94" r="1.8" opacity=".7" />
        <path d="M18 18 l3.5 5-3.5 5-3.5-5z" fill="#e4c989" />
      </g>
    </svg>
  )
}
