'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Check, Clock, Loader2, Plus, Send, ShieldCheck, X } from 'lucide-react'
import { SAUDI_STAGES, StageId, getGradeLabel, getTermLabel } from '@/lib/curriculum'
import { Textarea } from '@/components/ui/textarea'

interface CourseOption {
  id: string
  title: string
  grade: number | null
  term: number | null
  imageUrl: string | null
}

interface TeacherApplicationFormProps {
  approvedCourseIds?: string[]
  pendingCourseIds?: string[]
  redirectAfterSubmit?: string
  submitLabel?: string
}

export function TeacherApplicationForm({
  approvedCourseIds = [],
  pendingCourseIds = [],
  redirectAfterSubmit,
  submitLabel = 'إرسال طلب الاعتماد للإدارة',
}: TeacherApplicationFormProps) {
  const router = useRouter()

  const [stageId, setStageId] = useState<StageId>('primary')
  const [grade, setGrade] = useState<number>(1)
  const [termScope, setTermScope] = useState<1 | 2 | 'both'>('both')
  const [gradeCourses, setGradeCourses] = useState<CourseOption[]>([])
  const [loadingCourses, setLoadingCourses] = useState(false)
  const [selectedCourses, setSelectedCourses] = useState<Record<string, CourseOption>>({})
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const approvedSet = useMemo(() => new Set(approvedCourseIds), [approvedCourseIds])
  const pendingSet = useMemo(() => new Set(pendingCourseIds), [pendingCourseIds])

  const currentStage = useMemo(
    () => SAUDI_STAGES.find((s) => s.id === stageId) ?? SAUDI_STAGES[0],
    [stageId],
  )

  useEffect(() => {
    if (!currentStage.grades.some((g) => g.id === grade)) {
      setGrade(currentStage.grades[0].id)
    }
  }, [currentStage, grade])

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        setLoadingCourses(true)
        const res = await axios.get<CourseOption[]>(`/api/courses?grade=${grade}`)
        if (active) setGradeCourses(res.data)
      } catch {
        if (active) setGradeCourses([])
      } finally {
        if (active) setLoadingCourses(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [grade])

  // Group gradeCourses by subject title so teacher can add Term 1, Term 2, or both cleanly
  const groupedSubjects = useMemo(() => {
    const map = new Map<
      string,
      { title: string; imageUrl: string | null; courses: CourseOption[] }
    >()
    for (const c of gradeCourses) {
      const existing = map.get(c.title)
      if (existing) {
        existing.courses.push(c)
      } else {
        map.set(c.title, { title: c.title, imageUrl: c.imageUrl, courses: [c] })
      }
    }
    return Array.from(map.values())
  }, [gradeCourses])

  const getMatchingCoursesForSubject = (courses: CourseOption[]) => {
    return courses.filter((c) => (termScope === 'both' ? true : c.term === termScope))
  }

  const toggleSubject = (courses: CourseOption[]) => {
    const matching = getMatchingCoursesForSubject(courses).filter((c) => !approvedSet.has(c.id))
    if (matching.length === 0) return

    const allSelected = matching.every((c) => Boolean(selectedCourses[c.id]))
    setSelectedCourses((prev) => {
      const next = { ...prev }
      if (allSelected) {
        for (const c of matching) delete next[c.id]
      } else {
        for (const c of matching) next[c.id] = c
      }
      return next
    })
  }

  const removeCourse = (id: string) => {
    setSelectedCourses((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  const selectedList = Object.values(selectedCourses)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedList.length === 0) {
      toast.error('يرجى اختيار مادة واحدة على الأقل للتقديم')
      return
    }

    try {
      setSubmitting(true)
      await axios.post('/api/teacher-applications', {
        courseIds: selectedList.map((c) => c.id),
        note: note.trim() || undefined,
      })

      toast.success('تم إرسال طلبك للإدارة للمراجعة والاعتماد')
      setSelectedCourses({})
      setNote('')
      router.refresh()
      if (redirectAfterSubmit) {
        router.push(redirectAfterSubmit)
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'تعذر إرسال الطلب')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div
        className="rounded-2xl p-4 flex items-start gap-3"
        style={{ background: 'rgba(255,200,61,0.1)', border: '1px solid rgba(255,200,61,0.35)' }}
      >
        <ShieldCheck size={20} color="var(--brand-amber)" className="shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed" style={{ color: 'var(--fg-2)' }}>
          يمكنك اختيار <strong>أكثر من مادة وفي أكثر من صف دراسي</strong> في نفس الطلب. بعد الإرسال ستتم مراجعة طلبك من قبل مدير المنصة واعتماد المواد المصرح لك برفع الدروس والملفات فيها.
        </div>
      </div>

      {/* Stage */}
      <div>
        <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
          ١. اختر المرحلة الدراسية
        </label>
        <div className="grid grid-cols-3 gap-2">
          {SAUDI_STAGES.map((st) => {
            const active = st.id === stageId
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageId(st.id)}
                className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all"
                style={{
                  background: active ? 'var(--brand-amber)' : 'var(--bg-1)',
                  color: active ? '#1A2440' : 'var(--fg-2)',
                  border: `1px solid ${active ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                }}
              >
                {st.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grade */}
      <div>
        <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
          ٢. اختر الصف الدراسي
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {currentStage.grades.map((g) => {
            const active = g.id === grade
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGrade(g.id)}
                className="p-2.5 rounded-xl text-right transition-all"
                style={{
                  background: active ? 'rgba(255,200,61,0.14)' : 'var(--bg-1)',
                  border: `1.5px solid ${active ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                }}
              >
                <div className="text-xs sm:text-sm font-bold" style={{ color: 'var(--fg-1)' }}>
                  {g.fullName}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Term scope */}
      <div>
        <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
          ٣. نطاق الفصل الدراسي للإضافة
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: 'both', label: 'كلا الفصلين' },
              { id: 1, label: 'الفصل الأول' },
              { id: 2, label: 'الفصل الثاني' },
            ] as const
          ).map((t) => {
            const active = termScope === t.id
            return (
              <button
                key={String(t.id)}
                type="button"
                onClick={() => setTermScope(t.id)}
                className="py-2 px-3 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: active ? 'var(--brand-mint-soft)' : 'var(--bg-1)',
                  color: active ? 'var(--brand-mint)' : 'var(--fg-2)',
                  border: `1.5px solid ${active ? 'var(--brand-mint)' : 'var(--bg-line)'}`,
                }}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Multi-select subjects for current grade */}
      <div>
        <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
          ٤. اختر المواد التي ترغب بتدريسها في الصف {getGradeLabel(grade)} (يمكنك التبديل لصف آخر لإضافة المزيد)
        </label>
        {loadingCourses ? (
          <div className="flex items-center gap-2 text-sm py-4" style={{ color: 'var(--fg-3)' }}>
            <Loader2 className="animate-spin" size={16} /> جاري تحميل مواد الصف...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {groupedSubjects.map((subj) => {
              const matching = getMatchingCoursesForSubject(subj.courses)
              const selectable = matching.filter((c) => !approvedSet.has(c.id))
              const allApproved = matching.length > 0 && selectable.length === 0
              const anyPending = matching.some((c) => pendingSet.has(c.id))
              const isSelected = selectable.length > 0 && selectable.every((c) => Boolean(selectedCourses[c.id]))

              return (
                <button
                  key={subj.title}
                  type="button"
                  disabled={allApproved}
                  onClick={() => toggleSubject(subj.courses)}
                  className="p-3 rounded-xl flex items-center gap-3 text-right transition-all disabled:opacity-60"
                  style={{
                    background: isSelected
                      ? 'rgba(255,200,61,0.14)'
                      : allApproved
                        ? 'rgba(47,203,142,0.1)'
                        : 'var(--bg-1)',
                    border: `1.5px solid ${
                      isSelected
                        ? 'var(--brand-amber)'
                        : allApproved
                          ? 'rgba(47,203,142,0.45)'
                          : 'var(--bg-line)'
                    }`,
                  }}
                >
                  {subj.imageUrl && (
                    <img
                      src={subj.imageUrl}
                      alt={subj.title}
                      className="w-11 h-7 rounded-md object-cover shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs sm:text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                      {subj.title}
                    </div>
                    {allApproved ? (
                      <div className="text-[10px] font-bold" style={{ color: 'var(--brand-mint)' }}>
                        معتمد بالفعل
                      </div>
                    ) : anyPending ? (
                      <div className="text-[10px] font-bold inline-flex items-center gap-1" style={{ color: 'var(--brand-amber)' }}>
                        <Clock size={10} /> طلب معلق سابق
                      </div>
                    ) : null}
                  </div>
                  {isSelected ? (
                    <Check size={16} color="var(--brand-amber)" />
                  ) : !allApproved ? (
                    <Plus size={15} color="var(--fg-3)" />
                  ) : null}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Selected basket across grades */}
      {selectedList.length > 0 && (
        <div
          className="rounded-2xl p-4 space-y-2.5"
          style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
        >
          <div className="text-xs font-extrabold" style={{ color: 'var(--brand-amber)' }}>
            المواد المختارة للتقديم ({selectedList.length}):
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedList.map((c) => (
              <span
                key={c.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: 'var(--bg-2)',
                  border: '1px solid var(--bg-line)',
                  color: 'var(--fg-1)',
                }}
              >
                <span>
                  {c.title} · {getGradeLabel(c.grade)} ({getTermLabel(c.term)})
                </span>
                <button
                  type="button"
                  onClick={() => removeCourse(c.id)}
                  className="hover:text-rose-400"
                  aria-label="إزالة"
                >
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Optional note */}
      <div>
        <label className="block text-xs font-bold mb-1.5" style={{ color: 'var(--fg-2)' }}>
          ملاحظة أو نبذة عن تخصصك للإدارة (اختياري)
        </label>
        <Textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="مثال: معلم رياضيات للمرحلة المتوسطة والثانوية بخبرة ٥ سنوات..."
          disabled={submitting}
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={submitting || selectedList.length === 0}
        className="mj-btn mj-btn-primary mj-btn-lg w-full justify-center"
      >
        {submitting ? <Loader2 className="animate-spin" size={18} /> : <Send size={17} />}
        {submitting ? 'جاري إرسال الطلب...' : submitLabel}
      </button>
    </form>
  )
}
