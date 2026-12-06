import { Prisma } from '@prisma/client'
import { db } from '@/lib/db'

type CourseWithProgressAndCategory = Prisma.CourseGetPayload<{
  include: { category: true; chapters: true }
}> & {
  progress: number
}

type DashboardCourses = {
  completedCourses: CourseWithProgressAndCategory[]
  coursesInProgress: CourseWithProgressAndCategory[]
}

export async function getDashboardCourses(userId: string): Promise<DashboardCourses> {
  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { grade: true, term: true },
    })

    const courses = (await db.course.findMany({
      where: {
        isPublished: true,
        ...(user?.grade ? { grade: user.grade } : {}),
        ...(user?.term ? { term: user.term } : {}),
      },
      include: {
        category: true,
        chapters: { where: { isPublished: true } },
      },
    })) as CourseWithProgressAndCategory[]

    const allChapterIds = courses.flatMap((c) => c.chapters.map((ch) => ch.id))
    const completedRows =
      allChapterIds.length > 0
        ? await db.userProgress.findMany({
            where: {
              userId,
              chapterId: { in: allChapterIds },
              isCompleted: true,
            },
            select: { chapterId: true },
          })
        : []

    const completedSet = new Set(completedRows.map((r) => r.chapterId))

    for (const course of courses) {
      if (course.chapters.length === 0) {
        course.progress = 0
      } else {
        const done = course.chapters.filter((ch) => completedSet.has(ch.id)).length
        course.progress = (done / course.chapters.length) * 100
      }
    }

    const completedCourses = courses.filter((course) => course.chapters.length > 0 && course.progress === 100)
    const coursesInProgress = courses.filter((course) => course.progress < 100)

    return {
      completedCourses,
      coursesInProgress,
    }
  } catch {
    return {
      completedCourses: [],
      coursesInProgress: [],
    }
  }
}
