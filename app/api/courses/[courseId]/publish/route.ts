import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const { courseId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const course = await db.course.findUnique({
      where: { id: courseId },
    })

    if (!course) {
      return new NextResponse('Not Found', { status: 404 })
    }

    if (!course.title) {
      return new NextResponse('Missing required fields', { status: 400 })
    }

    const publishedCourse = await db.course.update({
      where: { id: courseId },
      data: { isPublished: true },
    })

    return NextResponse.json(publishedCourse)
  } catch (error) {
    console.error('[COURSE_PUBLISH]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
