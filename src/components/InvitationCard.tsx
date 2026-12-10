import { motion, useReducedMotion } from 'framer-motion'
import type { MotionProps, Variants } from 'framer-motion'
import { useEffect, useState } from 'react'
import { MapPin, Phone } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Countdown } from './Countdown'
import { RFMonogram } from './RFMonogram'
import { WelcomePage } from './WelcomePage'

type Props = {
  initialView: 'welcome' | 'invitation'
  onEnterInvitation: () => void
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

// Desktop keeps the approved reveal timing.
const DESKTOP_VIEWPORT = { once: true, amount: 0.05, margin: '0px 0px -6% 0px' }
// Mobile: the card frame fades in once the card is meaningfully on screen.
const MOBILE_CARD_VIEWPORT = { once: true, amount: 0.22, margin: '0px 0px -10% 0px' }
// Mobile: each content group reveals as it crosses the lower edge of the screen.
const MOBILE_GROUP_VIEWPORT = { once: true, amount: 0.35, margin: '0px 0px -12% 0px' }

const MOBILE_RISE = 16
const MOBILE_GROUP_DURATION = 0.46
const MOBILE_STAGGER = 0.07
const MOBILE_MAX_ORDER = 4

export function InvitationCard({ initialView, onEnterInvitation }: Props) {
  const reduced = useReducedMotion()
  const dur = (seconds: number) => (reduced ? 0.01 : seconds)

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)')
    const sync = () => setIsMobile(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  // Desktop variants keep the approved per-element choreography.
  const y = (desktop: number) => (reduced ? 0 : desktop)
  const x = (desktop: number) => (reduced || isMobile ? 0 : desktop)

  // Mobile: every meaningful content group is its own one-shot reveal. Independent
  // observers mean a tall card reveals group by group as the visitor scrolls,
  // instead of finishing the whole animation while it is still below the fold.
  const mobileGroup = (order = 0, fadeOnly = false): Variants => ({
    hidden: fadeOnly ? { opacity: 0 } : { opacity: 0, y: MOBILE_RISE },
    visible: {
      opacity: 1,
      ...(fadeOnly ? {} : { y: 0 }),
      transition: {
        duration: dur(MOBILE_GROUP_DURATION),
        ease: EASE,
        delay: reduced ? 0 : Math.min(order, MOBILE_MAX_ORDER) * MOBILE_STAGGER,
      },
    },
  })

  // On mobile a group animates itself (inherit={false}) so it cannot be fired
  // early by the card-level observer. On desktop it inherits the card as before.
  const reveal = (desktopVariants: Variants, order = 0, fadeOnly = false): MotionProps =>
    isMobile
      ? {
          variants: mobileGroup(order, fadeOnly),
          initial: reduced ? false : 'hidden',
          whileInView: 'visible',
          viewport: MOBILE_GROUP_VIEWPORT,
          inherit: false,
        }
      : { variants: desktopVariants }

  // Mobile variants for children that intentionally ride along with a parent group.
  const mobileChild = (desktopVariants: Variants, order = 0, fadeOnly = false): Variants =>
    isMobile ? mobileGroup(order, fadeOnly) : desktopVariants

  // Footer pieces animate as separate elements on desktop only; on mobile the
  // whole footer is a single group so nothing animates below the fold.
  const desktopOnly = (variants: Variants): Variants | undefined => (isMobile ? undefined : variants)

  const sectionVariants: Variants = isMobile
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: dur(0.34), ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: y(16) },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: dur(0.5),
            ease: EASE,
            staggerChildren: reduced ? 0 : 0.06,
            delayChildren: reduced ? 0 : 0.02,
          },
        },
      }

  const finalCardVariants: Variants = isMobile
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: dur(0.34), ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: y(18) },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: dur(0.52),
            ease: EASE,
            staggerChildren: reduced ? 0 : 0.07,
            delayChildren: reduced ? 0 : 0.02,
          },
        },
      }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: y(12) },
    visible: { opacity: 1, y: 0, transition: { duration: dur(0.44), ease: EASE } },
  }

  const revealDownVariants: Variants = {
    hidden: { opacity: 0, y: y(-10) },
    visible: { opacity: 1, y: 0, transition: { duration: dur(0.44), ease: EASE } },
  }

  const softVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: dur(0.45), ease: EASE } },
  }

  const scaleVariants: Variants = {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.96, y: y(6) },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: dur(0.5), ease: EASE } },
  }

  const lineVariants: Variants = {
    hidden: { opacity: 0, scaleX: reduced ? 1 : 0.35 },
    visible: { opacity: 1, scaleX: 1, transition: { duration: dur(0.45), ease: EASE } },
  }

  const riseLeftVariants: Variants = {
    hidden: { opacity: 0, x: x(-16), y: y(10) },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: dur(0.46), ease: EASE } },
  }

  const riseRightVariants: Variants = {
    hidden: { opacity: 0, x: x(16), y: y(10) },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: dur(0.46), ease: EASE } },
  }

  const groupVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: dur(0.38), ease: EASE, staggerChildren: reduced ? 0 : 0.06 },
    },
  }

  const ornamentVariants: Variants = {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.985 },
    visible: { opacity: 1, scale: 1, transition: { duration: dur(0.52), ease: EASE } },
  }

  const footerVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: dur(0.55),
        ease: EASE,
        staggerChildren: reduced ? 0 : 0.06,
        delayChildren: reduced ? 0 : 0.03,
      },
    },
  }

  // Shared card-level reveal props.
  const cardMotion: MotionProps = {
    variants: sectionVariants,
    initial: reduced ? false : 'hidden',
    whileInView: 'visible',
    viewport: isMobile ? MOBILE_CARD_VIEWPORT : DESKTOP_VIEWPORT,
  }

  if (initialView === 'welcome') {
    return <WelcomePage onContinue={onEnterInvitation} />
  }

  return (
    <main className="invitation-page">
      <div className="page-ambient" aria-hidden="true">
        <span className="ambient ambient-a" />
        <span className="ambient ambient-b" />
      </div>

      {/* COVER / INTRO */}
      <section id="cover" className="invitation-section cover-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <motion.p
            className="bismillah"
            dir="rtl"
            lang="ar"
            {...reveal(softVariants, 0)}
          >
            {invitationData.bismillah}
          </motion.p>
          <motion.p className="bismillah-english" {...reveal(itemVariants, 0)}>
            {invitationData.bismillahEnglish}
          </motion.p>

          <motion.div className="cover-monogram-wrap" {...reveal(scaleVariants, 1)}>
            <RFMonogram className="cover-monogram" idPrefix="cover" />
          </motion.div>

          <motion.p className="occasion-kicker" {...reveal(itemVariants, 2)}>
            <span className="k-line" />
            <span className="k-text">Wedding Reception</span>
            <span className="k-line" />
          </motion.p>
          <motion.p className="occasion-bengali" {...reveal(itemVariants, 2)}>
            ({invitationData.occasionBengali})
          </motion.p>

          <motion.div className="greeting-block" {...reveal(itemVariants, 3)}>
            <p className="greeting-en">{invitationData.greetingEnglish}</p>
            <p className="greeting-bn">{invitationData.greetingBengali}</p>
          </motion.div>

          <motion.p className="welcome-message" {...reveal(itemVariants, 4)}>
            {invitationData.welcomeMessage}
          </motion.p>
        </motion.div>
      </section>

      {/* COUPLE */}
      <section id="couple" className="invitation-section couple-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="The Couple" group={reveal(revealDownVariants, 0)} />

          <div className="couple-layout">
            <motion.div className="person-block" {...reveal(riseLeftVariants, 1)}>
              <p className="person-role">Groom</p>
              <h2 className="person-name">{invitationData.groom}</h2>
              <p className="person-name-bn">{invitationData.groomBengali}</p>
            </motion.div>

            <motion.div className="couple-monogram" {...reveal(scaleVariants, 2)}>
              <RFMonogram className="couple-rf" idPrefix="couple" />
            </motion.div>

            <motion.div className="person-block" {...reveal(riseRightVariants, 3)}>
              <p className="person-role">Bride</p>
              <h2 className="person-name">{invitationData.bride}</h2>
              <p className="person-name-bn">{invitationData.brideBengali}</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* EVENT / DATE */}
      <section id="event" className="invitation-section event-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="The Wedding Reception Celebration" group={reveal(revealDownVariants, 0)} />
          <motion.p className="event-date" {...reveal(scaleVariants, 1)}>{invitationData.date}</motion.p>
          <motion.p className="event-weekday" {...reveal(revealDownVariants, 1)}>{invitationData.weekday}</motion.p>
          <motion.div
            className="event-date-divider"
            aria-hidden="true"
            style={{ transformOrigin: 'center' }}
            {...reveal(lineVariants, 2, true)}
          >
            <span />
          </motion.div>
          <motion.p className="event-bengali-date" {...reveal(itemVariants, 3)}>{invitationData.bengaliDate}</motion.p>
          <motion.p className="event-hijri" {...reveal(itemVariants, 3)}>{invitationData.hijriDate}</motion.p>
          <motion.p className="event-tagline" {...reveal(itemVariants, 3)}>{invitationData.eventTagline}</motion.p>
        </motion.div>
      </section>

      {/* PROGRAMME */}
      <section id="schedule" className="invitation-section schedule-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="Programme" group={reveal(revealDownVariants, 0)} />
          <motion.div className="timeline" {...reveal(groupVariants, 1, true)}>
            <div className="timeline-row">
              <motion.span className="timeline-time" variants={mobileChild(riseLeftVariants, 0)}>{invitationData.feastTime}</motion.span>
              <motion.span className="timeline-dot" aria-hidden="true" variants={mobileChild(scaleVariants, 0)} />
              <motion.div className="timeline-copy" variants={mobileChild(riseRightVariants, 0)}>
                <p className="timeline-label">{invitationData.feastLabel}</p>
                <p className="timeline-bn">({invitationData.bengaliFeastTime})</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* COUNTDOWN */}
      <section id="countdown" className="invitation-section countdown-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="Countdown" group={reveal(revealDownVariants, 0)} />
          <motion.div {...reveal(softVariants, 1)}>
            <Countdown />
          </motion.div>
        </motion.div>
      </section>

      {/* VENUE */}
      <section id="venue" className="invitation-section venue-section" data-section>
        <motion.div className="card-frame card-frame-wide" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="Venue & Location" group={reveal(revealDownVariants, 0)} />
          <div className="venue-layout">
            <motion.div className="venue-image-wrap" {...reveal(riseLeftVariants, 1)}>
              <img
                src={invitationData.venue.image}
                alt="Royal venue entrance gate photographed for the Wedding Reception invitation"
                loading="lazy"
                className="venue-image"
              />
            </motion.div>
            <motion.div className="venue-copy" {...reveal(riseRightVariants, 2)}>
              <div className="venue-icon" aria-hidden="true">
                <MapPin size={28} />
              </div>
              <h3 className="venue-name">{invitationData.venue.name}</h3>
              <p className="venue-address">{invitationData.venue.address}</p>
              <p className="venue-bengali">({invitationData.venue.bengaliName})</p>
              <a className="venue-map-link" href={invitationData.venue.mapUrl} target="_blank" rel="noreferrer noopener">
                Open in Google Maps
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contacts" className="invitation-section contacts-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="Contact" group={reveal(revealDownVariants, 0)} />
          <div className="contact-list">
            {invitationData.contacts.map((person, index) => (
              <motion.a
                key={person.phone}
                href={`tel:${person.phone}`}
                className="contact-card"
                {...reveal(index % 2 === 0 ? riseLeftVariants : riseRightVariants, 1 + Math.min(index, 2))}
              >
                <span className="contact-icon" aria-hidden="true"><Phone size={20} /></span>
                <span className="contact-body">
                  <span className="contact-name">{person.name}</span>
                  <span className="contact-bn">({person.bengaliName})</span>
                  <span className="contact-phone">{person.phone}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* DUA / CLOSING */}
      <section id="closing" className="invitation-section closing-section" data-section>
        <motion.div className="card-frame" {...cardMotion}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <SectionHeading title="Dua" group={reveal(revealDownVariants, 0)} />
          <motion.p className="dua-arabic" dir="rtl" lang="ar" {...reveal(softVariants, 1)}>{invitationData.dua.arabic}</motion.p>
          <motion.p className="dua-english" {...reveal(itemVariants, 2)}>{invitationData.dua.english}</motion.p>
          <motion.p className="dua-bengali" {...reveal(itemVariants, 2)}>{invitationData.dua.bengali}</motion.p>
          <motion.p className="dua-reference" {...reveal(itemVariants, 3)}>{invitationData.dua.reference}</motion.p>

          <motion.div
            className="closing-divider"
            aria-hidden="true"
            style={{ transformOrigin: 'center' }}
            {...reveal(lineVariants, 3, true)}
          >
            <span className="cd-line" />
            <span className="cd-gem" />
            <span className="cd-line" />
          </motion.div>

          <motion.p className="closing-message" {...reveal(itemVariants, 4)}>{invitationData.finalMessage}</motion.p>
          <motion.p className="closing-message-bn" {...reveal(softVariants, 4)}>{invitationData.finalMessageBengali}</motion.p>
        </motion.div>
      </section>

      {/* FAMILY WELCOME / FINAL PAGE */}
      <section
        id="family-welcome"
        className="invitation-section family-welcome-section"
        data-section
        aria-label="Family welcome"
      >
        <motion.div className="card-frame family-welcome-card" {...cardMotion} variants={finalCardVariants}>
          <FrameOrnaments variants={mobileChild(ornamentVariants, 0, true)} />
          <motion.div
            className="closing-divider"
            aria-hidden="true"
            style={{ transformOrigin: 'center' }}
            {...reveal(lineVariants, 0, true)}
          >
            <span className="cd-line" />
            <span className="cd-gem" />
            <span className="cd-line" />
          </motion.div>
          <motion.p className="family-welcome-en" {...reveal(scaleVariants, 1)}>{invitationData.familyWelcome}</motion.p>
          <motion.p className="family-welcome-bn" {...reveal(itemVariants, 2)}>{invitationData.familyWelcomeBengali}</motion.p>
        </motion.div>

        <motion.footer
          className="site-footer"
          variants={isMobile ? mobileGroup(0) : footerVariants}
          initial={reduced ? false : 'hidden'}
          whileInView="visible"
          viewport={isMobile ? MOBILE_GROUP_VIEWPORT : DESKTOP_VIEWPORT}
        >
          <motion.div variants={desktopOnly(scaleVariants)}>
            <RFMonogram className="footer-monogram" idPrefix="footer" />
          </motion.div>
          <motion.p className="footer-names" variants={desktopOnly(itemVariants)}>Rafiqul &amp; Farhana</motion.p>
          <motion.p className="footer-date" variants={desktopOnly(itemVariants)}>16 January 2027</motion.p>
          <p className="creator-credit">Created with love by Sayda Sheikh</p>
        </motion.footer>
      </section>
    </main>
  )
}

