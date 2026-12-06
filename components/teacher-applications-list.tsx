'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { CheckCircle2, Clock, Loader2, Trash2, XCircle } from 'lucide-react'
import { getGradeLabel, getTermLabel } from '@/lib/curriculum'

export interface UserApplicationItem {
  id: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  note: string | null
  adminNote: string | null
  createdAt: string
  course: {
    id: string
    title: string
    grade: number | null
    term: number | null
    imageUrl: string | null
  }
}

export function TeacherApplicationsList({ items }: { items: UserApplicationItem[] }) {
  const router = useRouter()
  const [cancellingId, setCancellingId] = useState<string | null>(null)

  const handleCancel = async (id: string) => {
    try {
      setCancellingId(id)
      await axios.delete(`/api/teacher-applications/${id}`)
      toast.success('تم إلغاء الطلب')
      router.refresh()
    } catch {
      toast.error('تعذر إلغاء الطلب')
    } finally {
      setCancellingId(null)
    }
  }

  if (items.length === 0) {
    return (
      <p className="text-sm py-3" style={{ color: 'var(--fg-3)' }}>
        لم ترسل أي طلبات تدريس بعد.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {items.map((app) => {
        const statusBadge =
          app.status === 'APPROVED'
            ? { cls: 'mj-pill-mint', label: 'معتمد', Icon: CheckCircle2 }
            : app.status === 'REJECTED'
              ? { cls: 'mj-pill-coral', label: 'مرفوض', Icon: XCircle }
              : { cls: 'mj-pill-amber', label: 'قيد المراجعة', Icon: Clock }
        const StatusIcon = statusBadge.Icon

        return (
          <div
            key={app.id}
            className="p-3.5 rounded-2xl flex items-start justify-between gap-3"
            style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
          >
            <div className="flex items-start gap-3 min-w-0">
              {app.course.imageUrl && (
                <img
                  src={app.course.imageUrl}
                  alt={app.course.title}
                  className="w-12 h-8 rounded-lg object-cover shrink-0 mt-0.5"
                />
              )}
              <div className="min-w-0">
                <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                  {app.course.title}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--fg-3)' }}>
                  {getGradeLabel(app.course.grade)} · {getTermLabel(app.course.term)}
                </div>
                {app.adminNote && (
                  <div className="text-xs mt-1.5" style={{ color: 'var(--fg-2)' }}>
                    ملاحظة الإدارة: {app.adminNote}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`mj-pill ${statusBadge.cls}`}>
                <StatusIcon size={12} /> {statusBadge.label}
              </span>

              {app.status === 'PENDING' && (
                <button
                  type="button"
                  onClick={() => handleCancel(app.id)}
                  disabled={cancellingId === app.id}
                  className="p-1.5 rounded-lg hover:bg-rose-500/15"
                  title="إلغاء الطلب"
                >
                  {cancellingId === app.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} color="#F87171" />
                  )}
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
