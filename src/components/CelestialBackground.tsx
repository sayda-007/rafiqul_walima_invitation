type Field = {
  count: number
  seed: number
  min: number
  max: number
  colors: string[]
  halo?: boolean
}

/**
 * Builds a single background-image string made of tiny radial-gradient stars.
 * Positions are percentage-based so the sky fits any viewport, and the seeded
 * pseudo-random sequence keeps the layout stable between renders.
 */
function buildStarField({ count, seed, min, max, colors, halo }: Field): string {
  let state = seed >>> 0
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }

  const layers: string[] = []
  for (let i = 0; i < count; i += 1) {
    const x = (random() * 100).toFixed(2)
    const y = (random() * 100).toFixed(2)
    const radius = (min + random() * (max - min)).toFixed(2)
    const color = colors[Math.floor(random() * colors.length)]
    layers.push(
      halo
        ? `radial-gradient(${radius}px ${radius}px at ${x}% ${y}%, ${color} 0%, ${color} 18%, transparent 70%)`
        : `radial-gradient(${radius}px ${radius}px at ${x}% ${y}%, ${color} 42%, transparent 52%)`,
    )
  }
  return layers.join(', ')
}

const SILVER_STARS = buildStarField({
  count: 64,
  seed: 7123,
  min: 0.7,
  max: 1.25,
  colors: [
    'rgba(226, 219, 236, 0.55)',
    'rgba(206, 197, 220, 0.42)',
    'rgba(240, 236, 248, 0.66)',
  ],
})

const CHAMPAGNE_STARS = buildStarField({
  count: 30,
  seed: 19471,
  min: 0.9,
  max: 1.6,
  colors: [
    'rgba(228, 201, 137, 0.55)',
    'rgba(243, 231, 194, 0.62)',
    'rgba(197, 161, 91, 0.45)',
  ],
})

const NEAR_STARS = buildStarField({
  count: 14,
  seed: 33857,
  min: 1.6,
  max: 2.6,
  colors: [
    'rgba(240, 232, 248, 0.7)',
    'rgba(228, 201, 137, 0.65)',
    'rgba(255, 248, 226, 0.78)',
  ],
  halo: true,
})

const DUST_A = buildStarField({
  count: 22,
  seed: 51229,
  min: 1.4,
  max: 3,
  colors: [
    'rgba(228, 201, 137, 0.22)',
    'rgba(226, 219, 236, 0.2)',
    'rgba(197, 161, 91, 0.18)',
  ],
  halo: true,
})

const DUST_B = buildStarField({
  count: 18,
  seed: 87311,
  min: 1.2,
  max: 2.4,
  colors: [
    'rgba(226, 219, 236, 0.16)',
    'rgba(243, 231, 194, 0.16)',
  ],
  halo: true,
})

const SHOOTING_STARS = [
  { top: '14%', left: '8%', delay: '0s', duration: '11s', angle: '18deg', travel: 260 },
  { top: '28%', left: '62%', delay: '6.5s', duration: '13s', angle: '24deg', travel: 220 },
  { top: '58%', left: '18%', delay: '14s', duration: '12s', angle: '16deg', travel: 240 },
]

/**
 * Fixed, GPU-friendly night sky shared by every stage. Decorative only, so it
 * sits behind the content, ignores pointer events and never hides the text.
 */
export function CelestialBackground() {
  return (
    <div className="celestial" aria-hidden="true">
      <div className="celestial-base" />
      <div className="celestial-bokeh celestial-bokeh-a" />
      <div className="celestial-bokeh celestial-bokeh-b" />
      <div className="celestial-bokeh celestial-bokeh-c" />
      <div className="starfield starfield-far" style={{ backgroundImage: SILVER_STARS }} />
      <div className="starfield starfield-mid" style={{ backgroundImage: CHAMPAGNE_STARS }} />
      <div className="starfield starfield-near" style={{ backgroundImage: NEAR_STARS }} />
      <div className="starfield starfield-dust starfield-dust-a" style={{ backgroundImage: DUST_A }} />
      <div className="starfield starfield-dust starfield-dust-b" style={{ backgroundImage: DUST_B }} />
      <div className="celestial-shooting">
        {SHOOTING_STARS.map((star, index) => (
          <span
            key={index}
            className="shooting-star"
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
              animationDuration: star.duration,
              ['--shoot-angle' as string]: star.angle,
              ['--shoot-travel' as string]: `${star.travel}px`,
            }}
          />
        ))}
      </div>
      <div className="celestial-vignette" />
    </div>
  )
}
