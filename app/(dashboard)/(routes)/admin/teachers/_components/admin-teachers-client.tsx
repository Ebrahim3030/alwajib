'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import {
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Loader2,
  Plus,
  ShieldAlert,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react'
import { SAUDI_STAGES, StageId, getGradeLabel, getTermLabel } from '@/lib/curriculum'
import { Input } from '@/components/ui/input'

interface CourseInfo {
  id: string
  title: string
  grade: number | null
  term: number | null
  imageUrl: string | null
}

interface ApplicationRecord {
  id: string
  userId: string
  courseId: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  note: string | null
  adminNote: string | null
  createdAt: string
  reviewedAt: string | null
  user: {
    id: string
    name: string | null
    email: string
    imageUrl: string | null
    role: string
  }
  course: CourseInfo
}

interface TeacherRecord {
  id: string
  name: string | null
  email: string
  imageUrl: string | null
  role: string
  assignments: {
    id: string
    courseId: string
    course: CourseInfo
  }[]
}

interface AdminTeachersClientProps {
  applications: ApplicationRecord[]
  teachers: TeacherRecord[]
}

export function AdminTeachersClient({ applications, teachers }: AdminTeachersClientProps) {
  const router = useRouter()
  const [tab, setTab] = useState<'pending' | 'teachers' | 'history'>('pending')
  const [busyKey, setBusyKey] = useState<string | null>(null)
  const [adminNotes, setAdminNotes] = useState<Record<string, string>>({})
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const app of applications) {
      if (app.status === 'PENDING') initial[app.id] = true
    }
    return initial
  })

  // Direct multi-grade assignment state for a teacher
  const [assigningTeacherId, setAssigningTeacherId] = useState<string | null>(null)
  const [assignStageId, setAssignStageId] = useState<StageId>('primary')
  const [assignGrade, setAssignGrade] = useState<number>(1)
  const [assignCourses, setAssignCourses] = useState<CourseInfo[]>([])
  const [loadingAssignCourses, setLoadingAssignCourses] = useState(false)
  const [assignSelected, setAssignSelected] = useState<Record<string, CourseInfo>>({})

  useEffect(() => {
    const initial: Record<string, boolean> = {}
    for (const app of applications) {
      if (app.status === 'PENDING') initial[app.id] = true
    }
    setCheckedIds(initial)
  }, [applications])

  const assignStage = useMemo(
    () => SAUDI_STAGES.find((s) => s.id === assignStageId) ?? SAUDI_STAGES[0],
    [assignStageId],
  )

  useEffect(() => {
    if (!assigningTeacherId) return
    let active = true
    const load = async () => {
      try {
        setLoadingAssignCourses(true)
        const res = await axios.get<CourseInfo[]>(`/api/courses?grade=${assignGrade}`)
        if (active) setAssignCourses(res.data)
      } catch {
        if (active) setAssignCourses([])
      } finally {
        if (active) setLoadingAssignCourses(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [assigningTeacherId, assignGrade])

  const pendingGroups = useMemo(() => {
    const map = new Map<
      string,
      {
        user: ApplicationRecord['user']
        note: string | null
        items: ApplicationRecord[]
      }
    >()
    for (const app of applications) {
      if (app.status !== 'PENDING') continue
      const existing = map.get(app.userId)
      if (existing) {
        existing.items.push(app)
        if (!existing.note && app.note) existing.note = app.note
      } else {
        map.set(app.userId, { user: app.user, note: app.note, items: [app] })
      }
    }
    return Array.from(map.values())
  }, [applications])

  const historyItems = useMemo(
    () => applications.filter((a) => a.status !== 'PENDING'),
    [applications],
  )

  const pendingCount = applications.filter((a) => a.status === 'PENDING').length
  const totalAssignments = teachers.reduce((sum, t) => sum + t.assignments.length, 0)

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const reviewApplicant = async (
    userId: string,
    items: ApplicationRecord[],
    decision: 'APPROVED' | 'REJECTED',
  ) => {
    const selectedIds = items.filter((i) => checkedIds[i.id]).map((i) => i.id)
    if (selectedIds.length === 0) {
      toast.error('يرجى تحديد مادة واحدة على الأقل')
      return
    }

    try {
      setBusyKey(`${userId}-${decision}`)
      await axios.post('/api/admin/teachers/review', {
        applicationIds: selectedIds,
        decision,
        adminNote: adminNotes[userId] || undefined,
      })
      toast.success(
        decision === 'APPROVED'
          ? `تم اعتماد ${selectedIds.length} مقرر للمعلم بنجاح`
          : `تم رفض ${selectedIds.length} طلب`,
      )
      router.refresh()
    } catch {
      toast.error('تعذر تنفيذ الإجراء')
    } finally {
      setBusyKey(null)
    }
  }

  const removeAssignment = async (userId: string, courseId: string) => {
    try {
      setBusyKey(`rm-${userId}-${courseId}`)
      await axios.delete('/api/admin/teachers/assignments', {
        data: { userId, courseId },
      })
      toast.success('تمت إزالة المادة من صلاحيات المعلم')
      router.refresh()
    } catch {
      toast.error('تعذر إزالة المادة')
    } finally {
      setBusyKey(null)
    }
  }

  const revokeAllAssignments = async (userId: string) => {
    try {
      setBusyKey(`revoke-${userId}`)
      await axios.delete('/api/admin/teachers/assignments', {
        data: { userId, revokeAll: true },
      })
      toast.success('تم سحب صلاحية المعلم بالكامل')
      router.refresh()
    } catch {
      toast.error('تعذر سحب الصلاحية')
    } finally {
      setBusyKey(null)
    }
  }

  const toggleAssignCourse = (course: CourseInfo) => {
    setAssignSelected((prev) => {
      const next = { ...prev }
      if (next[course.id]) {
        delete next[course.id]
      } else {
        next[course.id] = course
      }
      return next
    })
  }

  const submitDirectAssignments = async (teacherId: string) => {
    const ids = Object.keys(assignSelected)
    if (ids.length === 0) {
      toast.error('اختر مادة واحدة على الأقل للإسناد')
      return
    }

    try {
      setBusyKey(`assign-${teacherId}`)
      await axios.post('/api/admin/teachers/assignments', {
        userId: teacherId,
        courseIds: ids,
      })
      toast.success(`تم إسناد ${ids.length} مقرر للمعلم`)
      setAssignSelected({})
      setAssigningTeacherId(null)
      router.refresh()
    } catch {
      toast.error('تعذر إسناد المواد')
    } finally {
      setBusyKey(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
          إدارة طلبات واعتمادات المعلمين
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
          يمكنك اعتماد أو رفض طلبات المعلمين لكل مادة وصف بشكل مستقل، أو إسناد مواد وصفوف متعددة مباشرة.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="mj-stat-card">
          <div className="mj-stat-num" style={{ color: 'var(--brand-amber)' }}>
            {pendingCount}
          </div>
          <div className="mj-stat-label">طلبات مواد معلقة ({pendingGroups.length} متقدم)</div>
        </div>
        <div className="mj-stat-card">
          <div className="mj-stat-num" style={{ color: 'var(--brand-mint)' }}>
            {teachers.length}
          </div>
          <div className="mj-stat-label">معلمون معتمدون</div>
        </div>
        <div className="mj-stat-card">
          <div className="mj-stat-num" style={{ color: 'var(--brand-coral)' }}>
            {totalAssignments}
          </div>
          <div className="mj-stat-label">إسنادات مواد وصفوف فعالة</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('pending')}
          className={`mj-btn mj-btn-sm ${tab === 'pending' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          <Clock size={14} /> الطلبات المعلقة ({pendingGroups.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('teachers')}
          className={`mj-btn mj-btn-sm ${tab === 'teachers' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          <UserCheck size={14} /> المعلمون المعتمدون ({teachers.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`mj-btn mj-btn-sm ${tab === 'history' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
        >
          سجل المراجعات ({historyItems.length})
        </button>
      </div>

      {/* TAB 1: PENDING */}
      {tab === 'pending' && (
        <div className="space-y-4">
          {pendingGroups.length === 0 ? (
            <div
              className="rounded-3xl p-10 text-center"
              style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
            >
              <CheckCircle2 className="mx-auto mb-3" size={36} color="var(--brand-mint)" />
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                لا توجد طلبات معلقة حالياً
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
                ستظهر هنا طلبات المعلمين الجدد فور تقديمها.
              </p>
            </div>
          ) : (
            pendingGroups.map((group) => {
              const selectedCount = group.items.filter((i) => checkedIds[i.id]).length
              return (
                <div
                  key={group.user.id}
                  className="rounded-3xl p-6 space-y-4"
                  style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {group.user.imageUrl ? (
                        <img
                          src={group.user.imageUrl}
                          alt={group.user.name || group.user.email}
                          className="w-12 h-12 rounded-2xl object-cover"
                        />
                      ) : (
                        <div
                          className="w-12 h-12 rounded-2xl grid place-items-center"
                          style={{ background: 'var(--bg-1)', color: 'var(--brand-amber)' }}
                        >
                          <GraduationCap size={22} />
                        </div>
                      )}
                      <div>
                        <div className="text-base font-extrabold" style={{ color: 'var(--fg-1)' }}>
                          {group.user.name || 'مستخدم Google'}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--fg-3)' }}>
                          {group.user.email}
                        </div>
                      </div>
                    </div>

                    <span className="mj-pill mj-pill-amber">
                      {group.items.length} مواد مطلوبة
                    </span>
                  </div>

                  {group.note && (
                    <div
                      className="rounded-xl p-3 text-xs leading-relaxed"
                      style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)', color: 'var(--fg-2)' }}
                    >
                      <strong>رسالة المتقدم:</strong> {group.note}
                    </div>
                  )}

                  {/* Multi-course checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {group.items.map((item) => {
                      const checked = Boolean(checkedIds[item.id])
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleCheck(item.id)}
                          className="p-3 rounded-xl flex items-center gap-3 text-right transition-all"
                          style={{
                            background: checked ? 'rgba(255,200,61,0.12)' : 'var(--bg-1)',
                            border: `1.5px solid ${checked ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                          }}
                        >
                          {item.course.imageUrl && (
                            <img
                              src={item.course.imageUrl}
                              alt={item.course.title}
                              className="w-11 h-7 rounded-md object-cover shrink-0"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-extrabold truncate" style={{ color: 'var(--fg-1)' }}>
                              {item.course.title}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--fg-3)' }}>
                              {getGradeLabel(item.course.grade)} · {getTermLabel(item.course.term)}
                            </div>
                          </div>
                          <div
                            className="w-5 h-5 rounded-md grid place-items-center shrink-0"
                            style={{
                              background: checked ? 'var(--brand-amber)' : 'transparent',
                              border: `1.5px solid ${checked ? 'var(--brand-amber)' : 'var(--fg-4)'}`,
                            }}
                          >
                            {checked && <Check size={13} color="#1A2440" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Admin note & approve/reject buttons */}
                  <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-2">
                    <Input
                      value={adminNotes[group.user.id] || ''}
                      onChange={(e) =>
                        setAdminNotes((prev) => ({ ...prev, [group.user.id]: e.target.value }))
                      }
                      placeholder="ملاحظة للمعلم (اختياري)..."
                      className="flex-1"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={Boolean(busyKey) || selectedCount === 0}
                        onClick={() => reviewApplicant(group.user.id, group.items, 'APPROVED')}
                        className="mj-btn mj-btn-primary mj-btn-sm"
                      >
                        {busyKey === `${group.user.id}-APPROVED` ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={15} />
                        )}
                        اعتماد المحدد ({selectedCount})
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(busyKey) || selectedCount === 0}
                        onClick={() => reviewApplicant(group.user.id, group.items, 'REJECTED')}
                        className="mj-btn mj-btn-outline mj-btn-sm"
                        style={{ borderColor: 'rgba(229,82,75,0.5)', color: '#F87171' }}
                      >
                        {busyKey === `${group.user.id}-REJECTED` ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <XCircle size={15} />
                        )}
                        رفض المحدد
                      </button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}

      {/* TAB 2: APPROVED TEACHERS */}
      {tab === 'teachers' && (
        <div className="space-y-4">
          {teachers.length === 0 ? (
            <div
              className="rounded-3xl p-10 text-center"
              style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
            >
              <p className="text-sm" style={{ color: 'var(--fg-3)' }}>
                لا يوجد معلمون معتمدون بعد.
              </p>
            </div>
          ) : (
            teachers.map((teacher) => {
              const isOpenAssign = assigningTeacherId === teacher.id
              const assignedIds = new Set(teacher.assignments.map((a) => a.courseId))

              return (
                <div
                  key={teacher.id}
                  className="rounded-3xl p-6 space-y-4"
                  style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {teacher.imageUrl ? (
                        <img
                          src={teacher.imageUrl}
                          alt={teacher.name || teacher.email}
                          className="w-11 h-11 rounded-2xl object-cover"
                        />
                      ) : (
                        <div
                          className="w-11 h-11 rounded-2xl grid place-items-center"
                          style={{ background: 'var(--bg-1)', color: 'var(--brand-mint)' }}
                        >
                          <UserCheck size={20} />
                        </div>
                      )}
                      <div>
                        <div className="text-base font-extrabold" style={{ color: 'var(--fg-1)' }}>
                          {teacher.name || 'معلم'}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--fg-3)' }}>
                          {teacher.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAssigningTeacherId(isOpenAssign ? null : teacher.id)
                          setAssignSelected({})
                        }}
                        className="mj-btn mj-btn-primary mj-btn-sm"
                      >
                        <Plus size={14} /> {isOpenAssign ? 'إغلاق' : 'إضافة مواد / صفوف'}
                      </button>

                      <button
                        type="button"
                        disabled={Boolean(busyKey)}
                        onClick={() => revokeAllAssignments(teacher.id)}
                        className="mj-btn mj-btn-outline mj-btn-sm"
                        style={{ borderColor: 'rgba(229,82,75,0.45)', color: '#F87171' }}
                      >
                        <ShieldAlert size={14} /> سحب صلاحية المعلم
                      </button>
                    </div>
                  </div>

                  {/* Assigned subjects list */}
                  <div className="flex flex-wrap gap-2">
                    {teacher.assignments.map((a) => (
                      <span
                        key={a.id}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                        style={{
                          background: 'var(--bg-1)',
                          border: '1px solid var(--bg-line)',
                          color: 'var(--fg-1)',
                        }}
                      >
                        <span>
                          {a.course.title} · {getGradeLabel(a.course.grade)} ({getTermLabel(a.course.term)})
                        </span>
                        <button
                          type="button"
                          disabled={Boolean(busyKey)}
                          onClick={() => removeAssignment(teacher.id, a.courseId)}
                          className="hover:text-rose-400"
                          title="إزالة هذه المادة"
                        >
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Inline Multi-Grade Assignment Drawer */}
                  {isOpenAssign && (
                    <div
                      className="rounded-2xl p-4 space-y-4"
                      style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
                    >
                      <div className="grid grid-cols-3 gap-2">
                        {SAUDI_STAGES.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => {
                              setAssignStageId(st.id)
                              setAssignGrade(st.grades[0].id)
                            }}
                            className="py-2 px-3 rounded-xl text-xs font-bold"
                            style={{
                              background: assignStageId === st.id ? 'var(--brand-amber)' : 'var(--bg-2)',
                              color: assignStageId === st.id ? '#1A2440' : 'var(--fg-2)',
                              border: '1px solid var(--bg-line)',
                            }}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {assignStage.grades.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setAssignGrade(g.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold"
                            style={{
                              background: assignGrade === g.id ? 'var(--brand-mint)' : 'var(--bg-2)',
                              color: assignGrade === g.id ? '#1A2440' : 'var(--fg-2)',
                              border: '1px solid var(--bg-line)',
                            }}
                          >
                            {g.fullName}
                          </button>
                        ))}
                      </div>

                      {loadingAssignCourses ? (
                        <div className="text-xs flex items-center gap-2 py-2" style={{ color: 'var(--fg-3)' }}>
                          <Loader2 size={14} className="animate-spin" /> جاري التحميل...
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {assignCourses.map((c) => {
                            const already = assignedIds.has(c.id)
                            const picked = Boolean(assignSelected[c.id])
                            return (
                              <button
                                key={c.id}
                                type="button"
                                disabled={already}
                                onClick={() => toggleAssignCourse(c)}
                                className="p-2.5 rounded-xl flex items-center justify-between gap-2 text-right text-xs font-bold disabled:opacity-50"
                                style={{
                                  background: picked ? 'rgba(255,200,61,0.14)' : 'var(--bg-2)',
                                  border: `1px solid ${picked ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                                  color: 'var(--fg-1)',
                                }}
                              >
                                <span className="truncate">
                                  {c.title} ({getTermLabel(c.term)})
                                </span>
                                {already ? (
                                  <span style={{ color: 'var(--brand-mint)' }}>مسند</span>
                                ) : picked ? (
                                  <Check size={14} color="var(--brand-amber)" />
                                ) : (
                                  <Plus size={14} color="var(--fg-3)" />
                                )}
                              </button>
                            )
                          })}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <span className="text-xs" style={{ color: 'var(--fg-3)' }}>
                          المختار للإسناد عبر الصفوف: {Object.keys(assignSelected).length} مقرر
                        </span>
                        <button
                          type="button"
                          disabled={Boolean(busyKey) || Object.keys(assignSelected).length === 0}
                          onClick={() => submitDirectAssignments(teacher.id)}
                          className="mj-btn mj-btn-primary mj-btn-sm"
                        >
                          حفظ وإسناد المحدد
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      )}

      {/* TAB 3: HISTORY */}
      {tab === 'history' && (
        <div className="space-y-3">
          {historyItems.length === 0 ? (
            <div
              className="rounded-3xl p-10 text-center"
              style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
            >
              <p className="text-sm" style={{ color: 'var(--fg-3)' }}>
                لا توجد مراجعات سابقة بعد.
              </p>
            </div>
          ) : (
            historyItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
              >
                <div>
                  <div className="text-sm font-extrabold" style={{ color: 'var(--fg-1)' }}>
                    {item.user.name || item.user.email} — {item.course.title}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--fg-3)' }}>
                    {getGradeLabel(item.course.grade)} · {getTermLabel(item.course.term)}
                    {item.adminNote ? ` · ملاحظة: ${item.adminNote}` : ''}
                  </div>
                </div>
                <span
                  className={`mj-pill shrink-0 ${
                    item.status === 'APPROVED' ? 'mj-pill-mint' : 'mj-pill-coral'
                  }`}
                >
                  {item.status === 'APPROVED' ? 'تم الاعتماد' : 'تم الرفض'}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
