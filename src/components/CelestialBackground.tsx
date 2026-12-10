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
  count: 72,
  seed: 7123,
  min: 0.7,
  max: 1.35,
  colors: [
    'rgba(236, 230, 244, 0.82)',
    'rgba(214, 205, 228, 0.68)',
    'rgba(248, 244, 252, 0.92)',
  ],
})

const CHAMPAGNE_STARS = buildStarField({
  count: 40,
  seed: 19471,
  min: 0.9,
  max: 1.8,
  colors: [
    'rgba(228, 201, 137, 0.82)',
    'rgba(243, 231, 194, 0.9)',
    'rgba(214, 182, 112, 0.72)',
  ],
})

const NEAR_STARS = buildStarField({
  count: 20,
  seed: 33857,
  min: 1.8,
  max: 3.2,
  colors: [
    'rgba(246, 240, 252, 0.95)',
    'rgba(243, 226, 170, 0.9)',
    'rgba(255, 248, 226, 0.98)',
  ],
  halo: true,
})

const DUST_A = buildStarField({
  count: 28,
  seed: 51229,
  min: 1.6,
  max: 3.4,
  colors: [
    'rgba(228, 201, 137, 0.3)',
    'rgba(236, 228, 246, 0.26)',
    'rgba(197, 161, 91, 0.24)',
  ],
  halo: true,
})

const DUST_B = buildStarField({
  count: 24,
  seed: 87311,
  min: 1.3,
  max: 2.8,
  colors: [
    'rgba(236, 228, 246, 0.24)',
    'rgba(243, 231, 194, 0.24)',
    'rgba(210, 195, 230, 0.2)',
  ],
  halo: true,
})

const SHOOTING_STARS = [
  { top: '14%', left: '8%', delay: '0s', duration: '11s', angle: '18deg', travel: 260 },
  { top: '28%', left: '62%', delay: '6.5s', duration: '13s', angle: '24deg', travel: 220 },
  { top: '58%', left: '18%', delay: '14s', duration: '12s', angle: '16deg', travel: 240 },
]

const FIREWORKS = [
  { top: '16%', left: '14%', delay: '1.2s', duration: '10.5s', scale: 1.05, tone: 'gold' as const },
  { top: '22%', left: '78%', delay: '7.2s', duration: '11.5s', scale: 0.95, tone: 'silver' as const },
  { top: '60%', left: '74%', delay: '14s', duration: '10.8s', scale: 0.9, tone: 'gold' as const },
]

const FIREWORK_RAYS = Array.from({ length: 16 }, (_, i) => ({
  angle: i * 22.5,
  len: 22 + (i % 3) * 8,
  delay: (i % 4) * 0.02,
}))
const FIREWORK_SPARKS = Array.from({ length: 8 }, (_, i) => ({
  angle: i * 45 + 12,
  dist: 26 + (i % 2) * 10,
}))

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

      <div className="celestial-fireworks">
        {FIREWORKS.map((fw, index) => (
          <span
            key={index}
            className={`firework firework-${fw.tone}`}
            style={{
              top: fw.top,
              left: fw.left,
              animationDelay: fw.delay,
              animationDuration: fw.duration,
              ['--fw-scale' as string]: String(fw.scale),
            }}
          >
            <span className="firework-launch" />
            <span className="firework-burst">
              <span className="firework-core" />
              {FIREWORK_RAYS.map((ray) => (
                <span
                  key={ray.angle}
                  className="firework-ray"
                  style={{
                    ['--ray-angle' as string]: `${ray.angle}deg`,
                    ['--ray-len' as string]: `${ray.len}px`,
                    ['--ray-delay' as string]: `${ray.delay}s`,
                  }}
                />
              ))}
              {FIREWORK_SPARKS.map((spark) => (
                <span
                  key={spark.angle}
                  className="firework-spark"
                  style={{
                    ['--spark-angle' as string]: `${spark.angle}deg`,
                    ['--spark-dist' as string]: `${spark.dist}px`,
                  }}
                />
              ))}
              <span className="firework-ring" />
              <span className="firework-ring firework-ring-outer" />
            </span>
          </span>
        ))}
      </div>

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
