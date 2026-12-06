import Link from 'next/link'
import { redirect } from 'next/navigation'
import { BarChart3, BookOpen, Settings, ShieldCheck } from 'lucide-react'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { isTeacherUser } from '@/lib/teacher'
import { isAdminUser } from '@/lib/admin'

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getOrCreateCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (!(await isTeacherUser(user.id))) {
    if (user.role === 'PENDING_TEACHER') {
      redirect('/profile')
    }
    redirect('/onboarding?role=teacher')
  }

  const isAdmin = await isAdminUser(user.id)

  return (
    <div className="mj-container mj-fade-in" style={{ paddingTop: 20, paddingBottom: 80 }} dir="rtl">
      <div
        className="rounded-2xl px-5 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-3"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="flex items-center gap-2">
          <span className="mj-pill mj-pill-amber">لوحة المعلم</span>
          <span className="text-sm font-bold" style={{ color: 'var(--fg-2)' }}>
            {user.name || user.email}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/teacher/courses" className="mj-btn mj-btn-outline mj-btn-sm">
            <BookOpen size={14} /> المواد المسندة لي
          </Link>
          <Link href="/teacher/analytics" className="mj-btn mj-btn-outline mj-btn-sm">
            <BarChart3 size={14} /> الإحصائيات
          </Link>
          <Link href="/profile" className="mj-btn mj-btn-outline mj-btn-sm">
            <Settings size={14} /> طلب مواد إضافية
          </Link>
          {isAdmin && (
            <Link href="/admin/teachers" className="mj-btn mj-btn-primary mj-btn-sm">
              <ShieldCheck size={14} /> اعتماد المعلمين
            </Link>
          )}
        </div>
      </div>

      {children}
    </div>
  )
}
