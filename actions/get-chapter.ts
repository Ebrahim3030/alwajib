import { db } from '@/lib/db'

type GetChapterArgs = {
  userId: string | null
  courseId: string
  chapterId: string
}

export async function getChapter({ userId, courseId, chapterId }: GetChapterArgs) {
  try {
    const course = await db.course.findUnique({
      where: { id: courseId, isPublished: true },
      select: {
        id: true,
        title: true,
        grade: true,
        term: true,
        imageUrl: true,
        category: { select: { name: true } },
      },
    })

    const chapter = await db.chapter.findUnique({
      where: { id: chapterId, courseId, isPublished: true },
      include: {
        muxData: true,
        resources: {
          orderBy: { position: 'asc' },
        },
      },
    })

    if (!chapter || !course) {
      return {
        chapter: null,
        course: null,
        attachments: [],
        nextChapter: null,
        prevChapter: null,
        userProgress: null,
      }
    }

    const [attachments, nextChapter, prevChapter, userProgress] = await Promise.all([
      db.attachment.findMany({
        where: { courseId },
        orderBy: { createdAt: 'desc' },
      }),
      db.chapter.findFirst({
        where: { courseId, isPublished: true, position: { gt: chapter.position } },
        orderBy: { position: 'asc' },
      }),
      db.chapter.findFirst({
        where: { courseId, isPublished: true, position: { lt: chapter.position } },
        orderBy: { position: 'desc' },
      }),
      userId
        ? db.userProgress.findUnique({
            where: { userId_chapterId: { userId, chapterId } },
          })
        : Promise.resolve(null),
    ])

    return {
      chapter,
      course,
      attachments,
      nextChapter,
      prevChapter,
      userProgress,
    }
  } catch (error) {
    console.error('[GET_CHAPTER_ERROR]', error)
    return {
      chapter: null,
      course: null,
      attachments: [],
      nextChapter: null,
      prevChapter: null,
      userProgress: null,
    }
  }
}
