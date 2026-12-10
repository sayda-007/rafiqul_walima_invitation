import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { MapPin, Phone, ChevronDown } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Countdown } from './Countdown'
import { RFMonogram } from './RFMonogram'
import { WelcomePage } from './WelcomePage'

type Props = {
  initialView: 'welcome' | 'invitation'
  onEnterInvitation: () => void
}

// The page may not be able to scroll far enough for the last section to cross
// the reading line, so treat the bottom of the document as the final section.
const isAtDocumentEnd = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

// Index of the section currently being read: the last one whose top has passed
// the reading line. Reading from the live scroll position keeps manual scrolling
// and smooth programmatic scrolling in sync.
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

export function InvitationCard({ initialView, onEnterInvitation }: Props) {
  const reduced = useReducedMotion()
  const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]
  const dur = (seconds: number) => (reduced ? 0.01 : seconds)

  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches;
  const d = (desktop: number, mobile: number) => dur(isMobile ? mobile : desktop);
  const y = (desktop: number, mobile = Math.max(6, Math.round(desktop * 0.55))) => (reduced ? 0 : (isMobile ? mobile : desktop));
  const x = (desktop: number, mobile = Math.max(6, Math.round(desktop * 0.55))) => (reduced ? 0 : (isMobile ? mobile : desktop));

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: y(16, 10), scale: reduced ? 1 : 0.997 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: d(0.46, 0.34),
        ease,
        staggerChildren: reduced ? 0 : (isMobile ? 0.045 : 0.06),
        delayChildren: reduced ? 0 : 0.02,
      },
    },
  }

  const finalCardVariants: Variants = {
    hidden: { opacity: 0, y: y(18, 10), scale: reduced ? 1 : 0.992 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: d(0.5, 0.36),
        ease,
        staggerChildren: reduced ? 0 : (isMobile ? 0.05 : 0.07),
        delayChildren: reduced ? 0 : 0.02,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: y(12, 8) },
    visible: { opacity: 1, y: 0, transition: { duration: d(0.4, 0.3), ease } },
  }

  const revealDownVariants: Variants = {
    hidden: { opacity: 0, y: y(-12, -8) },
    visible: { opacity: 1, y: 0, transition: { duration: d(0.4, 0.3), ease } },
  }

  const softVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: d(0.42, 0.3), ease } },
  }

  const scaleVariants: Variants = {
    hidden: { opacity: 0, scale: reduced ? 1 : (isMobile ? 0.985 : 0.95) },
    visible: { opacity: 1, scale: 1, transition: { duration: d(0.48, 0.34), ease } },
  }

  const lineVariants: Variants = {
    hidden: { opacity: 0, scaleX: reduced ? 1 : 0.2 },
    visible: { opacity: 1, scaleX: 1, transition: { duration: d(0.42, 0.3), ease } },
  }

  const riseLeftVariants: Variants = {
    hidden: { opacity: 0, x: x(-18, -10), y: y(4, 3) },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: d(0.44, 0.32), ease } },
  }

  const riseRightVariants: Variants = {
    hidden: { opacity: 0, x: x(18, 10), y: y(4, 3) },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: d(0.44, 0.32), ease } },
  }

  const groupVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: d(0.36, 0.28),
        ease,
        staggerChildren: reduced ? 0 : (isMobile ? 0.045 : 0.06),
      },
    },
  }

  const ornamentVariants: Variants = {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.985, rotate: reduced ? 0 : (isMobile ? -0.6 : -1.2) },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: d(0.52, 0.34), ease, delay: reduced ? 0 : 0.03 },
    },
  }

  const footerVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: dur(0.55),
        ease,
        staggerChildren: reduced ? 0 : 0.06,
        delayChildren: reduced ? 0 : 0.03,
      },
    },
  }

  const [onLastSection, setOnLastSection] = useState(false)
  const returningToTopRef = useRef(false)
  const rafRef = useRef<number | null>(null)

  const nextSection = () => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    if (!sections.length) return

    const currentIndex = getActiveSectionIndex(sections)

    if (currentIndex >= sections.length - 1) {
      if (window.scrollY <= 4) {
        setOnLastSection(false)
        return
      }
      // Hold the upward arrow while the smooth return-to-top scroll runs.
      returningToTopRef.current = !reduced
      if (reduced) setOnLastSection(false)
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      return
    }

    sections[currentIndex + 1]?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  // Track the active section from the actual scroll position so the arrow
  // direction stays correct for manual scrolling as well as arrow clicks.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    if (!sections.length) return

    const syncSection = () => {
      setOnLastSection(getActiveSectionIndex(sections) === sections.length - 1)
    }

    const update = () => {
      if (returningToTopRef.current) {
        if (window.scrollY <= 4) {
          returningToTopRef.current = false
          setOnLastSection(false)
        }
        return
      }
      syncSection()
    }

    const scheduleUpdate = () => {
      if (rafRef.current !== null) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        update()
      })
    }

    // Any manual scroll gesture takes over from the return-to-top animation.
    const cancelLock = () => {
      if (!returningToTopRef.current) return
      returningToTopRef.current = false
      scheduleUpdate()
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('wheel', cancelLock, { passive: true })
    window.addEventListener('touchstart', cancelLock, { passive: true })
    window.addEventListener('keydown', cancelLock)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('wheel', cancelLock)
      window.removeEventListener('touchstart', cancelLock)
      window.removeEventListener('keydown', cancelLock)
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  if (initialView === 'welcome') {
    return <WelcomePage onContinue={onEnterInvitation} />
  }

  return (
    <main className="invitation-page">
      <div className="page-ambient" aria-hidden="true">
        <span className="ambient ambient-a" />
        <span className="ambient ambient-b" />
      </div>

      <button
        type="button"
        className={`next-nav ${onLastSection ? 'is-up' : ''}`}
        onClick={nextSection}
        aria-label={onLastSection ? 'Back to top' : 'Go to next section'}
      >
        <ChevronDown size={22} className="next-nav-icon" aria-hidden="true" />
      </button>

      {/* COVER / INTRO */}
      <section id="cover" className="invitation-section cover-section" data-section>
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <motion.p
            className="bismillah"
            dir="rtl"
            lang="ar"
            variants={softVariants}
          >
            {invitationData.bismillah}
          </motion.p>
          <motion.p className="bismillah-english" variants={itemVariants}>
            {invitationData.bismillahEnglish}
          </motion.p>

          <motion.div className="cover-monogram-wrap" variants={scaleVariants}>
            <RFMonogram className="cover-monogram" idPrefix="cover" />
          </motion.div>

          <motion.p className="occasion-kicker" variants={itemVariants}>
            <span className="k-line" />
            <span className="k-text">Wedding Reception</span>
            <span className="k-line" />
          </motion.p>
          <motion.p className="occasion-bengali" variants={itemVariants}>
            ({invitationData.occasionBengali})
          </motion.p>

          <motion.div className="greeting-block" variants={itemVariants}>
            <p className="greeting-en">{invitationData.greetingEnglish}</p>
            <p className="greeting-bn">{invitationData.greetingBengali}</p>
          </motion.div>

          <motion.p className="welcome-message" variants={itemVariants}>
            {invitationData.welcomeMessage}
          </motion.p>
        </motion.div>
      </section>

      {/* COUPLE */}
      <section id="couple" className="invitation-section couple-section" data-section>
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="The Couple" variants={revealDownVariants} />

          <div className="couple-layout">
            <motion.div className="person-block" variants={riseLeftVariants}>
              <p className="person-role">Groom</p>
              <h2 className="person-name">{invitationData.groom}</h2>
              <p className="person-name-bn">{invitationData.groomBengali}</p>
            </motion.div>

            <motion.div className="couple-monogram" variants={scaleVariants}>
              <RFMonogram className="couple-rf" idPrefix="couple" />
            </motion.div>

            <motion.div className="person-block" variants={riseRightVariants}>
              <p className="person-role">Bride</p>
              <h2 className="person-name">{invitationData.bride}</h2>
              <p className="person-name-bn">{invitationData.brideBengali}</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* EVENT / DATE */}
      <section id="event" className="invitation-section event-section" data-section>
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="The Wedding Reception Celebration" variants={revealDownVariants} />
          <motion.p className="event-date" variants={scaleVariants}>{invitationData.date}</motion.p>
          <motion.p className="event-weekday" variants={revealDownVariants}>{invitationData.weekday}</motion.p>
          <motion.div
            className="event-date-divider"
            aria-hidden="true"
            variants={lineVariants}
            style={{ transformOrigin: 'center' }}
          >
            <span />
          </motion.div>
          <motion.p className="event-bengali-date" variants={itemVariants}>{invitationData.bengaliDate}</motion.p>
          <motion.p className="event-hijri" variants={itemVariants}>{invitationData.hijriDate}</motion.p>
          <motion.p className="event-tagline" variants={itemVariants}>{invitationData.eventTagline}</motion.p>
        </motion.div>
      </section>

      {/* PROGRAMME */}
      <section id="schedule" className="invitation-section schedule-section" data-section>
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="Programme" variants={revealDownVariants} />
          <motion.div className="timeline" variants={groupVariants}>
            <div className="timeline-row">
              <motion.span className="timeline-time" variants={riseLeftVariants}>{invitationData.feastTime}</motion.span>
              <motion.span className="timeline-dot" aria-hidden="true" variants={scaleVariants} />
              <motion.div className="timeline-copy" variants={riseRightVariants}>
                <p className="timeline-label">{invitationData.feastLabel}</p>
                <p className="timeline-bn">({invitationData.bengaliFeastTime})</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* COUNTDOWN */}
      <section id="countdown" className="invitation-section countdown-section" data-section>
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="Countdown" variants={revealDownVariants} />
          <motion.div variants={softVariants}>
            <Countdown />
          </motion.div>
        </motion.div>
      </section>

      {/* VENUE */}
      <section id="venue" className="invitation-section venue-section" data-section>
        <motion.div
          className="card-frame card-frame-wide"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="Venue & Location" variants={revealDownVariants} />
          <div className="venue-layout">
            <motion.div className="venue-image-wrap" variants={riseLeftVariants}>
              <img
                src={invitationData.venue.image}
                alt="Royal venue entrance gate photographed for the Wedding Reception invitation"
                loading="lazy"
                className="venue-image"
              />
            </motion.div>
            <motion.div className="venue-copy" variants={riseRightVariants}>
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
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="Contact" variants={revealDownVariants} />
          <div className="contact-list">
            {invitationData.contacts.map((person, index) => (
              <motion.a
                key={person.phone}
                href={`tel:${person.phone}`}
                className="contact-card"
                variants={index % 2 === 0 ? riseLeftVariants : riseRightVariants}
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
        <motion.div
          className="card-frame"
          variants={sectionVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <SectionHeading title="Dua" variants={revealDownVariants} />
          <motion.p className="dua-arabic" dir="rtl" lang="ar" variants={softVariants}>{invitationData.dua.arabic}</motion.p>
          <motion.p className="dua-english" variants={itemVariants}>{invitationData.dua.english}</motion.p>
          <motion.p className="dua-bengali" variants={itemVariants}>{invitationData.dua.bengali}</motion.p>
          <motion.p className="dua-reference" variants={itemVariants}>{invitationData.dua.reference}</motion.p>

          <motion.div
            className="closing-divider"
            aria-hidden="true"
            variants={lineVariants}
            style={{ transformOrigin: 'center' }}
          >
            <span className="cd-line" />
            <span className="cd-gem" />
            <span className="cd-line" />
          </motion.div>

          <motion.p className="closing-message" variants={itemVariants}>{invitationData.finalMessage}</motion.p>
          <motion.p className="closing-message-bn" variants={softVariants}>{invitationData.finalMessageBengali}</motion.p>
        </motion.div>
      </section>

      {/* FAMILY WELCOME / FINAL PAGE */}
      <section
        id="family-welcome"
        className="invitation-section family-welcome-section"
        data-section
        aria-label="Family welcome"
      >
        <motion.div
          className="card-frame family-welcome-card"
          variants={finalCardVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <FrameOrnaments variants={ornamentVariants} />
          <motion.div
            className="closing-divider"
            aria-hidden="true"
            variants={lineVariants}
            style={{ transformOrigin: 'center' }}
          >
            <span className="cd-line" />
            <span className="cd-gem" />
            <span className="cd-line" />
          </motion.div>
          <motion.p className="family-welcome-en" variants={scaleVariants}>{invitationData.familyWelcome}</motion.p>
          <motion.p className="family-welcome-bn" variants={itemVariants}>{invitationData.familyWelcomeBengali}</motion.p>
        </motion.div>

        <motion.footer
          className="site-footer"
          variants={footerVariants}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
        >
          <motion.div variants={scaleVariants}>
            <RFMonogram className="footer-monogram" idPrefix="footer" />
          </motion.div>
          <motion.p className="footer-names" variants={itemVariants}>Rafiqul &amp; Farhana</motion.p>
          <motion.p className="footer-date" variants={itemVariants}>16 January 2027</motion.p>
        </motion.footer>
      </section>
    </main>
  )
}

function SectionHeading({ title, variants }: { title: string; variants: Variants }) {
  return (
    <motion.div className="section-heading" variants={variants}>
      <span className="sh-ornament" aria-hidden="true">❖</span>
      <h2 className="sh-title">{title}</h2>
      <span className="sh-line" aria-hidden="true" />
    </motion.div>
  )
}

function FrameOrnaments({ variants }: { variants: Variants }) {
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
