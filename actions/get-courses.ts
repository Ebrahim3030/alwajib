import { Category, Course } from '@prisma/client'
import { db } from '@/lib/db'

export type CourseWithProgressAndCategory = Course & {
  category: Category | null
  chapters: { id: string }[]
  progress: number | null
}

type GetCoursesArgs = {
  userId: string | null
  title?: string
  categoryId?: string
  grade?: number
  term?: number
}

export async function getCourses({
  userId,
  title,
  categoryId,
  grade,
  term,
}: GetCoursesArgs): Promise<CourseWithProgressAndCategory[]> {
  try {
    const courses = await db.course.findMany({
      where: {
        isPublished: true,
        ...(title ? { title: { contains: title, mode: 'insensitive' } } : {}),
        ...(categoryId ? { categoryId } : {}),
        ...(grade ? { grade } : {}),
        ...(term ? { term } : {}),
      },
      include: {
        category: true,
        chapters: {
          where: { isPublished: true },
          select: { id: true },
        },
      },
      orderBy: [{ grade: 'asc' }, { term: 'asc' }, { title: 'asc' }],
    })

    if (!userId) {
      return courses.map((course) => ({ ...course, progress: null }))
    }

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

    return courses.map((course) => {
      if (course.chapters.length === 0) {
        return { ...course, progress: 0 }
      }
      const done = course.chapters.filter((ch) => completedSet.has(ch.id)).length
      return {
        ...course,
        progress: (done / course.chapters.length) * 100,
      }
    })
  } catch (error) {
    console.log('[GET_COURSES_ERROR]', error)
    return []
  }
}
