type RFMonogramProps = {
  className?: string
  idPrefix?: string
  /** Letters only, for stamping directly into the wax seal. */
  minimal?: boolean
}

export function RFMonogram({ className = '', idPrefix = 'rf', minimal = false }: RFMonogramProps) {
  const gold = `${idPrefix}-gold`
  const shine = `${idPrefix}-shine`
  const shadow = `${idPrefix}-shadow`
  return (
    <svg className={className} viewBox="0 0 220 220" role="img" aria-label="RF monogram">
      <defs>
        <linearGradient id={gold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a5a2a" />
          <stop offset="18%" stopColor="#f3e2a8" />
          <stop offset="38%" stopColor="#e4c989" />
          <stop offset="55%" stopColor="#c5a15b" />
          <stop offset="78%" stopColor="#f0dca0" />
          <stop offset="100%" stopColor="#8a6834" />
        </linearGradient>
        <linearGradient id={shine} x1="0%" y1="0%" x2="30%" y2="100%">
          <stop offset="0%" stopColor="#fff8dc" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#e4c989" stopOpacity="0.0" />
        </linearGradient>
        <filter id={shadow} x="-20%" y="-20%" width="145%" height="160%">
          <feDropShadow dx="1.5" dy="3.5" stdDeviation="2.2" floodColor="#120812" floodOpacity="0.75" />
          <feDropShadow dx="-0.5" dy="-0.5" stdDeviation="0.6" floodColor="#fff2c2" floodOpacity="0.25" />
        </filter>
      </defs>

      {!minimal && (
        <>
          {/* Decorative rings */}
          <circle cx="110" cy="110" r="92" fill="none" stroke={`url(#${gold})`} strokeWidth="1.4" opacity="0.75" />
          <circle cx="110" cy="110" r="84" fill="none" stroke={`url(#${gold})`} strokeWidth="0.7" opacity="0.45" strokeDasharray="2.5 5" />
          <circle cx="110" cy="110" r="78" fill="none" stroke={`url(#${gold})`} strokeWidth="0.6" opacity="0.28" />

          {/* Corner flourishes */}
          <g fill="none" stroke={`url(#${gold})`} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
            <path d="M110 18 C126 18 142 28 150 44" />
            <path d="M110 18 C94 18 78 28 70 44" />
            <path d="M110 202 C126 202 142 192 150 176" />
            <path d="M110 202 C94 202 78 192 70 176" />
          </g>
          <g fill={`url(#${gold})`} opacity="0.75">
            <circle cx="110" cy="22" r="2.8" />
            <circle cx="110" cy="198" r="2.8" />
            <circle cx="22" cy="110" r="2.2" />
            <circle cx="198" cy="110" r="2.2" />
          </g>
        </>
      )}

      {/* The intertwined RF monogram */}
      <g filter={`url(#${shadow})`}>
        {/* R - placed higher/left */}
        <text
          x="52"
          y="138"
          fontFamily="'Cormorant Garamond', 'Times New Roman', Georgia, serif"
          fontSize="118"
          fontWeight="600"
          fill={`url(#${gold})`}
          letterSpacing="-2"
        >
          R
        </text>
        {/* F - placed lower/right, overlapping */}
        <text
          x="104"
          y="150"
          fontFamily="'Cormorant Garamond', 'Times New Roman', Georgia, serif"
          fontSize="104"
          fontWeight="600"
          fill={`url(#${gold})`}
          letterSpacing="-2"
        >
          F
        </text>
        {/* subtle shine overlay on R */}
        <text
          x="52"
          y="138"
          fontFamily="'Cormorant Garamond', 'Times New Roman', Georgia, serif"
          fontSize="118"
          fontWeight="600"
          fill={`url(#${shine})`}
          letterSpacing="-2"
          style={{ mixBlendMode: 'screen' as const }}
        >
          R
        </text>
      </g>

      {!minimal && (
        <>
          {/* Small ornamental diamond accents */}
          <path d="M110 58 l4 6 -4 6 -4-6z" fill={`url(#${gold})`} opacity="0.7" />
          <path d="M110 150 l3.5 5.5 -3.5 5.5 -3.5-5.5z" fill={`url(#${gold})`} opacity="0.55" />
        </>
      )}
    </svg>
  )
}