function SectionHeading({ title, group }: { title: string; group: MotionProps }) {
  return (
    <motion.div className="section-heading" {...group}>
      <span className="sh-ornament" aria-hidden="true">❖</span>
      <h2 className="sh-title">{title}</h2>
      <span className="sh-line" aria-hidden="true" />
    </motion.div>
  )
}

function FrameOrnaments({ variants }: { variants: Variants | undefined }) {
  return (
    <motion.div className="frame-ornaments" aria-hidden="true" variants={variants}>
      <Corner className="corner tl" />
      <Corner className="corner tr" />
      <Corner className="corner bl" />
      <Corner className="corner br" />
      <span className="frame-line frame-line-top" />
      <span className="frame-line frame-line-bottom" />
    </motion.div>
  )
}

function Corner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="#b9afbf" strokeWidth="1" strokeLinecap="round">
        <path d="M2 98 L2 28 Q2 2 28 2 L98 2" />
        <path d="M10 90 L10 32 Q10 10 32 10 L90 10" opacity=".5" />
        <path d="M28 2 Q48 24 34 40 Q20 56 42 70" opacity=".65" />
        <path d="M2 28 Q24 48 40 34 Q56 20 70 42" opacity=".65" />
      </g>
      <g fill="#c5a15b">
        <circle cx="28" cy="28" r="2.8" />
        <circle cx="52" cy="52" r="1.8" opacity=".8" />
        <path d="M14 14 l3 4.5-3 4.5-3-4.5z" fill="#e4c989" opacity=".9" />
      </g>
    </svg>
  )
}
