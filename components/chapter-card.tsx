'use client'

import Link from 'next/link'
import { ArrowLeft, BookOpen, CheckCircle2, File, FileText, PlayCircle } from 'lucide-react'

interface ChapterCardProps {
  id: string
  courseId: string
  title: string
  description: string | null
  position: number
  isCompleted?: boolean
  videoCount: number
  pdfCount: number
  fileCount: number
}

export const ChapterCard = ({
  id,
  courseId,
  title,
  description,
  position,
  isCompleted,
  videoCount,
  pdfCount,
  fileCount,
}: ChapterCardProps) => {
  const cleanDesc = description ? description.replace(/<[^>]*>?/gm, '').trim() : ''

  return (
    <Link href={`/courses/${courseId}/chapters/${id}`} className="group block h-full">
      <div
        className="mj-card p-6 h-full min-h-[195px] flex flex-col justify-between"
        style={{
          borderColor: isCompleted ? 'rgba(47, 203, 142, 0.45)' : undefined,
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="mj-pill mj-pill-amber">الفصل {position}</span>

            {isCompleted ? (
              <span className="mj-pill mj-pill-mint">
                <CheckCircle2 size={13} /> مكتمل
              </span>
            ) : (
              <span className="mj-pill">متاح للجميع</span>
            )}
          </div>

          <h3
            className="text-lg font-extrabold mb-2 group-hover:text-amber-400 transition-colors"
            style={{ color: 'var(--fg-1)' }}
          >
            {title}
          </h3>

          {cleanDesc && (
            <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: 'var(--fg-3)' }}>
              {cleanDesc}
            </p>
          )}
        </div>

        <div
          className="flex items-center justify-between gap-2 pt-4 mt-4"
          style={{ borderTop: '1px solid var(--bg-line)' }}
        >
          <div className="flex items-center gap-2 flex-wrap">
            {videoCount > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--brand-amber)' }}>
                <PlayCircle size={14} /> {videoCount} فيديو
              </span>
            )}
            {pdfCount > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--brand-coral)' }}>
                <FileText size={14} /> {pdfCount} PDF
              </span>
            )}
            {fileCount > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--brand-mint)' }}>
                <File size={14} /> {fileCount} مرفق
              </span>
            )}
            {videoCount === 0 && pdfCount === 0 && fileCount === 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--fg-3)' }}>
                <BookOpen size={14} /> محتوى نصي
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--brand-amber)' }}>
            فتح الفصل <ArrowLeft size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}
