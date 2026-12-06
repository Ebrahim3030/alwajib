import { db } from '@/lib/db'
import { isAdminUser } from '@/lib/admin'

export function isTeacher(userId?: string | null) {
  return Boolean(userId && process.env.NEXT_PUBLIC_TEACHER_ID && userId === process.env.NEXT_PUBLIC_TEACHER_ID)
}

export async function isTeacherUser(userId?: string | null): Promise<boolean> {
  if (!userId) return false
  if (await isAdminUser(userId)) return true

  const user = await db.user.findUnique({
    where: { id: userId },
    select: { role: true },
  })

  return user?.role === 'TEACHER'
}

export async function canManageCourse(userId?: string | null, courseId?: string): Promise<boolean> {
  if (!userId || !courseId) return false
  if (await isAdminUser(userId)) return true

  const user = await db.user.findUnique({
    where: { id: userId },
    select: { role: true },
  })

  if (user?.role !== 'TEACHER') return false

  const course = await db.course.findFirst({
    where: {
      id: courseId,
      OR: [
        { createdById: userId },
        { teacherAssignments: { some: { userId } } },
      ],
    },
    select: { id: true },
  })

  return Boolean(course)
}

export async function getTeacherCourses(userId: string) {
  const isAdmin = await isAdminUser(userId)

  const whereClause = isAdmin
    ? {}
    : {
        OR: [
          { teacherAssignments: { some: { userId } } },
          { createdById: userId },
        ],
      }

  return db.course.findMany({
    where: whereClause,
    include: {
      category: true,
      chapters: {
        orderBy: { position: 'asc' },
        include: { resources: true },
      },
    },
    orderBy: [{ grade: 'asc' }, { term: 'asc' }, { title: 'asc' }],
  })
}
