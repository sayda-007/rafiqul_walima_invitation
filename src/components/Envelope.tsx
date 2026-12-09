import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { RFMonogram } from './RFMonogram'

type EnvelopeProps = { onOpen: () => void }

export function Envelope({ onOpen }: EnvelopeProps) {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(() => onOpen(), reduced ? 20 : 1400)
  }

  return (
    <section className="envelope-stage" aria-label="Invitation envelope">
      <div className="envelope-aura" aria-hidden="true" />
      <motion.div
        className={`envelope ${opening ? 'is-opening' : ''}`}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Envelope body layers */}
        <div className="env-back" aria-hidden="true" />
        <div className="env-texture" aria-hidden="true" />
        <div className="env-border" aria-hidden="true" />
        <div className="env-border-inner" aria-hidden="true" />

        {/* Ornamental corners */}
        <svg className="env-corner env-corner-tl" viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="#b9afbf" strokeWidth="1.2" strokeLinecap="round">
            <path d="M5 115 L5 35 Q5 5 35 5 L115 5" />
            <path d="M14 106 L14 40 Q14 14 40 14 L106 14" opacity=".55" />
            <path d="M35 5 Q55 28 40 45 Q25 62 45 78" opacity=".7" />
            <path d="M5 35 Q28 55 45 40 Q62 25 78 45" opacity=".7" />
            <path d="M58 22 Q72 36 64 50 Q56 64 70 74" opacity=".45" />
          </g>
          <g fill="#c5a15b" opacity=".85">
            <circle cx="35" cy="35" r="3.5" />
            <circle cx="58" cy="58" r="2.5" />
            <path d="M20 20 l3 4-3 4-3-4z" fill="#d8c9a0" />
          </g>
        </svg>
        <svg className="env-corner env-corner-tr" viewBox="0 0 120 120" aria-hidden="true">
          <use href="#env-corner-shape" />
          <g fill="none" stroke="#b9afbf" strokeWidth="1.2" strokeLinecap="round">
            <path d="M5 115 L5 35 Q5 5 35 5 L115 5" />
            <path d="M14 106 L14 40 Q14 14 40 14 L106 14" opacity=".55" />
            <path d="M35 5 Q55 28 40 45 Q25 62 45 78" opacity=".7" />
            <path d="M5 35 Q28 55 45 40 Q62 25 78 45" opacity=".7" />
            <path d="M58 22 Q72 36 64 50 Q56 64 70 74" opacity=".45" />
          </g>
          <g fill="#c5a15b" opacity=".85">
            <circle cx="35" cy="35" r="3.5" />
            <circle cx="58" cy="58" r="2.5" />
            <path d="M20 20 l3 4-3 4-3-4z" fill="#d8c9a0" />
          </g>
        </svg>
        <svg className="env-corner env-corner-bl" viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="#b9afbf" strokeWidth="1.2" strokeLinecap="round">
            <path d="M5 115 L5 35 Q5 5 35 5 L115 5" />
            <path d="M14 106 L14 40 Q14 14 40 14 L106 14" opacity=".55" />
            <path d="M35 5 Q55 28 40 45 Q25 62 45 78" opacity=".7" />
            <path d="M5 35 Q28 55 45 40 Q62 25 78 45" opacity=".7" />
            <path d="M58 22 Q72 36 64 50 Q56 64 70 74" opacity=".45" />
          </g>
          <g fill="#c5a15b" opacity=".85">
            <circle cx="35" cy="35" r="3.5" />
            <circle cx="58" cy="58" r="2.5" />
            <path d="M20 20 l3 4-3 4-3-4z" fill="#d8c9a0" />
          </g>
        </svg>
        <svg className="env-corner env-corner-br" viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="#b9afbf" strokeWidth="1.2" strokeLinecap="round">
            <path d="M5 115 L5 35 Q5 5 35 5 L115 5" />
            <path d="M14 106 L14 40 Q14 14 40 14 L106 14" opacity=".55" />
            <path d="M35 5 Q55 28 40 45 Q25 62 45 78" opacity=".7" />
            <path d="M5 35 Q28 55 45 40 Q62 25 78 45" opacity=".7" />
            <path d="M58 22 Q72 36 64 50 Q56 64 70 74" opacity=".45" />
          </g>
          <g fill="#c5a15b" opacity=".85">
            <circle cx="35" cy="35" r="3.5" />
            <circle cx="58" cy="58" r="2.5" />
            <path d="M20 20 l3 4-3 4-3-4z" fill="#d8c9a0" />
          </g>
        </svg>

        {/* Flap hint lines */}
        <div className="env-flap env-flap-left" aria-hidden="true" />
        <div className="env-flap env-flap-right" aria-hidden="true" />
        <div className="env-flap env-flap-bottom" aria-hidden="true" />

        {/* Center seal */}
        <div className="seal-area">
          <motion.button
            type="button"
            className={`wax-seal ${opening ? 'opening' : ''}`}
            onClick={open}
            aria-label="Open the wedding invitation"
            disabled={opening}
            whileHover={!opening && !reduced ? { scale: 1.045 } : undefined}
            whileTap={!opening && !reduced ? { scale: 0.97 } : undefined}
          >
            <span className="seal-outer-ring" aria-hidden="true" />
            <span className="seal-inner-ring" aria-hidden="true" />
            <span className="seal-glow" aria-hidden="true" />
            <RFMonogram className="seal-monogram" idPrefix="seal" />
          </motion.button>

          <motion.div
            className="click-prompt"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.6, duration: reduced ? 0.01 : 0.7 }}
          >
            <span className="click-prompt-en">Click Here</span>
            <span className="click-prompt-bn">এখানে চাপুন</span>
          </motion.div>
        </div>

        {/* Opening light burst */}
        {opening && (
          <motion.div
            className="envelope-burst"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0.7], scale: [0.4, 1.2, 1.8] }}
            transition={{ duration: reduced ? 0.01 : 1.1, ease: 'easeOut' }}
          />
        )}
      </motion.div>

      <p className="envelope-names" aria-hidden="true">
        <span>Rafiqul</span>
        <span className="amp">&amp;</span>
        <span>Farhana</span>
      </p>
    </section>
  )
}
