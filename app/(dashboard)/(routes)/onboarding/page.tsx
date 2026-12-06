import { redirect } from 'next/navigation'
import { Sparkles } from 'lucide-react'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { AccountSetupForm } from '@/components/account-setup-form'

interface OnboardingPageProps {
  searchParams: Promise<{ role?: string }>
}

export default async function OnboardingPage({ searchParams }: OnboardingPageProps) {
  const user = await getOrCreateCurrentUser()
  if (!user) {
    redirect('/sign-in')
  }

  const resolved = await searchParams
  const initialMode: 'STUDENT' | 'TEACHER' =
    resolved?.role === 'teacher' || user.role === 'TEACHER' || user.role === 'PENDING_TEACHER'
      ? 'TEACHER'
      : 'STUDENT'

  return (
    <div className="mj-container mj-fade-in" style={{ paddingTop: 32, paddingBottom: 80, maxWidth: 860 }}>
      <div
        className="rounded-3xl p-6 sm:p-8"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="mj-pill mj-pill-amber mb-4">
          <Sparkles size={14} /> إعداد الحساب الدراسي
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: 'var(--fg-1)' }}>
          مرحباً {user.name || 'بك'} في منصة الواجب
        </h1>
        <p className="text-sm mb-6" style={{ color: 'var(--fg-3)' }}>
          اختر صفك الدراسي كطالب لمتابعة تقدمك، أو قدّم طلباً كمعلم لاختيار المواد والصفوف التي تدرّسها بانتظار اعتماد الإدارة.
        </p>

        <AccountSetupForm
          initialMode={initialMode}
          initialGrade={user.grade}
          initialTerm={user.term}
          approvedCourseIds={user.teacherAssignments.map((a) => a.courseId)}
          pendingCourseIds={user.teacherApplications
            .filter((a) => a.status === 'PENDING')
            .map((a) => a.courseId)}
          submitLabel="حفظ والمتابعة"
        />
      </div>
    </div>
  )
}
