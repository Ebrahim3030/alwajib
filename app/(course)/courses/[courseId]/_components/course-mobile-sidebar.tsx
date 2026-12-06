import { Prisma } from '@prisma/client'
import { MenuIcon } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import CourseSidebar from './course-sidebar'

type CourseMobileSidebarProps = {
  course: Prisma.CourseGetPayload<{ include: { chapters: { include: { userProgress: true } } } }>
  progressCount: number
  isSignedIn: boolean
  canManage: boolean
}

export default function CourseMobileSidebar({
  course,
  progressCount,
  isSignedIn,
  canManage,
}: CourseMobileSidebarProps) {
  return (
    <Sheet>
      <SheetTrigger
        className="p-2 rounded-xl transition hover:opacity-80 md:hidden"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)', color: 'var(--fg-1)' }}
      >
        <MenuIcon size={20} />
      </SheetTrigger>

      <SheetContent side="right" className="w-80 p-0 border-0" style={{ background: 'var(--bg-1)' }}>
        <CourseSidebar
          course={course}
          progressCount={progressCount}
          isSignedIn={isSignedIn}
          canManage={canManage}
        />
      </SheetContent>
    </Sheet>
  )
}
