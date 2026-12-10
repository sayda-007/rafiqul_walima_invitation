import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { RFMonogram } from './RFMonogram'

type EnvelopeProps = { onOpen: () => void }

type Ember = { dx: number; dy: number; size: number; delay: number; tone: 'gold' | 'silver' }

// Hand-tuned burst directions so the particles feel scattered, not mechanical.
const EMBERS: Ember[] = [
  { dx: -78, dy: -54, size: 5, delay: 0.02, tone: 'gold' },
  { dx: 72, dy: -62, size: 4, delay: 0.05, tone: 'silver' },
  { dx: -104, dy: 8, size: 3, delay: 0.1, tone: 'gold' },
  { dx: 108, dy: 16, size: 4, delay: 0.08, tone: 'gold' },
  { dx: -46, dy: -96, size: 3, delay: 0.12, tone: 'silver' },
  { dx: 38, dy: -104, size: 5, delay: 0.16, tone: 'gold' },
  { dx: -92, dy: 62, size: 3, delay: 0.18, tone: 'silver' },
  { dx: 86, dy: 70, size: 4, delay: 0.14, tone: 'gold' },
  { dx: -8, dy: -122, size: 3, delay: 0.2, tone: 'gold' },
  { dx: 12, dy: 118, size: 3, delay: 0.22, tone: 'silver' },
  { dx: -128, dy: -18, size: 3, delay: 0.24, tone: 'gold' },
  { dx: 130, dy: -22, size: 3, delay: 0.26, tone: 'silver' },
]

type Spark = { top: string; left: string; size: number; delay: number }

const SPARKS: Spark[] = [
  { top: '6%', left: '12%', size: 4, delay: 0.08 },
  { top: '2%', left: '72%', size: 3, delay: 0.2 },
  { top: '24%', left: '-3%', size: 3, delay: 0.28 },
  { top: '68%', left: '-4%', size: 4, delay: 0.16 },
  { top: '91%', left: '22%', size: 3, delay: 0.34 },
  { top: '94%', left: '78%', size: 4, delay: 0.24 },
  { top: '62%', left: '102%', size: 3, delay: 0.12 },
  { top: '18%', left: '101%', size: 4, delay: 0.3 },
]

export function Envelope({ onOpen }: EnvelopeProps) {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    // The reveal choreography runs ~1.4s before the welcome stage takes over.
    window.setTimeout(() => onOpen(), reduced ? 20 : 1400)
  }

  return (
    <section
      className={`envelope-stage ${opening ? 'is-opening' : ''}`}
      aria-label="Invitation envelope"
    >
      <div className="envelope-aura" aria-hidden="true" />

      <motion.div
        className={`envelope ${opening ? 'is-opening' : ''}`}
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        onClick={open}
      >
        {/* Envelope body layers */}
        <div className="env-back" aria-hidden="true" />
        <div className="env-texture" aria-hidden="true" />
        <div className="env-liner" aria-hidden="true" />

        {/* The invitation card that rises out of the pocket */}
        <div className="env-letter" aria-hidden="true">
          <div className="env-letter-face">
            <RFMonogram className="env-letter-mono" idPrefix="letter" />
            <p className="env-letter-names">
              Rafiqul <span>&amp;</span> Farhana
            </p>
            <span className="env-letter-rule" />
            <p className="env-letter-date">16 January 2027</p>
          </div>
        </div>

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

        {/* Pocket folds */}
        <div className="env-pocket-shadow" aria-hidden="true" />
        <div className="env-flap env-flap-left" aria-hidden="true" />
        <div className="env-flap env-flap-right" aria-hidden="true" />
        <div className="env-flap env-flap-bottom" aria-hidden="true">
          <span className="env-pocket-edge" aria-hidden="true" />
          <span className="env-pocket-notch" aria-hidden="true" />
        </div>

        {/* The real top flap, hinged on the top edge and opened in 3D */}
        <svg
          className="env-flap-top"
          viewBox="0 0 100 62"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="env-flap-gold" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#452563" />
              <stop offset="45%" stopColor="#2f1848" />
              <stop offset="100%" stopColor="#1f0f33" />
            </linearGradient>
            <linearGradient id="env-flap-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path d="M0 0 H100 L50 62 Z" fill="url(#env-flap-gold)" />
          <path d="M0 0 H100 L50 62 Z" fill="url(#env-flap-sheen)" />
          <path
            d="M0 0 H100 L50 62 Z"
            fill="none"
            stroke="rgba(185, 175, 191, 0.28)"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M8 8 H92 L50 54 Z"
            fill="none"
            stroke="rgba(197, 161, 91, 0.2)"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Fine seam under the seal */}
        <span className="env-seam" aria-hidden="true" />

        {/* Ambience around the resting envelope */}
        <div className="env-ambient-sparks" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`env-ambient-spark s-${i + 1}`} />
          ))}
        </div>

        {/* Center seal */}
        <div className="seal-area">
          <div className="seal-stack">
            <motion.button
              type="button"
              className={`wax-seal ${opening ? 'opening' : ''}`}
              onClick={(event) => {
                event.stopPropagation()
                open()
              }}
              aria-label="Open the wedding invitation"
              disabled={opening}
              whileHover={!opening && !reduced ? { scale: 1.035 } : undefined}
              whileTap={!opening && !reduced ? { scale: 0.98 } : undefined}
            >
              <span className="seal-wax-texture" aria-hidden="true" />
              <span className="seal-outer-ring" aria-hidden="true" />
              <span className="seal-inner-ring" aria-hidden="true" />
              <span className="seal-notches" aria-hidden="true" />
              <span className="seal-glow" aria-hidden="true" />
              <RFMonogram className="seal-monogram" idPrefix="seal" />
              <span className="seal-shimmer" aria-hidden="true" />
            </motion.button>

            <span className={`seal-flare ${opening ? 'is-on' : ''}`} aria-hidden="true" />

            {opening && (
              <div className="seal-emission" aria-hidden="true">
                {EMBERS.map((ember, index) => (
                  <span
                    key={index}
                    className="seal-ember"
                    style={
                      {
                        '--dx': `${ember.dx}px`,
                        '--dy': `${ember.dy}px`,
                        '--size': `${ember.size}px`,
                        '--delay': `${ember.delay}s`,
                      } as CSSProperties
                    }
                    data-tone={ember.tone}
                  />
                ))}
              </div>
            )}
          </div>

          <motion.div
            className="click-prompt"
            initial={{ opacity: 0, y: 10 }}
            animate={opening ? { opacity: 0, y: 6 } : { opacity: 1, y: 0 }}
            transition={{
              delay: opening ? 0 : reduced ? 0 : 0.35,
              duration: reduced ? 0.01 : opening ? 0.3 : 0.55,
            }}
          >
            <span className="click-prompt-en">Click Here</span>
            <span className="click-prompt-bn">এখানে চাপুন</span>
          </motion.div>
        </div>

        {/* Soft localized bloom that follows the opening */}
        <span className={`envelope-glow ${opening ? 'is-on' : ''}`} aria-hidden="true" />

        {/* Stars that briefly illuminate around the envelope */}
        {opening && (
          <div className="envelope-sparks" aria-hidden="true">
            {SPARKS.map((spark, index) => (
              <span
                key={index}
                className="envelope-spark"
                style={
                  {
                    top: spark.top,
                    left: spark.left,
                    '--size': `${spark.size}px`,
                    '--delay': `${spark.delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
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
