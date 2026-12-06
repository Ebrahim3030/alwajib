import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

type Params = Promise<{ courseId: string; chapterId: string; resourceId: string }>

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    const { courseId, chapterId, resourceId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const updated = await db.chapterResource.update({
      where: { id: resourceId, chapterId },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.url !== undefined ? { url: body.url } : {}),
        ...(body.type !== undefined ? { type: body.type } : {}),
        ...(body.description !== undefined ? { description: body.description } : {}),
        ...(body.position !== undefined ? { position: body.position } : {}),
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('[CHAPTER_RESOURCE_PATCH]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  try {
    const { courseId, chapterId, resourceId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const deleted = await db.chapterResource.delete({
      where: { id: resourceId, chapterId },
    })

    return NextResponse.json(deleted)
  } catch (error) {
    console.error('[CHAPTER_RESOURCE_DELETE]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
