import { db } from '@/lib/db'

export async function getProgress(userId: string, courseId: string): Promise<number> {
  try {
    const publishedChapters = await db.chapter.findMany({
      where: { courseId, isPublished: true },
      select: { id: true },
    })

    if (publishedChapters.length === 0) {
      return 0
    }

    const publishedChapterIds = publishedChapters.map((chapter) => chapter.id)

    const validCompletedChapters = await db.userProgress.count({
      where: { userId, chapterId: { in: publishedChapterIds }, isCompleted: true },
    })

    return (validCompletedChapters / publishedChapterIds.length) * 100
  } catch {
    return 0
  }
}
