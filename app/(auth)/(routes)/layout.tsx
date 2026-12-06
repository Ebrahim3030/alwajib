import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { LogoMark } from '@/components/logo-mark'

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
      style={{ background: 'var(--bg-0)' }}
      dir="rtl"
    >
      <div className="w-full max-w-md mb-6 flex items-center justify-between">
        <Link href="/" className="mj-logo-link">
          <LogoMark size={36} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span className="mj-logo-text">الواجب</span>
            <span className="mj-logo-sub">المنهج السعودي</span>
          </div>
        </Link>
        <Link href="/" className="mj-btn mj-btn-outline mj-btn-sm">
          <ArrowRight size={15} />
          العودة للمنصة
        </Link>
      </div>
      <div className="w-full max-w-md flex flex-col items-center">{children}</div>
    </div>
  )
}

export default AuthLayout
