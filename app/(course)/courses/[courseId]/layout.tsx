import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import CourseNavbar from './_components/course-navbar'
import CourseSidebar from './_components/course-sidebar'
import { getProgress } from '@/actions/get-progress'
import { canManageCourse } from '@/lib/teacher'

type CourseLayoutProps = {
  children: React.ReactNode
  params: Promise<{ courseId: string }>
}

export default async function CourseLayout({ children, params }: CourseLayoutProps) {
  const { userId } = await auth()
  const { courseId } = await params

  const course = await db.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        where: { isPublished: true },
        include: {
          userProgress: {
            where: { userId: userId ?? 'guest' },
          },
          resources: {
            orderBy: { position: 'asc' },
          },
        },
        orderBy: { position: 'asc' },
      },
    },
  })

  if (!course) {
    return redirect('/')
  }

  const [progressCount, canManage] = await Promise.all([
    userId ? getProgress(userId, course.id) : Promise.resolve(0),
    canManageCourse(userId, course.id),
  ])

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-0)' }} dir="rtl">
      <div className="fixed inset-x-0 top-0 z-40 h-20 md:pr-80">
        <CourseNavbar
          course={course}
          progressCount={progressCount}
          isSignedIn={Boolean(userId)}
          canManage={canManage}
        />
      </div>

      <div className="fixed inset-y-0 right-0 z-40 hidden h-full w-80 flex-col md:flex">
        <CourseSidebar
          course={course}
          progressCount={progressCount}
          isSignedIn={Boolean(userId)}
          canManage={canManage}
        />
      </div>

      <main className="min-h-screen pt-20 md:pr-80">{children}</main>
    </div>
  )
}
