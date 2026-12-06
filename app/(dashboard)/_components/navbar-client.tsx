'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import {
  BookOpenCheck,
  Clock,
  GraduationCap,
  LogIn,
  Menu,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react'
import { LogoMark } from '@/components/logo-mark'
import { ThemeToggle } from '@/components/theme-toggle'

const NAV_ITEMS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/first-term', label: 'الفصل الأول' },
  { href: '/second-term', label: 'الفصل الثاني' },
  { href: '/search', label: 'تصفح المواد' },
  { href: '/about', label: 'من نحن' },
]

interface NavbarClientProps {
  isSignedIn: boolean
  isAdmin: boolean
  isTeacher: boolean
  isPendingTeacher: boolean
  pendingApplicationsCount: number
  grade: number | null
  termSlug: string
  gradeLabel: string
  progressPercentage: number
  completedChapters: number
  totalChapters: number
}

export const NavbarClient = ({
  isSignedIn,
  isAdmin,
  isTeacher,
  isPendingTeacher,
  pendingApplicationsCount,
  grade,
  termSlug,
  gradeLabel,
  progressPercentage,
  completedChapters,
  totalChapters,
}: NavbarClientProps) => {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const close = () => setMenuOpen(false)

  return (
    <header className="mj-header">
      <div className="mj-container mj-header-row gap-3">
        <Link href="/" className="mj-logo-link shrink-0" onClick={close}>
          <LogoMark size={38} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span className="mj-logo-text">الواجب</span>
            <span className="mj-logo-sub">المنهج السعودي</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="mj-nav mj-nav-desktop">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mj-nav-link ${isActive(item.href) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right controls */}
        <div className="mj-nav-desktop items-center gap-2">
          {isSignedIn && isAdmin && (
            <Link href="/admin/teachers" className="mj-btn mj-btn-primary mj-btn-sm">
              <ShieldCheck size={15} />
              الإدارة
              {pendingApplicationsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[11px] bg-black/20">
                  {pendingApplicationsCount}
                </span>
              )}
            </Link>
          )}

          {isSignedIn && isTeacher && (
            <Link href="/teacher/courses" className="mj-btn mj-btn-outline mj-btn-sm">
              <BookOpenCheck size={15} /> لوحة المعلم
            </Link>
          )}

          {isSignedIn && isPendingTeacher && (
            <Link href="/profile" className="mj-pill mj-pill-amber">
              <Clock size={13} /> طلبك قيد المراجعة
            </Link>
          )}

          {isSignedIn && !isTeacher && (
            grade ? (
              <Link
                href="/profile"
                className="mj-pill mj-pill-mint hover:opacity-90 transition-opacity"
                title={`أنهيت ${completedChapters} من ${totalChapters} درساً`}
              >
                <GraduationCap size={14} />
                <span>الصف {gradeLabel} · {progressPercentage}%</span>
              </Link>
            ) : (
              <Link href="/onboarding" className="mj-pill mj-pill-amber">
                <GraduationCap size={14} /> اختر صفك
              </Link>
            )
          )}

          <ThemeToggle />

          <SignedIn>
            <Link href="/profile" className="mj-btn mj-btn-outline mj-btn-sm">
              ملفي
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>

          <SignedOut>
            <Link href="/sign-in" className="mj-btn mj-btn-outline mj-btn-sm">
              <LogIn size={14} /> دخول
            </Link>
            <Link href="/sign-up" className="mj-btn mj-btn-primary mj-btn-sm">
              <UserPlus size={14} /> حساب جديد
            </Link>
          </SignedOut>
        </div>

        {/* Mobile right-side controls */}
        <div className="mj-nav-mobile-controls">
          <ThemeToggle />
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <button
            className="mj-hamburger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="القائمة"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="mj-mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mj-mobile-nav-link ${isActive(item.href) ? 'active' : ''}`}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}

          <div className="px-6 pt-3 mt-2 flex flex-col gap-2" style={{ borderTop: '1px solid var(--bg-line)' }}>
            <SignedIn>
              {isAdmin && (
                <Link href="/admin/teachers" onClick={close} className="mj-btn mj-btn-primary mj-btn-sm justify-center">
                  <ShieldCheck size={15} /> لوحة الإدارة ({pendingApplicationsCount})
                </Link>
              )}
              {isTeacher ? (
                <Link href="/teacher/courses" onClick={close} className="mj-btn mj-btn-outline mj-btn-sm justify-center">
                  <BookOpenCheck size={15} /> لوحة المعلم
                </Link>
              ) : isPendingTeacher ? (
                <Link href="/profile" onClick={close} className="mj-btn mj-btn-outline mj-btn-sm justify-center">
                  <Clock size={15} /> طلب المعلم قيد المراجعة
                </Link>
              ) : grade ? (
                <Link
                  href={`/${termSlug}/${grade}`}
                  onClick={close}
                  className="mj-btn mj-btn-outline mj-btn-sm justify-center"
                >
                  <GraduationCap size={15} /> الصف {gradeLabel} · تقدمي {progressPercentage}%
                </Link>
              ) : (
                <Link href="/onboarding" onClick={close} className="mj-btn mj-btn-primary mj-btn-sm justify-center">
                  اختر صفك الدراسي
                </Link>
              )}
              <Link href="/profile" onClick={close} className="mj-btn mj-btn-outline mj-btn-sm justify-center">
                ملفي الدراسي
              </Link>
            </SignedIn>

            <SignedOut>
              <Link href="/sign-in" onClick={close} className="mj-btn mj-btn-outline mj-btn-sm justify-center">
                <LogIn size={15} /> تسجيل الدخول
              </Link>
              <Link href="/sign-up" onClick={close} className="mj-btn mj-btn-primary mj-btn-sm justify-center">
                <UserPlus size={15} /> إنشاء حساب عبر Google
              </Link>
            </SignedOut>
          </div>
        </div>
      )}
    </header>
  )
}
