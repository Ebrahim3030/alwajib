import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

type Params = Promise<{ chapterId: string; courseId: string }>

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    const { chapterId, courseId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.findUnique({
      where: { id: chapterId, courseId },
      include: { resources: true },
    })

    if (!chapter) {
      return new NextResponse('Chapter not found', { status: 404 })
    }

    const hasContent = Boolean(
      chapter.description || chapter.resources.length > 0 || chapter.videoUrl || chapter.pdfUrl,
    )

    if (!chapter.title || !hasContent) {
      return new NextResponse('Missing required fields', { status: 400 })
    }

    const publishedChapter = await db.chapter.update({
      where: { id: chapterId, courseId },
      data: { isPublished: true },
    })

    return NextResponse.json(publishedChapter)
  } catch (error) {
    console.error('[CHAPTER_PUBLISH]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
