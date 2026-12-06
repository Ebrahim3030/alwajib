type DataCardProps = {
  value: number
  label: string
  accent?: 'amber' | 'mint' | 'coral'
}

export default function DataCard({ value, label, accent = 'amber' }: DataCardProps) {
  const color =
    accent === 'mint'
      ? 'var(--brand-mint)'
      : accent === 'coral'
        ? 'var(--brand-coral)'
        : 'var(--brand-amber)'

  return (
    <div className="mj-stat-card">
      <div className="mj-stat-num" style={{ color }}>
        {value}
      </div>
      <div className="mj-stat-label">{label}</div>
    </div>
  )
}
