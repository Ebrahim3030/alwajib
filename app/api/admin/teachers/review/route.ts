import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { isAdminUser } from '@/lib/admin'

const reviewSchema = z.object({
  applicationIds: z.array(z.string().min(1)).min(1),
  decision: z.enum(['APPROVED', 'REJECTED']),
  adminNote: z.string().max(500).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const { userId: adminId } = await auth()
    if (!adminId) {
      return new NextResponse('Unauthorized', { status: 401 })
    }
    if (!(await isAdminUser(adminId))) {
      return new NextResponse('Forbidden', { status: 403 })
    }

    const body = await req.json()
    const parsed = reviewSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'بيانات المراجعة غير صالحة' }, { status: 400 })
    }

    const { applicationIds, decision, adminNote } = parsed.data
    const cleanNote = adminNote?.trim() || null

    const applications = await db.teacherApplication.findMany({
      where: { id: { in: applicationIds } },
      include: {
        user: { select: { id: true, role: true } },
      },
    })

    if (applications.length === 0) {
      return NextResponse.json({ error: 'لم يتم العثور على الطلبات المحددة' }, { status: 404 })
    }

    await db.$transaction(async (tx) => {
      await tx.teacherApplication.updateMany({
        where: { id: { in: applications.map((a) => a.id) } },
        data: {
          status: decision,
          adminNote: cleanNote,
          reviewedBy: adminId,
          reviewedAt: new Date(),
        },
      })

      const affectedUserIds = Array.from(new Set(applications.map((a) => a.userId)))

      if (decision === 'APPROVED') {
        await tx.teacherAssignment.createMany({
          data: applications.map((app) => ({
            userId: app.userId,
            courseId: app.courseId,
          })),
          skipDuplicates: true,
        })

        for (const uid of affectedUserIds) {
          const currentRole = applications.find((a) => a.userId === uid)?.user.role
          if (currentRole !== 'ADMIN') {
            await tx.user.update({
              where: { id: uid },
              data: { role: 'TEACHER' },
            })
          }
        }
      } else {
        for (const uid of affectedUserIds) {
          const currentRole = applications.find((a) => a.userId === uid)?.user.role
          if (currentRole === 'ADMIN') continue

          const [assignmentsCount, pendingCount] = await Promise.all([
            tx.teacherAssignment.count({ where: { userId: uid } }),
            tx.teacherApplication.count({ where: { userId: uid, status: 'PENDING' } }),
          ])

          if (assignmentsCount === 0 && pendingCount === 0) {
            await tx.user.update({
              where: { id: uid },
              data: { role: 'STUDENT' },
            })
          }
        }
      }
    })

    return NextResponse.json({ ok: true, count: applications.length, decision })
  } catch (error) {
    console.error('[ADMIN_TEACHERS_REVIEW_POST]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
