import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone, ChevronDown } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Countdown } from './Countdown'
import { RFMonogram } from './RFMonogram'
import { WelcomePage } from './WelcomePage'

type Props = {
  initialView: 'welcome' | 'invitation'
  onEnterInvitation: () => void
}

const reveal = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0 } }
const revealScale = { hidden: { opacity: 0, scale: 0.96 }, visible: { opacity: 1, scale: 1 } }

export function InvitationCard({ initialView, onEnterInvitation }: Props) {
  const reduced = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const
  const transition = { duration: reduced ? 0.01 : 0.8, ease }

  const nextSection = () => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    const y = window.scrollY + window.innerHeight * 0.35
    let currentIndex = 0
    sections.forEach((s, i) => {
      if (s.offsetTop <= y) currentIndex = i
    })
    const target = sections[currentIndex + 1] ?? sections[0]
    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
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

      <button type="button" className="next-nav" onClick={nextSection} aria-label="Next section">
        <ChevronDown size={22} />
        <span className="next-nav-label">Next</span>
      </button>

      {/* COVER / INTRO */}
      <section id="cover" className="invitation-section cover-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <p className="bismillah" dir="rtl" lang="ar">
            {invitationData.bismillah}
          </p>
          <p className="bismillah-english">{invitationData.bismillahEnglish}</p>

          <div className="cover-monogram-wrap">
            <RFMonogram className="cover-monogram" idPrefix="cover" />
          </div>

          <p className="occasion-kicker">
            <span className="k-line" />
            <span className="k-text">Wedding Reception</span>
            <span className="k-line" />
          </p>
          <p className="occasion-bengali">({invitationData.occasionBengali})</p>

          <div className="greeting-block">
            <p className="greeting-en">{invitationData.greetingEnglish}</p>
            <p className="greeting-bn">{invitationData.greetingBengali}</p>
          </div>

          <p className="welcome-message">{invitationData.welcomeMessage}</p>
        </motion.div>
      </section>

      {/* COUPLE */}
      <section id="couple" className="invitation-section couple-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="The Couple" />

          <div className="couple-layout">
            <motion.div className="person-block" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ ...transition, delay: reduced ? 0 : 0.1 }}>
              <p className="person-role">Groom</p>
              <h2 className="person-name">{invitationData.groom}</h2>
              <p className="person-name-bn">{invitationData.groomBengali}</p>
            </motion.div>

            <motion.div className="couple-monogram" variants={revealScale} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ ...transition, delay: reduced ? 0 : 0.2 }}>
              <RFMonogram className="couple-rf" idPrefix="couple" />
            </motion.div>

            <motion.div className="person-block" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ ...transition, delay: reduced ? 0 : 0.3 }}>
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
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="The Wedding Reception Celebration" />
          <p className="event-date">{invitationData.date}</p>
          <p className="event-weekday">{invitationData.weekday}</p>
          <div className="event-date-divider" aria-hidden="true"><span /></div>
          <p className="event-bengali-date">{invitationData.bengaliDate}</p>
          <p className="event-hijri">{invitationData.hijriDate}</p>
          <p className="event-tagline">{invitationData.eventTagline}</p>
        </motion.div>
      </section>

      {/* PROGRAMME */}
      <section id="schedule" className="invitation-section schedule-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="Programme" />
          <div className="timeline">
            <div className="timeline-row">
              <span className="timeline-time">{invitationData.feastTime}</span>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-copy">
                <p className="timeline-label">{invitationData.feastLabel}</p>
                <p className="timeline-bn">({invitationData.bengaliFeastTime})</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* COUNTDOWN */}
      <section id="countdown" className="invitation-section countdown-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="Countdown" />
          <Countdown />
        </motion.div>
      </section>

      {/* VENUE */}
      <section id="venue" className="invitation-section venue-section" data-section>
        <motion.div
          className="card-frame card-frame-wide"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="Venue & Location" />
          <div className="venue-layout">
            <div className="venue-image-wrap">
              <img
                src={invitationData.venue.image}
                alt="Royal venue entrance gate photographed for the Wedding Reception invitation"
                loading="lazy"
                className="venue-image"
              />
            </div>
            <div className="venue-copy">
              <div className="venue-icon" aria-hidden="true">
                <MapPin size={28} />
              </div>
              <h3 className="venue-name">{invitationData.venue.name}</h3>
              <p className="venue-address">{invitationData.venue.address}</p>
              <p className="venue-bengali">({invitationData.venue.bengaliName})</p>
              <a className="venue-map-link" href={invitationData.venue.mapUrl} target="_blank" rel="noreferrer noopener">
                Open in Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contacts" className="invitation-section contacts-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="Contact" />
          <div className="contact-list">
            {invitationData.contacts.map((person) => (
              <a key={person.phone} href={`tel:${person.phone}`} className="contact-card">
                <span className="contact-icon" aria-hidden="true"><Phone size={20} /></span>
                <span className="contact-body">
                  <span className="contact-name">{person.name}</span>
                  <span className="contact-bn">({person.bengaliName})</span>
                  <span className="contact-phone">{person.phone}</span>
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* DUA / CLOSING */}
      <section id="closing" className="invitation-section closing-section" data-section>
        <motion.div
          className="card-frame"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
        >
          <FrameOrnaments />
          <SectionHeading title="Dua" />
          <p className="dua-arabic" dir="rtl" lang="ar">{invitationData.dua.arabic}</p>
          <p className="dua-english">{invitationData.dua.english}</p>
          <p className="dua-bengali">{invitationData.dua.bengali}</p>
          <p className="dua-reference">{invitationData.dua.reference}</p>

          <div className="closing-divider" aria-hidden="true">
            <span className="cd-line" />
            <span className="cd-gem" />
            <span className="cd-line" />
          </div>

          <p className="closing-message">{invitationData.finalMessage}</p>
          <p className="closing-message-bn">{invitationData.finalMessageBengali}</p>

          <div className="original-warm-welcome">
            <p className="original-warm-en">{invitationData.originalWarmWelcome}</p>
            <p className="original-warm-bn">{invitationData.originalWarmWelcomeBengali}</p>
          </div>
        </motion.div>
      </section>

      <footer className="site-footer">
        <RFMonogram className="footer-monogram" idPrefix="footer" />
        <p className="footer-names">Rafiqul &amp; Farhana</p>
        <p className="footer-date">16 January 2027</p>
      </footer>
    </main>
  )
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="section-heading">
      <span className="sh-ornament" aria-hidden="true">❖</span>
      <h2 className="sh-title">{title}</h2>
      <span className="sh-line" aria-hidden="true" />
    </div>
  )
}

function FrameOrnaments() {
  return (
    <div className="frame-ornaments" aria-hidden="true">
      <Corner className="corner tl" />
      <Corner className="corner tr" />
      <Corner className="corner bl" />
      <Corner className="corner br" />
      <span className="frame-line frame-line-top" />
      <span className="frame-line frame-line-bottom" />
    </div>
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
