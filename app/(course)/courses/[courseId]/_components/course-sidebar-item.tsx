'use client'

import { CheckCircle2, PlayCircle } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

type CourseSidebarItemProps = {
  id: string
  label: string
  position: number
  isCompleted: boolean
  courseId: string
}

export default function CourseSidebarItem({
  id,
  label,
  position,
  isCompleted,
  courseId,
}: CourseSidebarItemProps) {
  const pathname = usePathname()
  const router = useRouter()

  const Icon = isCompleted ? CheckCircle2 : PlayCircle
  const isActive = pathname?.includes(`/chapters/${id}`)

  const onClick = () => {
    router.push(`/courses/${courseId}/chapters/${id}`)
  }

  return (
    <button
      onClick={onClick}
      type="button"
      className={cn(
        'flex items-center justify-between gap-x-2 px-5 py-3.5 text-sm font-semibold text-right transition-all border-r-4 border-transparent',
      )}
      style={{
        background: isActive
          ? isCompleted
            ? 'rgba(47, 203, 142, 0.14)'
            : 'rgba(255, 200, 61, 0.12)'
          : 'transparent',
        borderRightColor: isActive
          ? isCompleted
            ? 'var(--brand-mint)'
            : 'var(--brand-amber)'
          : 'transparent',
        color: isCompleted
          ? 'var(--brand-mint)'
          : isActive
            ? 'var(--fg-1)'
            : 'var(--fg-2)',
      }}
    >
      <div className="flex items-center gap-x-3 min-w-0">
        <Icon size={18} className="shrink-0" />
        <span className="truncate">
          {position}. {label}
        </span>
      </div>
    </button>
  )
}
