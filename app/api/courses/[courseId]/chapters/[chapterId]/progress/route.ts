import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'

type Progress = Promise<{
  courseId: string
  chapterId: string
}>

export async function PUT(req: NextRequest, { params }: { params: Progress }) {
  try {
    const { chapterId } = await params
    const user = await getOrCreateCurrentUser()
    const { isCompleted } = await req.json()

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const userProgress = await db.userProgress.upsert({
      where: { userId_chapterId: { userId: user.id, chapterId } },
      update: { isCompleted: Boolean(isCompleted) },
      create: { userId: user.id, chapterId, isCompleted: Boolean(isCompleted) },
    })

    return NextResponse.json(userProgress)
  } catch (error) {
    console.error('[CHAPTER_PROGRESS_PUT]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
