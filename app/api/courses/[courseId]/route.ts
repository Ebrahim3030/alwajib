import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'
import { getMuxVideoClient } from '@/lib/mux'

export async function PATCH(req: Request, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const { userId } = await auth()
    const { courseId } = await params
    const values = await req.json()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const course = await db.course.update({
      where: { id: courseId },
      data: {
        ...(values?.title !== undefined ? { title: values.title } : {}),
        ...(values?.description !== undefined ? { description: values.description } : {}),
        ...(values?.imageUrl !== undefined ? { imageUrl: values.imageUrl } : {}),
        ...(values?.categoryId !== undefined ? { categoryId: values.categoryId } : {}),
      },
    })

    return NextResponse.json(course)
  } catch (error) {
    console.error('[COURSE_PATCH]', error)
    return new NextResponse('Internal Error', { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const { courseId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const course = await db.course.findUnique({
      where: { id: courseId },
      include: {
        chapters: { include: { muxData: true } },
      },
    })

    if (!course) {
      return new NextResponse('Not found', { status: 404 })
    }

    const videoClient = getMuxVideoClient()
    if (videoClient) {
      for (const chapter of course.chapters) {
        if (chapter.muxData) {
          await videoClient.Assets.del(chapter.muxData.assetId).catch(() => {})
        }
      }
    }

    const deletedCourse = await db.course.delete({ where: { id: courseId } })
    return NextResponse.json(deletedCourse)
  } catch (error) {
    console.error('[COURSE_DELETE]', error)
    return new NextResponse('Internal server exception', { status: 500 })
  }
}
