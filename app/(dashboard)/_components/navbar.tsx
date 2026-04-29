'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { Menu, X } from 'lucide-react'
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
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const close = () => setMenuOpen(false)

  return (
    <header className="mj-header">
      <div className="mj-container mj-header-row">
        <Link href="/" className="mj-logo-link" onClick={close}>
          <LogoMark size={38} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span className="mj-logo-text">الواجب</span>
            <span className="mj-logo-sub">alwajeb.net</span>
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
          <ThemeToggle />
          <UserButton afterSignOutUrl="/" />
        </nav>

        {/* Mobile right-side controls */}
        <div className="mj-nav-mobile-controls">
          <ThemeToggle />
          <UserButton afterSignOutUrl="/" />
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
        </div>
      )}
    </header>
  )
}
