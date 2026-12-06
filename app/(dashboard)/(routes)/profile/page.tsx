import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, BookOpen, CheckCircle2, Clock, GraduationCap, Settings, ShieldCheck } from 'lucide-react'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { isAdminUser } from '@/lib/admin'
import { getGradeProgress } from '@/actions/get-grade-progress'
import { getGradeLabel, getTermLabel, getTermSlug } from '@/lib/curriculum'
import { AccountSetupForm } from '@/components/account-setup-form'
import { TeacherApplicationsList } from '@/components/teacher-applications-list'

export default async function ProfilePage() {
  const user = await getOrCreateCurrentUser()
  if (!user) {
    redirect('/sign-in')
  }

  const isAdmin = await isAdminUser(user.id)
  const isTeacher = user.role === 'TEACHER' || isAdmin
  const isPendingTeacher = user.role === 'PENDING_TEACHER'

  const gradeProgress =
    !isTeacher && user.grade ? await getGradeProgress(user.id, user.grade, user.term) : null

  const serializedApplications = user.teacherApplications.map((a) => ({
    id: a.id,
    status: a.status,
    note: a.note,
    adminNote: a.adminNote,
    createdAt: a.createdAt.toISOString(),
    course: {
      id: a.course.id,
      title: a.course.title,
      grade: a.course.grade,
      term: a.course.term,
      imageUrl: a.course.imageUrl,
    },
  }))

  return (
    <div className="mj-container mj-fade-in" style={{ paddingTop: 28, paddingBottom: 80 }}>
      {/* Header summary */}
      <div
        className="rounded-3xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
      >
        <div className="flex items-center gap-4">
          {user.imageUrl ? (
            <img
              src={user.imageUrl}
              alt={user.name || 'User'}
              className="w-14 h-14 rounded-2xl object-cover"
              style={{ border: '2px solid var(--brand-amber)' }}
            />
          ) : (
            <div
              className="w-14 h-14 rounded-2xl grid place-items-center"
              style={{ background: 'rgba(255,200,61,0.16)', color: 'var(--brand-amber)' }}
            >
              <GraduationCap size={28} />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
                {user.name || user.email}
              </h1>
              {isAdmin ? (
                <span className="mj-pill mj-pill-amber">
                  <ShieldCheck size={13} /> مدير المنصة
                </span>
              ) : isTeacher ? (
                <span className="mj-pill mj-pill-amber">معلم معتمد</span>
              ) : isPendingTeacher ? (
                <span className="mj-pill mj-pill-amber">
                  <Clock size={12} /> طلب معلم قيد المراجعة
                </span>
              ) : (
                <span className="mj-pill mj-pill-mint">طالب</span>
              )}
            </div>
            <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
              {user.grade ? `الصف ${getGradeLabel(user.grade)}` : 'لم يتم تحديد الصف الدراسي بعد'}
              {user.term ? ` · ${getTermLabel(user.term)}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isAdmin && (
            <Link href="/admin/teachers" className="mj-btn mj-btn-primary">
              <ShieldCheck size={16} /> لوحة اعتماد المعلمين
            </Link>
          )}
          {isTeacher ? (
            <Link href="/teacher/courses" className="mj-btn mj-btn-primary">
              لوحة المعلم وإدارة الفصول <ArrowLeft size={16} />
            </Link>
          ) : user.grade ? (
            <Link href={`/${getTermSlug(user.term)}/${user.grade}`} className="mj-btn mj-btn-primary">
              استعراض مواد صفي <ArrowLeft size={16} />
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Approved subjects, Applications, or Student Progress */}
        <div className="lg:col-span-6 space-y-6">
          {(isTeacher || user.teacherAssignments.length > 0) && (
            <div
              className="rounded-3xl p-6"
              style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
            >
              <h2 className="text-lg font-extrabold mb-1" style={{ color: 'var(--fg-1)' }}>
                المواد والصفوف المعتمدة لك ({user.teacherAssignments.length})
              </h2>
              <p className="text-xs mb-4" style={{ color: 'var(--fg-3)' }}>
                المقررات التي وافقت الإدارة على إسنادها لك لإضافة الفصول والملفات
              </p>

              {user.teacherAssignments.length === 0 ? (
                <p className="text-sm py-3" style={{ color: 'var(--fg-3)' }}>
                  لا توجد مواد مسندة بعد.
                </p>
              ) : (
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pl-1">
                  {user.teacherAssignments.map((assignment) => (
                    <Link
                      key={assignment.id}
                      href={`/teacher/courses/${assignment.course.id}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl transition-all hover:border-amber-400/50"
                      style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {assignment.course.imageUrl && (
                          <img
                            src={assignment.course.imageUrl}
                            alt={assignment.course.title}
                            className="w-12 h-8 rounded-lg object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                            {assignment.course.title}
                          </div>
                          <div className="text-xs" style={{ color: 'var(--fg-3)' }}>
                            {getGradeLabel(assignment.course.grade)} · {getTermLabel(assignment.course.term)}
                          </div>
                        </div>
                      </div>
                      <span className="mj-pill mj-pill-mint shrink-0">
                        <CheckCircle2 size={12} /> إدارة الفصول
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {serializedApplications.length > 0 && (
            <div
              className="rounded-3xl p-6"
              style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
            >
              <h2 className="text-lg font-extrabold mb-1" style={{ color: 'var(--fg-1)' }}>
                حالة طلبات التدريس ({serializedApplications.length})
              </h2>
              <p className="text-xs mb-4" style={{ color: 'var(--fg-3)' }}>
                متابعة طلبات الانضمام للمواد والصفوف المرسلة للإدارة
              </p>
              <TeacherApplicationsList items={serializedApplications} />
            </div>
          )}

          {!isTeacher && gradeProgress && (
            <div
              className="rounded-3xl p-6"
              style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                    تقدمي في الصف {getGradeLabel(gradeProgress.grade)}
                  </h2>
                  <p className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
                    أنهيت {gradeProgress.completedChapters} من أصل {gradeProgress.totalChapters} درساً
                  </p>
                </div>
                <div className="text-2xl font-extrabold" style={{ color: 'var(--brand-mint)' }}>
                  {gradeProgress.percentage}%
                </div>
              </div>

              <div className="w-full h-3 rounded-full overflow-hidden mb-6" style={{ background: 'var(--bg-1)' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${gradeProgress.percentage}%`, background: 'var(--brand-mint)' }}
                />
              </div>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pl-1">
                {gradeProgress.subjectProgress.map((item) => (
                  <Link
                    key={item.courseId}
                    href={`/courses/${item.courseId}`}
                    className="block p-3.5 rounded-2xl transition-all hover:border-amber-400/50"
                    style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-10 h-7 rounded-md object-cover shrink-0"
                          />
                        )}
                        <span className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                          {item.title}
                        </span>
                      </div>
                      <span className="text-xs font-bold shrink-0" style={{ color: 'var(--brand-mint)' }}>
                        {item.completedChapters}/{item.totalChapters} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-3)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.percentage}%`, background: 'var(--brand-mint)' }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {!isTeacher && !gradeProgress && serializedApplications.length === 0 && (
            <div
              className="rounded-3xl p-6 text-center"
              style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
            >
              <BookOpen className="mx-auto mb-3" size={32} color="var(--brand-amber)" />
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                اختر صفك الدراسي أو قدّم كمعلم
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
                استخدم النموذج المجاور لتحديد صفك كطالب أو تقديم طلب تدريس لمواد وصفوف متعددة.
              </p>
            </div>
          )}
        </div>

        {/* Right column: Account settings / Apply for more subjects */}
        <div className="lg:col-span-6">
          <div
            className="rounded-3xl p-6"
            style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
          >
            <div className="flex items-center gap-2 mb-5">
              <Settings size={18} color="var(--brand-amber)" />
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                {isTeacher ? 'التقديم لمواد أو صفوف إضافية' : 'إعداد الصف الدراسي أو التقديم كمعلم'}
              </h2>
            </div>

            <AccountSetupForm
              initialMode={isTeacher || isPendingTeacher ? 'TEACHER' : 'STUDENT'}
              initialGrade={user.grade}
              initialTerm={user.term}
              approvedCourseIds={user.teacherAssignments.map((a) => a.courseId)}
              pendingCourseIds={user.teacherApplications
                .filter((a) => a.status === 'PENDING')
                .map((a) => a.courseId)}
              redirectAfterSave="/profile"
              submitLabel="حفظ الصف الدراسي"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
