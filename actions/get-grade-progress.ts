import { db } from '@/lib/db'

export interface SubjectProgressItem {
  courseId: string
  title: string
  term: number | null
  imageUrl: string | null
  totalChapters: number
  completedChapters: number
  percentage: number
}

export interface GradeProgressSummary {
  grade: number
  totalCourses: number
  totalChapters: number
  completedChapters: number
  percentage: number
  subjectProgress: SubjectProgressItem[]
}

export async function getGradeProgress(
  userId: string,
  grade: number,
  term?: number | null,
): Promise<GradeProgressSummary> {
  try {
    const courses = await db.course.findMany({
      where: {
        grade,
        isPublished: true,
        ...(term ? { term } : {}),
      },
      include: {
        chapters: {
          where: { isPublished: true },
          select: { id: true },
        },
      },
      orderBy: [{ term: 'asc' }, { title: 'asc' }],
    })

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

    let totalChapters = 0
    let completedChapters = 0

    const subjectProgress: SubjectProgressItem[] = courses.map((course) => {
      const chCount = course.chapters.length
      const doneCount = course.chapters.filter((ch) => completedSet.has(ch.id)).length
      totalChapters += chCount
      completedChapters += doneCount

      return {
        courseId: course.id,
        title: course.title,
        term: course.term,
        imageUrl: course.imageUrl,
        totalChapters: chCount,
        completedChapters: doneCount,
        percentage: chCount > 0 ? Math.round((doneCount / chCount) * 100) : 0,
      }
    })

    return {
      grade,
      totalCourses: courses.length,
      totalChapters,
      completedChapters,
      percentage: totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0,
      subjectProgress,
    }
  } catch (error) {
    console.error('[GET_GRADE_PROGRESS]', error)
    return {
      grade,
      totalCourses: 0,
      totalChapters: 0,
      completedChapters: 0,
      percentage: 0,
      subjectProgress: [],
    }
  }
}
