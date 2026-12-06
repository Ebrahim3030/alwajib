import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { canManageCourse } from '@/lib/teacher'

const resourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().min(1),
  type: z.enum(['PDF', 'VIDEO', 'FILE', 'LINK']),
  description: z.string().optional(),
})

type Params = Promise<{ courseId: string; chapterId: string }>

export async function POST(req: NextRequest, { params }: { params: Params }) {
  try {
    const { courseId, chapterId } = await params
    const { userId } = await auth()

    if (!(await canManageCourse(userId, courseId))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const parsed = resourceSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'بيانات غير مكتملة' }, { status: 400 })
    }

    const lastResource = await db.chapterResource.findFirst({
      where: { chapterId },
      orderBy: { position: 'desc' },
    })

    const resource = await db.chapterResource.create({
      data: {
        chapterId,
        title: parsed.data.title,
        url: parsed.data.url,
        type: parsed.data.type,
        description: parsed.data.description ?? null,
        position: lastResource ? lastResource.position + 1 : 1,
      },
    })

    return NextResponse.json(resource)
  } catch (error) {
    console.error('[CHAPTER_RESOURCES_POST]', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
