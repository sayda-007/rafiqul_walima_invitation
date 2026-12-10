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

type Spark = { dx: number; dy: number; size: number; delay: number; dur: number; tone: 'gold' | 'silver'; star?: boolean }

// One coordinated burst from the envelope opening (closure point), plus a short trail.
const SPARKS: Spark[] = [
  { dx: -10, dy: -116, size: 4, delay: 0.2, dur: 1.02, tone: 'gold', star: true },
  { dx: -70, dy: -90, size: 3, delay: 0.23, dur: 0.98, tone: 'silver' },
  { dx: 62, dy: -96, size: 3, delay: 0.25, dur: 1, tone: 'gold' },
  { dx: -118, dy: -58, size: 3, delay: 0.28, dur: 0.96, tone: 'gold' },
  { dx: 116, dy: -64, size: 3, delay: 0.3, dur: 0.96, tone: 'silver' },
  { dx: -42, dy: -144, size: 2, delay: 0.33, dur: 1.05, tone: 'silver', star: true },
  { dx: 38, dy: -136, size: 2, delay: 0.35, dur: 1.02, tone: 'gold' },
  { dx: -148, dy: -20, size: 2, delay: 0.38, dur: 0.94, tone: 'silver' },
  { dx: 144, dy: -24, size: 2, delay: 0.4, dur: 0.94, tone: 'gold' },
  { dx: -24, dy: -164, size: 3, delay: 0.43, dur: 1.08, tone: 'gold', star: true },
  { dx: 18, dy: -156, size: 2, delay: 0.46, dur: 1.04, tone: 'silver' },
  { dx: -92, dy: -124, size: 2, delay: 0.49, dur: 0.98, tone: 'gold' },
  { dx: 86, dy: -120, size: 2, delay: 0.51, dur: 0.98, tone: 'silver' },
  { dx: 0, dy: -104, size: 5, delay: 0.22, dur: 0.9, tone: 'gold', star: true },
]

// The top flap is a soft, ogee shape (not a hard triangle).
const FLAP_PATH =
  'M0 0 H400 V10 C400 34 384 55 356 72 C318 95 278 112 244 128 C226 136 212 146 200 150 C188 146 174 136 156 128 C122 112 82 95 44 72 C16 55 0 34 0 10 Z'
const FLAP_INNER =
  'M8 9 H392 V13 C392 31 378 49 352 64 C316 86 278 102 245 118 C227 126 213 135 200 140 C187 135 173 126 155 118 C122 102 84 86 48 64 C22 49 8 31 8 13 Z'

// Organic pressed-wax perimeter. Deliberately not a perfect circle.
const WAX_BLOB =
  'M100 11 C124 10 148 20 162 39 C176 58 187 82 184 105 C181 128 168 150 148 166 C128 182 104 191 80 187 C56 183 34 169 21 149 C8 129 5 104 10 80 C15 56 28 35 48 23 C64 14 82 12 100 11 Z'

