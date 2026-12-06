import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

type AttachmentParams = {
  params: Promise<{ courseId: string }>
}

export async function POST(request: NextRequest, { params }: AttachmentParams) {
  try {
    const { courseId } = await params
    const { userId } = await auth()
    const { url, name } = await request.json()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    if (!url || typeof url !== 'string') {
      return new NextResponse('URL is required', { status: 400 })
    }

    const attachment = await db.attachment.create({
      data: {
        url,
        name: name || url.split('/').pop() || 'ملف مرفق',
        courseId,
      },
    })

    return NextResponse.json(attachment)
  } catch (error) {
    console.error('[COURSE_ID_ATTACHMENTS]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
