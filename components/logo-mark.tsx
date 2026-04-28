export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={{ color: 'var(--brand-amber)' }}>
      <path d="M60 10 L62 16 L68 16 L63 20 L65 26 L60 22 L55 26 L57 20 L52 16 L58 16 Z" fill="currentColor"/>
      <rect x="58" y="40" width="4" height="20" fill="currentColor"/>
      <path d="M60 40 C 50 34, 40 32, 32 36 C 42 36, 50 38, 60 42 Z" fill="currentColor"/>
      <path d="M60 40 C 70 34, 80 32, 88 36 C 78 36, 70 38, 60 42 Z" fill="currentColor"/>
      <path d="M60 38 C 54 30, 50 24, 46 18 C 52 26, 56 32, 60 40 Z" fill="currentColor"/>
      <path d="M60 38 C 66 30, 70 24, 74 18 C 68 26, 64 32, 60 40 Z" fill="currentColor"/>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="32" y1="58" x2="58" y2="74"/>
        <line x1="88" y1="58" x2="62" y2="74"/>
      </g>
      <circle cx="32" cy="58" r="2" fill="currentColor"/>
      <circle cx="88" cy="58" r="2" fill="currentColor"/>
      <path d="M22 78 L60 82 L60 104 L22 100 Z" fill="currentColor" opacity="0.95"/>
      <path d="M98 78 L60 82 L60 104 L98 100 Z" fill="currentColor" opacity="0.82"/>
      <line x1="60" y1="82" x2="60" y2="104" stroke="var(--bg-0)" strokeWidth="1.2" opacity="0.6"/>
    </svg>
  )
}
