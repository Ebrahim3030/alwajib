import Link from 'next/link'
import { SignUp } from '@clerk/nextjs'
import { BookOpenCheck, GraduationCap } from 'lucide-react'

interface SignUpPageProps {
  searchParams: Promise<{ role?: string }>
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const resolved = await searchParams
  const isTeacherIntent = resolved?.role === 'teacher'

  return (
    <div className="w-full flex flex-col items-center gap-5">
      <div
        className="w-full rounded-2xl p-5 text-center"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div
          className={`inline-flex items-center gap-2 text-xs font-bold mb-2 mj-pill ${
            isTeacherIntent ? 'mj-pill-amber' : 'mj-pill-mint'
          }`}
        >
          {isTeacherIntent ? <BookOpenCheck size={14} /> : <GraduationCap size={14} />}
          {isTeacherIntent ? 'التسجيل كمعلم عبر Google' : 'التسجيل كطالب عبر Google'}
        </div>
        <h1 className="text-xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
          {isTeacherIntent ? 'انضم كمعلم في منصة الواجب' : 'إنشاء حساب طالب جديد'}
        </h1>
        <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--fg-3)' }}>
          {isTeacherIntent
            ? 'سجّل بحساب Google ثم اختر الصف والمادة الدراسية التي تدرّسها لإضافة الفصول والملفات.'
            : 'سجّل بحساب Google ثم اختر صفك الدراسي لمتابعة نسبة إنجازك في المنهج السعودي.'}
        </p>

        <div className="flex items-center justify-center gap-2 mt-3">
          <Link
            href="/sign-up?role=student"
            className={`mj-btn mj-btn-sm ${!isTeacherIntent ? 'mj-btn-primary' : 'mj-btn-outline'}`}
          >
            أنا طالب
          </Link>
          <Link
            href="/sign-up?role=teacher"
            className={`mj-btn mj-btn-sm ${isTeacherIntent ? 'mj-btn-primary' : 'mj-btn-outline'}`}
          >
            أنا معلم
          </Link>
        </div>
      </div>

      <SignUp
        forceRedirectUrl={isTeacherIntent ? '/onboarding?role=teacher' : '/onboarding?role=student'}
        signInUrl="/sign-in"
        appearance={{
          elements: {
            rootBox: 'w-full flex justify-center',
            card: 'w-full shadow-lg border border-slate-700/40 rounded-2xl',
          },
        }}
      />
    </div>
  )
}
