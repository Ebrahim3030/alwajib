type Subject = 'math' | 'arabic' | 'english' | 'science' | 'physics' | 'chemistry' | 'islamic' | 'social' | 'book'

export function SubjectIcon({ subject, size = 64 }: { subject: Subject; size?: number }) {
  switch (subject) {
    case 'math':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#FFC83D"/>
          <text x="20" y="32" fill="#1A2440" fontSize="18" fontWeight="800" fontFamily="Inter">+ −</text>
          <text x="20" y="50" fill="#1A2440" fontSize="18" fontWeight="800" fontFamily="Inter">× ÷</text>
        </svg>
      )
    case 'arabic':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#5BA8FF"/>
          <text x="32" y="40" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800" fontFamily="Tajawal">ع</text>
        </svg>
      )
    case 'english':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#FF8C5A"/>
          <text x="32" y="40" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800" fontFamily="Inter">Aa</text>
        </svg>
      )
    case 'science':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#2FCB8E"/>
          <circle cx="32" cy="32" r="10" fill="none" stroke="#fff" strokeWidth="2.5"/>
          <ellipse cx="32" cy="32" rx="14" ry="6" fill="none" stroke="#fff" strokeWidth="2" transform="rotate(45 32 32)"/>
          <ellipse cx="32" cy="32" rx="14" ry="6" fill="none" stroke="#fff" strokeWidth="2" transform="rotate(-45 32 32)"/>
          <circle cx="32" cy="32" r="3" fill="#fff"/>
        </svg>
      )
    case 'physics':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#9C7BFF"/>
          <ellipse cx="32" cy="32" rx="18" ry="8" fill="none" stroke="#fff" strokeWidth="2" transform="rotate(30 32 32)"/>
          <ellipse cx="32" cy="32" rx="18" ry="8" fill="none" stroke="#fff" strokeWidth="2" transform="rotate(-30 32 32)"/>
          <circle cx="32" cy="32" r="4" fill="#fff"/>
        </svg>
      )
    case 'chemistry':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#FF8C5A"/>
          <path d="M26 20 L26 30 L18 46 Q18 50 22 50 L42 50 Q46 50 46 46 L38 30 L38 20 Z" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round"/>
          <line x1="26" y1="20" x2="38" y2="20" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="28" cy="42" r="2" fill="#fff"/>
          <circle cx="34" cy="44" r="1.5" fill="#fff"/>
        </svg>
      )
    case 'islamic':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#2FCB8E"/>
          <path d="M22 24 Q22 18 28 18 L36 18 Q42 18 42 24 L42 36 Q42 42 36 42 L28 42 Q22 42 22 36 Z" fill="none" stroke="#fff" strokeWidth="2.5"/>
          <path d="M28 30 L36 30 M32 26 L32 34" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
          <path d="M22 48 L42 48" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      )
    case 'social':
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#E5524B"/>
          <circle cx="32" cy="32" r="14" fill="none" stroke="#fff" strokeWidth="2.5"/>
          <ellipse cx="32" cy="32" rx="6" ry="14" fill="none" stroke="#fff" strokeWidth="2"/>
          <line x1="18" y1="32" x2="46" y2="32" stroke="#fff" strokeWidth="2"/>
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#FFC83D"/>
          <path d="M14 22 L32 26 L32 50 L14 46 Z" fill="#1A2440" opacity="0.92"/>
          <path d="M50 22 L32 26 L32 50 L50 46 Z" fill="#1A2440" opacity="0.78"/>
        </svg>
      )
  }
}
