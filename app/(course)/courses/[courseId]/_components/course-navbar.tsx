import Link from 'next/link'
import { Prisma } from '@prisma/client'
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { Home, LogIn, Settings } from 'lucide-react'
import CourseMobileSidebar from './course-mobile-sidebar'
import { ThemeToggle } from '@/components/theme-toggle'

type CourseNavbarProps = {
  course: Prisma.CourseGetPayload<{ include: { chapters: { include: { userProgress: true } } } }>
  progressCount: number
  isSignedIn: boolean
  canManage: boolean
}

export default function CourseNavbar({
  course,
  progressCount,
  isSignedIn,
  canManage,
}: CourseNavbarProps) {
  return (
    <div
      className="flex h-full items-center justify-between px-4 sm:px-6"
      style={{
        background: 'var(--bg-0)',
        borderBottom: '1px solid var(--bg-line)',
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <CourseMobileSidebar
          course={course}
          progressCount={progressCount}
          isSignedIn={isSignedIn}
          canManage={canManage}
        />
        <Link href="/" className="mj-btn mj-btn-outline mj-btn-sm">
          <Home size={14} />
          <span>الرئيسية</span>
        </Link>
        <span className="hidden sm:inline text-sm font-bold truncate" style={{ color: 'var(--fg-2)' }}>
          {course.title}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        {canManage && (
          <Link href={`/teacher/courses/${course.id}`} className="mj-btn mj-btn-outline mj-btn-sm hidden sm:inline-flex">
            <Settings size={14} /> إدارة المادة
          </Link>
        )}
        <ThemeToggle />
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <Link href="/sign-in" className="mj-btn mj-btn-primary mj-btn-sm">
            <LogIn size={14} /> دخول
          </Link>
        </SignedOut>
      </div>
    </div>
  )
}
