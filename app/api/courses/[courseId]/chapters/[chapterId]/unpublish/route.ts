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

    const unpublishedChapter = await db.chapter.update({
      where: { id: chapterId, courseId },
      data: { isPublished: false },
    })

    return NextResponse.json(unpublishedChapter)
  } catch (error) {
    console.error('[CHAPTER_UNPUBLISH]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
