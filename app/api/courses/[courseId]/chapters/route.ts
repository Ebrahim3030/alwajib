import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

export async function POST(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const { courseId } = await params
    const { userId } = await auth()
    const { title } = await req.json()

    if (!userId || !(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    if (!title || typeof title !== 'string') {
      return new NextResponse('Title is required', { status: 400 })
    }

    const lastChapter = await db.chapter.findFirst({
      where: { courseId },
      orderBy: { position: 'desc' },
    })

    const newPosition = lastChapter ? lastChapter.position + 1 : 1

    const newChapter = await db.chapter.create({
      data: {
        title,
        courseId,
        position: newPosition,
        createdById: userId,
      },
    })

    return NextResponse.json(newChapter)
  } catch (error) {
    console.error('[CHAPTERS_POST]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
