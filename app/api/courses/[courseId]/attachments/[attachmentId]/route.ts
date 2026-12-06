import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

type AttachmentParams = {
  params: Promise<{ courseId: string; attachmentId: string }>
}

export async function DELETE(request: NextRequest, { params }: AttachmentParams) {
  try {
    const { courseId, attachmentId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const attachment = await db.attachment.delete({
      where: {
        courseId,
        id: attachmentId,
      },
    })

    return NextResponse.json(attachment)
  } catch (error) {
    console.error('[ATTACHMENT_DELETE]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
