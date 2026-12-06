import Link from 'next/link'
import { SignIn } from '@clerk/nextjs'
import { GraduationCap } from 'lucide-react'

export default function SignInPage() {
  return (
    <div className="w-full flex flex-col items-center gap-5">
      <div
        className="w-full rounded-2xl p-5 text-center"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold mb-2 mj-pill mj-pill-mint">
          <GraduationCap size={14} /> دخول اختياري عبر حساب Google
        </div>
        <h1 className="text-xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
          تسجيل الدخول إلى منصة الواجب
        </h1>
        <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--fg-3)' }}>
          يمكنك تصفح جميع المواد مجاناً بدون حساب، أو تسجيل الدخول لحفظ تقدمك الدراسي أو إدارة فصول مادتك كمعلم.
        </p>
      </div>

      <SignIn
        fallbackRedirectUrl="/"
        signUpUrl="/sign-up"
        appearance={{
          elements: {
            rootBox: 'w-full flex justify-center',
            card: 'w-full shadow-lg border border-slate-700/40 rounded-2xl',
          },
        }}
      />

      <div className="text-xs text-center" style={{ color: 'var(--fg-3)' }}>
        معلم جديد؟{' '}
        <Link href="/sign-up?role=teacher" style={{ color: 'var(--brand-amber)', fontWeight: 700 }}>
          أنشئ حساب معلم عبر Google
        </Link>
      </div>
    </div>
  )
}
