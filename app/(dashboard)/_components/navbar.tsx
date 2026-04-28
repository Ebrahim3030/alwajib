'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { LogoMark } from '@/components/logo-mark'
import { ThemeToggle } from '@/components/theme-toggle'

const NAV_ITEMS = [
  { href: '/', label: 'الرئيسية' },
  { href: '/first-term', label: 'الفصل الأول' },
  { href: '/second-term', label: 'الفصل الثاني' },
  { href: '/about', label: 'من نحن' },
]

export const Navbar = () => {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="mj-header">
      <div className="mj-container mj-header-row">
        <Link href="/" className="mj-logo-link">
          <LogoMark size={38} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span className="mj-logo-text">الواجب</span>
            <span className="mj-logo-sub">alwajeb.net</span>
          </div>
        </Link>

        <nav className="mj-nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mj-nav-link ${isActive(item.href) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <UserButton afterSignOutUrl="/" />
        </nav>
      </div>
    </header>
  )
}