export function Envelope({ onOpen }: EnvelopeProps) {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    // The reveal choreography runs ~1.5s before the welcome stage takes over.
    window.setTimeout(() => onOpen(), reduced ? 20 : 1500)
  }

  return (
    <section
      className={`envelope-stage ${opening ? 'is-opening' : ''}`}
      aria-label="Invitation envelope"
    >
      <div className="envelope-aura" aria-hidden="true" />

      <motion.div
        className={`envelope ${opening ? 'is-opening' : ''}`}
        initial={{ opacity: 0, y: 24, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        onClick={open}
      >
        {/* Envelope body layers */}
        <div className="env-back" aria-hidden="true" />
        <div className="env-texture" aria-hidden="true" />
        <div className="env-damask" aria-hidden="true" />
        <div className="env-liner" aria-hidden="true" />

        {/* The invitation card that rises out of the pocket */}
        <div className="env-letter" aria-hidden="true">
          <div className="env-letter-face">
            <span className="env-letter-crest" aria-hidden="true">❖</span>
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

        {/* Subtle side gussets – narrow folds, not oversized triangles */}
        <div className="env-flap env-flap-left" aria-hidden="true" />
        <div className="env-flap env-flap-right" aria-hidden="true" />

        {/* Shallow, curved lower pocket */}
        <svg
          className="env-flap env-flap-bottom"
          viewBox="0 0 400 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="env-pocket-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5a3377" />
              <stop offset="18%" stopColor="#42225d" />
              <stop offset="58%" stopColor="#2c163f" />
              <stop offset="100%" stopColor="#1b0c2a" />
            </linearGradient>
            <linearGradient id="env-pocket-lip" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(228, 201, 137, 0)" />
              <stop offset="18%" stopColor="rgba(228, 201, 137, 0.2)" />
              <stop offset="50%" stopColor="rgba(243, 231, 194, 0.52)" />
              <stop offset="82%" stopColor="rgba(228, 201, 137, 0.2)" />
              <stop offset="100%" stopColor="rgba(228, 201, 137, 0)" />
            </linearGradient>
            <linearGradient id="env-pocket-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.05)" />
              <stop offset="26%" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
          <path
            d="M0 200 L0 86 C48 74 92 58 138 38 C162 28 182 16 200 4 C218 16 238 28 262 38 C308 58 352 74 400 86 L400 200 Z"
            fill="url(#env-pocket-fill)"
          />
          <path
            d="M0 86 C48 74 92 58 138 38 C162 28 182 16 200 4 C218 16 238 28 262 38 C308 58 352 74 400 86"
            fill="none"
            stroke="url(#env-pocket-lip)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 98 C48 86 92 70 138 50 C162 40 182 28 200 16 C218 28 238 40 262 50 C308 70 352 86 400 98 L400 200 L0 200 Z"
            fill="url(#env-pocket-light)"
          />
        </svg>

        <div className="env-pocket-shadow" aria-hidden="true" />

        {/* Bottom ornamental corners sit on the body */}
        <FiligreeCorner className="env-corner env-corner-bl" />
        <FiligreeCorner className="env-corner env-corner-br" />

        {/* The real top flap, hinged on the top edge and opened in 3D */}
        <svg
          className="env-flap-top"
          viewBox="0 0 400 150"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="env-flap-gold" x1="0.08" y1="0" x2="0.92" y2="1">
              <stop offset="0%" stopColor="#54306d" />
              <stop offset="32%" stopColor="#3c2055" />
              <stop offset="68%" stopColor="#2a133e" />
              <stop offset="100%" stopColor="#1c0c2c" />
            </linearGradient>
            <linearGradient id="env-flap-sheen" x1="0.15" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.1)" />
              <stop offset="38%" stopColor="rgba(255, 255, 255, 0.015)" />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0.18)" />
            </linearGradient>
            <radialGradient id="env-flap-halo" cx="50%" cy="76%" r="46%">
              <stop offset="0%" stopColor="rgba(228, 201, 137, 0.12)" />
              <stop offset="55%" stopColor="rgba(150, 105, 185, 0.05)" />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
            </radialGradient>
            <pattern id="env-flap-damask" width="112" height="112" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="rgba(208, 184, 225, 0.16)" strokeWidth="0.7">
                <path d="M56 22 C68 34 68 48 56 60 C44 48 44 34 56 22 Z" />
                <path d="M56 90 C68 78 68 64 56 52 C44 64 44 78 56 90 Z" opacity=".7" />
                <path d="M22 56 C34 44 48 44 60 56 C48 68 34 68 22 56 Z" opacity=".55" />
                <path d="M90 56 C78 44 64 44 52 56 C64 68 78 68 90 56 Z" opacity=".55" />
                <circle cx="56" cy="56" r="4.2" />
                <path d="M56 0 L56 14 M56 98 L56 112 M0 56 L14 56 M98 56 L112 56" opacity=".45" />
              </g>
              <g fill="rgba(228, 201, 137, 0.14)">
                <circle cx="56" cy="56" r="1.4" />
                <circle cx="56" cy="16" r="1" />
                <circle cx="16" cy="56" r="1" />
              </g>
            </pattern>
            <clipPath id="env-flap-clip">
              <path d={FLAP_PATH} />
            </clipPath>
          </defs>

          <path d={FLAP_PATH} fill="url(#env-flap-gold)" />
          <g clipPath="url(#env-flap-clip)">
            <rect x="0" y="0" width="400" height="150" fill="url(#env-flap-damask)" opacity="0.62" />
            <rect x="0" y="0" width="400" height="150" fill="url(#env-flap-halo)" />
            <path d={FLAP_PATH} fill="url(#env-flap-sheen)" />
            <path
              d="M0 12 C34 34 74 52 116 68 C154 82 180 102 200 124 C220 102 246 82 284 68 C326 52 366 34 400 12"
              fill="none"
              stroke="rgba(228, 201, 137, 0.08)"
              strokeWidth="1.1"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          <path
            d={FLAP_PATH}
            fill="none"
            stroke="rgba(198, 187, 207, 0.34)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={FLAP_INNER}
            fill="none"
            stroke="rgba(197, 161, 91, 0.24)"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />

          {/* Restrained silver filigree on the flap itself */}
          <g fill="none" stroke="rgba(200, 189, 211, 0.42)" strokeLinecap="round">
            <path d="M144 34 C160 46 176 46 192 34" strokeWidth="0.8" />
            <path d="M256 34 C240 46 224 46 208 34" strokeWidth="0.8" />
            <path d="M148 46 C158 54 170 58 182 54" strokeWidth="0.7" opacity=".7" />
            <path d="M252 46 C242 54 230 58 218 54" strokeWidth="0.7" opacity=".7" />
            <path d="M200 28 C207 38 207 46 200 54 C193 46 193 38 200 28 Z" strokeWidth="0.9" />
          </g>
          <g fill="rgba(228, 201, 137, 0.6)">
            <circle cx="200" cy="58" r="1.6" />
            <circle cx="170" cy="42" r="1.1" />
            <circle cx="230" cy="42" r="1.1" />
          </g>

          <path
            d="M0 2 H400"
            stroke="rgba(10, 4, 18, 0.5)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Top corners live with the flap so they rotate away with it */}
        <div className="env-flap-decor" aria-hidden="true">
          <FiligreeCorner className="env-corner env-corner-tl" />
          <FiligreeCorner className="env-corner env-corner-tr" />
        </div>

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
              <WaxSealArt />
              <span className="seal-glow" aria-hidden="true" />
              <RFMonogram className="seal-monogram" idPrefix="seal" minimal />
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

        {/* Warm light escaping from inside the envelope when opened */}
        <span className={`envelope-glow ${opening ? 'is-on' : ''}`} aria-hidden="true" />
        <span className={`envelope-inner-light ${opening ? 'is-on' : ''}`} aria-hidden="true" />

        {/* Coordinated sparkle burst from the envelope opening (one burst + short trail) */}
        {opening && !reduced && (
          <div className="envelope-sparks" aria-hidden="true">
            {SPARKS.map((spark, index) => (
              <span
                key={index}
                className={`envelope-spark ${spark.star ? 'is-star' : ''} ${index > 9 ? 'spark-trail' : ''}`}
                data-tone={spark.tone}
                style={
                  {
                    '--dx': `${spark.dx}px`,
                    '--dy': `${spark.dy}px`,
                    '--size': `${spark.size}px`,
                    '--delay': `${spark.delay}s`,
                    '--dur': `${spark.dur}s`,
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

/** Silver Victorian corner filigree, mirrored by CSS for the other corners. */
function FiligreeCorner({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round">
        <path d="M3 157 V32 Q3 3 32 3 H157" />
        <path d="M10 150 V35 Q10 10 35 10 H150" opacity=".55" />
        <path d="M3 32 C28 32 45 18 45 3" />
        <path d="M10 48 C38 48 61 28 62 10" opacity=".62" />
        <path d="M28 3 C27 24 16 40 3 48" opacity=".55" />
        <path d="M46 3 C46 30 62 46 90 46 C68 34 62 20 66 10" />
        <path d="M3 46 C30 46 46 62 46 90 C34 68 20 62 10 66" />
        <path d="M76 3 C90 14 104 18 120 16 C108 24 104 34 108 44 C98 36 88 34 80 38" opacity=".62" />
        <path d="M3 76 C14 90 18 104 16 120 C24 108 34 104 44 108 C36 98 34 88 38 80" opacity=".62" />
        <path d="M64 10 C74 18 86 22 98 20" opacity=".42" />
        <path d="M10 64 C18 74 22 86 20 98" opacity=".42" />
        <path
          d="M22 10 C34 10 44 20 44 32 C32 32 22 22 22 10 Z"
          fill="currentColor"
          fillOpacity=".08"
          stroke="none"
        />
        <path
          d="M10 22 C10 34 20 44 32 44 C32 32 22 22 10 22 Z"
          fill="currentColor"
          fillOpacity=".08"
          stroke="none"
        />
        <circle cx="46" cy="46" r="10" opacity=".32" />
        <circle cx="46" cy="46" r="3.6" />
        <path d="M120 3 l2.6 4 -2.6 4 -2.6 -4z" fill="currentColor" stroke="none" />
        <path d="M3 120 l4 2.6 -4 2.6 -4 -2.6z" fill="currentColor" stroke="none" />
      </g>
      <g fill="#d9c189">
        <circle cx="30" cy="30" r="1.8" />
        <circle cx="66" cy="66" r="1.4" opacity=".85" />
        <circle cx="96" cy="20" r="1.15" opacity=".75" />
        <circle cx="20" cy="96" r="1.15" opacity=".75" />
      </g>
    </svg>
  )
}

/** Pressed royal-purple sealing wax with an engraved inner ring. */
function WaxSealArt() {
  return (
    <svg className="seal-wax-art" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="wax-fill" cx="35%" cy="27%" r="84%">
          <stop offset="0%" stopColor="#8a5aa3" />
          <stop offset="17%" stopColor="#6b3d85" />
          <stop offset="42%" stopColor="#4a2464" />
          <stop offset="69%" stopColor="#2e1444" />
          <stop offset="100%" stopColor="#180821" />
        </radialGradient>
        <radialGradient id="wax-shade" cx="50%" cy="96%" r="72%">
          <stop offset="0%" stopColor="#07010d" stopOpacity=".58" />
          <stop offset="60%" stopColor="#07010d" stopOpacity=".18" />
          <stop offset="100%" stopColor="#07010d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wax-lift" cx="34%" cy="24%" r="38%">
          <stop offset="0%" stopColor="#f6e6ff" stopOpacity=".2" />
          <stop offset="100%" stopColor="#f6e6ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wax-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8c2e8" stopOpacity=".62" />
          <stop offset="38%" stopColor="#8b649f" stopOpacity=".28" />
          <stop offset="72%" stopColor="#1a0a25" stopOpacity=".42" />
          <stop offset="100%" stopColor="#0c0311" stopOpacity=".7" />
        </linearGradient>
        <filter id="wax-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.038 0.052"
            numOctaves="2"
            seed="8"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="wax-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wax-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="12" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" result="mono" />
          <feComponentTransfer in="mono" result="grain">
            <feFuncA type="table" tableValues="0 0.2" />
          </feComponentTransfer>
          <feComposite in="grain" in2="SourceAlpha" operator="in" />
        </filter>
        <path id="wax-blob" d={WAX_BLOB} />
      </defs>

      <g filter="url(#wax-edge)">
        {/* Darker under-lip gives the wax a pressed, dimensional edge */}
        <use href="#wax-blob" fill="#12061b" transform="translate(1.5 4.5) scale(1.012)" />
        <use href="#wax-blob" fill="url(#wax-fill)" />
        <use href="#wax-blob" fill="url(#wax-shade)" />
        <use href="#wax-blob" fill="url(#wax-lift)" />
        <use
          href="#wax-blob"
          fill="none"
          transform="translate(14.5 14.5) scale(0.855)"
          stroke="url(#wax-rim)"
          strokeWidth="2.4"
          vectorEffect="non-scaling-stroke"
        />
        <use
          href="#wax-blob"
          fill="none"
          transform="translate(18.5 18.5) scale(0.815)"
          stroke="rgba(10, 3, 17, 0.34)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          cx="84"
          cy="62"
          rx="35"
          ry="24"
          fill="#f7e9ff"
          opacity=".075"
          filter="url(#wax-soft)"
        />

        {/* Engraved ornamental ring */}
        <g fill="none" stroke="#e4c989" strokeLinecap="round">
          <circle cx="100" cy="100" r="59" strokeWidth="1" strokeOpacity=".34" />
          <circle
            cx="100"
            cy="100"
            r="54"
            strokeWidth="1.1"
            strokeOpacity=".5"
            strokeDasharray="1 6.5"
          />
          <path
            d="M100 39 C109 47 109 57 100 65 C91 57 91 47 100 39 Z"
            strokeWidth="1"
            strokeOpacity=".32"
          />
          <path
            d="M100 161 C109 153 109 143 100 135 C91 143 91 153 100 161 Z"
            strokeWidth="1"
            strokeOpacity=".28"
          />
          <path
            d="M39 100 C47 91 57 91 65 100 C57 109 47 109 39 100 Z"
            strokeWidth="1"
            strokeOpacity=".28"
          />
          <path
            d="M161 100 C153 91 143 91 135 100 C143 109 153 109 161 100 Z"
            strokeWidth="1"
            strokeOpacity=".28"
          />
          <path d="M52 52 C60 58 62 66 58 74" strokeWidth=".8" strokeOpacity=".22" />
          <path d="M148 52 C140 58 138 66 142 74" strokeWidth=".8" strokeOpacity=".22" />
        </g>
        <g fill="#e4c989" opacity=".48">
          <circle cx="100" cy="34" r="1.6" />
          <circle cx="100" cy="166" r="1.6" />
          <circle cx="34" cy="100" r="1.6" />
          <circle cx="166" cy="100" r="1.6" />
          <circle cx="70" cy="43" r="1.1" />
          <circle cx="130" cy="43" r="1.1" />
          <circle cx="70" cy="157" r="1.1" />
          <circle cx="130" cy="157" r="1.1" />
        </g>

        <use href="#wax-blob" fill="#fff" filter="url(#wax-grain)" opacity=".55" />
      </g>
    </svg>
  )
}
