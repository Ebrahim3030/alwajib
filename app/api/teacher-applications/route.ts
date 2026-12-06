import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'

const applySchema = z.object({
  courseIds: z.array(z.string().min(1)).min(1, 'يرجى اختيار مادة واحدة على الأقل').max(30),
  note: z.string().max(1000).optional(),
})

export async function GET() {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    return NextResponse.json({
      applications: user.teacherApplications,
      assignments: user.teacherAssignments,
    })
  } catch (error) {
    console.error('[TEACHER_APPLICATIONS_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const parsed = applySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'بيانات الطلب غير صالحة' },
        { status: 400 },
      )
    }

    const uniqueCourseIds = Array.from(new Set(parsed.data.courseIds))
    const note = parsed.data.note?.trim() || null

    const validCourses = await db.course.findMany({
      where: { id: { in: uniqueCourseIds }, isPublished: true },
      select: { id: true },
    })

    if (validCourses.length === 0) {
      return NextResponse.json({ error: 'لم يتم العثور على المواد المختارة' }, { status: 400 })
    }

    const alreadyAssigned = new Set(user.teacherAssignments.map((a) => a.courseId))
    const targetCourseIds = validCourses
      .map((c) => c.id)
      .filter((id) => !alreadyAssigned.has(id))

    if (targetCourseIds.length === 0) {
      return NextResponse.json(
        { error: 'أنت معتمد بالفعل لجميع المواد المختارة' },
        { status: 400 },
      )
    }

    const createdApplications = await db.$transaction(async (tx) => {
      const results = []
      for (const courseId of targetCourseIds) {
        const app = await tx.teacherApplication.upsert({
          where: {
            userId_courseId: {
              userId: user.id,
              courseId,
            },
          },
          create: {
            userId: user.id,
            courseId,
            status: 'PENDING',
            note,
          },
          update: {
            status: 'PENDING',
            note,
            adminNote: null,
            reviewedBy: null,
            reviewedAt: null,
          },
          include: {
            course: true,
          },
        })
        results.push(app)
      }

      if (user.role === 'STUDENT') {
        await tx.user.update({
          where: { id: user.id },
          data: { role: 'PENDING_TEACHER' },
        })
      }

      return results
    })

    return NextResponse.json({ applications: createdApplications })
  } catch (error) {
    console.error('[TEACHER_APPLICATIONS_POST]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
