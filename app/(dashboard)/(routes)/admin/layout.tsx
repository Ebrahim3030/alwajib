import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { BookOpenCheck, ShieldCheck, Users } from 'lucide-react'
import { isAdminUser } from '@/lib/admin'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  if (!(await isAdminUser(userId))) {
    notFound()
  }

  return (
    <div className="mj-container mj-fade-in" style={{ paddingTop: 22, paddingBottom: 80 }} dir="rtl">
      <div
        className="rounded-2xl px-5 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-3"
        style={{ background: 'var(--bg-2)', border: '1.5px solid rgba(255,200,61,0.4)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="mj-pill mj-pill-amber">
            <ShieldCheck size={14} /> لوحة إدارة المنصة (المدير فقط)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/teachers" className="mj-btn mj-btn-primary mj-btn-sm">
            <Users size={14} /> إدارة واعتماد المعلمين
          </Link>
          <Link href="/teacher/courses" className="mj-btn mj-btn-outline mj-btn-sm">
            <BookOpenCheck size={14} /> إدارة المقررات
          </Link>
        </div>
      </div>

      {children}
    </div>
  )
}
