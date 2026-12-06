import { db } from '@/lib/db'
import { getTeacherCourses } from '@/lib/teacher'

export async function getAnalytics(userId: string) {
  try {
    const courses = await getTeacherCourses(userId)

    const courseIds = courses.map((c) => c.id)
    const totalCourses = courses.length
    const totalChapters = courses.reduce((sum, c) => sum + c.chapters.length, 0)
    const publishedChapters = courses.reduce(
      (sum, c) => sum + c.chapters.filter((ch) => ch.isPublished).length,
      0,
    )
    const totalResources = courses.reduce(
      (sum, c) => sum + c.chapters.reduce((rSum, ch) => rSum + ch.resources.length, 0),
      0,
    )

    const chapterToCourse = new Map<string, string>()
    for (const c of courses) {
      for (const ch of c.chapters) {
        chapterToCourse.set(ch.id, `${c.title}${c.term ? ` (ف${c.term})` : ''}`)
      }
    }

    const completions =
      courseIds.length > 0
        ? await db.userProgress.findMany({
            where: {
              isCompleted: true,
              chapter: { courseId: { in: courseIds } },
            },
            select: { chapterId: true },
          })
        : []

    const grouped: Record<string, number> = {}
    for (const c of courses) {
      const label = `${c.title}${c.term ? ` (ف${c.term})` : ''}`
      if (!(label in grouped)) grouped[label] = 0
    }
    for (const item of completions) {
      const label = chapterToCourse.get(item.chapterId)
      if (label) {
        grouped[label] = (grouped[label] || 0) + 1
      }
    }

    const data = Object.entries(grouped).map(([name, total]) => ({
      name,
      total,
    }))

    return {
      data,
      totalCourses,
      totalChapters,
      publishedChapters,
      totalResources,
      totalCompletions: completions.length,
    }
  } catch {
    return {
      data: [],
      totalCourses: 0,
      totalChapters: 0,
      publishedChapters: 0,
      totalResources: 0,
      totalCompletions: 0,
    }
  }
}
