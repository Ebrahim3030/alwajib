import Link from 'next/link'
import { ArrowLeft, CheckCircle2, FileText, Gamepad2 } from 'lucide-react'

type CourseCardProps = {
  id: string
  title: string
  imageUrl?: string | null
  chaptersLength: number
  progress: number | null
  category?: string | null
  subtitle?: string | null
  hasGame?: boolean
}

export default function CourseCard({
  id,
  title,
  imageUrl,
  chaptersLength,
  progress,
  category,
  subtitle,
  hasGame,
}: CourseCardProps) {
  return (
    <Link
      href={`/courses/${id}`}
      className="mj-mat-card group"
      style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}
    >
      <div
        className="mj-mat-cover"
        style={{ height: 155, position: 'relative', background: 'var(--bg-1)' }}
      >
        <img
          alt={title}
          src={imageUrl || '/subjects/math.svg'}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {hasGame && (
          <span
            className="mj-pill mj-pill-amber"
            style={{ position: 'absolute', top: 10, right: 10, backdropFilter: 'blur(6px)' }}
          >
            <Gamepad2 size={13} /> لعبة تفاعلية
          </span>
        )}
      </div>

      <div className="mj-mat-body">
        <div className="flex items-center justify-between gap-2">
          <span className="mj-mat-meta truncate">{category || 'المنهج السعودي'}</span>
          {subtitle && (
            <span className="text-[11px] font-bold shrink-0" style={{ color: 'var(--brand-amber)' }}>
              {subtitle}
            </span>
          )}
        </div>

        <div
          className="mj-mat-title group-hover:text-amber-400 transition-colors"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {title}
        </div>

        {progress !== null && (
          <div className="mt-1">
            <div className="flex items-center justify-between text-[11px] font-bold mb-1">
              <span style={{ color: 'var(--fg-3)' }}>نسبة الإنجاز</span>
              <span style={{ color: 'var(--brand-mint)' }}>{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-1)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${Math.round(progress)}%`, background: 'var(--brand-mint)' }}
              />
            </div>
          </div>
        )}

        <div className="mj-mat-foot">
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: 'var(--fg-3)',
              fontWeight: 600,
            }}
          >
            <FileText size={14} /> {chaptersLength} فصل
          </span>

          <span
            className="inline-flex items-center gap-1 text-xs font-extrabold"
            style={{ color: progress === 100 ? 'var(--brand-mint)' : 'var(--brand-amber)' }}
          >
            {progress === 100 ? (
              <>
                <CheckCircle2 size={14} /> مكتمل
              </>
            ) : (
              <>
                استعراض <ArrowLeft size={14} />
              </>
            )}
          </span>
        </div>
      </div>
    </Link>
  )
}
