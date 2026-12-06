'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { BookOpenCheck, Check, GraduationCap, Loader2, Sparkles } from 'lucide-react'
import { SAUDI_STAGES, StageId, getStageForGrade } from '@/lib/curriculum'
import { TeacherApplicationForm } from './teacher-application-form'

interface AccountSetupFormProps {
  initialMode: 'STUDENT' | 'TEACHER'
  initialGrade: number | null
  initialTerm: number | null
  approvedCourseIds?: string[]
  pendingCourseIds?: string[]
  redirectAfterSave?: string
  submitLabel?: string
}

export function AccountSetupForm({
  initialMode,
  initialGrade,
  initialTerm,
  approvedCourseIds = [],
  pendingCourseIds = [],
  redirectAfterSave,
  submitLabel = 'حفظ الصف الدراسي',
}: AccountSetupFormProps) {
  const router = useRouter()

  const defaultGrade = initialGrade ?? 1
  const defaultStage: StageId = getStageForGrade(defaultGrade)?.id ?? 'primary'

  const [mode, setMode] = useState<'STUDENT' | 'TEACHER'>(initialMode)
  const [stageId, setStageId] = useState<StageId>(defaultStage)
  const [grade, setGrade] = useState<number>(defaultGrade)
  const [term, setTerm] = useState<1 | 2>(initialTerm === 2 ? 2 : 1)
  const [saving, setSaving] = useState(false)

  const currentStage = useMemo(
    () => SAUDI_STAGES.find((s) => s.id === stageId) ?? SAUDI_STAGES[0],
    [stageId],
  )

  const onSaveStudentGrade = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSaving(true)
      await axios.patch('/api/profile', {
        grade,
        term,
      })

      toast.success('تم حفظ صفك الدراسي بنجاح')
      router.refresh()
      if (redirectAfterSave) {
        router.push(redirectAfterSave)
      } else {
        router.push('/')
      }
    } catch {
      toast.error('تعذر حفظ البيانات، حاول مرة أخرى')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Mode switch */}
      <div>
        <label className="block text-sm font-bold mb-3" style={{ color: 'var(--fg-1)' }}>
          اختر نوع التسجيل
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode('STUDENT')}
            className="p-4 rounded-2xl text-right transition-all flex items-start gap-3"
            style={{
              background: mode === 'STUDENT' ? 'rgba(47, 203, 142, 0.14)' : 'var(--bg-1)',
              border: `1.5px solid ${mode === 'STUDENT' ? 'var(--brand-mint)' : 'var(--bg-line)'}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl grid place-items-center shrink-0"
              style={{ background: 'var(--brand-mint-soft)', color: 'var(--brand-mint)' }}
            >
              <GraduationCap size={20} />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm" style={{ color: 'var(--fg-1)' }}>
                طالب / طالبة
              </div>
              <div className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
                تحديد صفك الدراسي لمتابعة تقدمك فوراً
              </div>
            </div>
            {mode === 'STUDENT' && <Check size={18} color="var(--brand-mint)" />}
          </button>

          <button
            type="button"
            onClick={() => setMode('TEACHER')}
            className="p-4 rounded-2xl text-right transition-all flex items-start gap-3"
            style={{
              background: mode === 'TEACHER' ? 'rgba(255, 200, 61, 0.14)' : 'var(--bg-1)',
              border: `1.5px solid ${mode === 'TEACHER' ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl grid place-items-center shrink-0"
              style={{ background: 'rgba(255,200,61,0.16)', color: 'var(--brand-amber)' }}
            >
              <BookOpenCheck size={20} />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm" style={{ color: 'var(--fg-1)' }}>
                التقديم كمعلم
              </div>
              <div className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
                اختر المواد والصفوف وأرسل الطلب لاعتماد الإدارة
              </div>
            </div>
            {mode === 'TEACHER' && <Check size={18} color="var(--brand-amber)" />}
          </button>
        </div>
      </div>

      {mode === 'STUDENT' ? (
        <form onSubmit={onSaveStudentGrade} className="space-y-5">
          <div>
            <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
              المرحلة الدراسية
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {SAUDI_STAGES.map((st) => {
                const active = st.id === stageId
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setStageId(st.id)
                      setGrade(st.grades[0].id)
                    }}
                    className="py-3 px-3 rounded-xl text-sm font-bold transition-all text-center"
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

          <div>
            <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
              الصف الدراسي
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {currentStage.grades.map((g) => {
                const active = g.id === grade
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGrade(g.id)}
                    className="p-3 rounded-xl text-right transition-all"
                    style={{
                      background: active ? 'rgba(255,200,61,0.14)' : 'var(--bg-1)',
                      border: `1.5px solid ${active ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                    }}
                  >
                    <div className="text-sm font-bold" style={{ color: 'var(--fg-1)' }}>
                      {g.fullName}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2.5" style={{ color: 'var(--fg-1)' }}>
              الفصل الدراسي الحالي
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTerm(1)}
                className="py-2.5 px-3 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: term === 1 ? 'var(--brand-mint-soft)' : 'var(--bg-1)',
                  color: term === 1 ? 'var(--brand-mint)' : 'var(--fg-2)',
                  border: `1.5px solid ${term === 1 ? 'var(--brand-mint)' : 'var(--bg-line)'}`,
                }}
              >
                الفصل الأول
              </button>
              <button
                type="button"
                onClick={() => setTerm(2)}
                className="py-2.5 px-3 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: term === 2 ? 'var(--brand-mint-soft)' : 'var(--bg-1)',
                  color: term === 2 ? 'var(--brand-mint)' : 'var(--fg-2)',
                  border: `1.5px solid ${term === 2 ? 'var(--brand-mint)' : 'var(--bg-line)'}`,
                }}
              >
                الفصل الثاني
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mj-btn mj-btn-primary mj-btn-lg w-full justify-center"
          >
            {saving ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            {saving ? 'جاري الحفظ...' : submitLabel}
          </button>
        </form>
      ) : (
        <TeacherApplicationForm
          approvedCourseIds={approvedCourseIds}
          pendingCourseIds={pendingCourseIds}
          redirectAfterSubmit={redirectAfterSave || '/profile'}
        />
      )}
    </div>
  )
}
