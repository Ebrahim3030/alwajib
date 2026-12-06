import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { isAdminUser } from '@/lib/admin'

const assignSchema = z.object({
  userId: z.string().min(1),
  courseIds: z.array(z.string().min(1)).min(1),
})

const deleteSchema = z.object({
  userId: z.string().min(1),
  courseId: z.string().min(1).optional(),
  revokeAll: z.boolean().optional(),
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
    const parsed = assignSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'بيانات التعيين غير صالحة' }, { status: 400 })
    }

    const { userId, courseIds } = parsed.data
    const uniqueIds = Array.from(new Set(courseIds))

    const [targetUser, validCourses] = await Promise.all([
      db.user.findUnique({ where: { id: userId }, select: { id: true, role: true } }),
      db.course.findMany({ where: { id: { in: uniqueIds } }, select: { id: true } }),
    ])

    if (!targetUser || validCourses.length === 0) {
      return NextResponse.json({ error: 'المستخدم أو المواد غير موجودة' }, { status: 404 })
    }

    await db.$transaction(async (tx) => {
      await tx.teacherAssignment.createMany({
        data: validCourses.map((c) => ({ userId: targetUser.id, courseId: c.id })),
        skipDuplicates: true,
      })

      await tx.teacherApplication.updateMany({
        where: {
          userId: targetUser.id,
          courseId: { in: validCourses.map((c) => c.id) },
          status: 'PENDING',
        },
        data: {
          status: 'APPROVED',
          reviewedBy: adminId,
          reviewedAt: new Date(),
        },
      })

      if (targetUser.role !== 'ADMIN') {
        await tx.user.update({
          where: { id: targetUser.id },
          data: { role: 'TEACHER' },
        })
      }
    })

    return NextResponse.json({ ok: true, assignedCount: validCourses.length })
  } catch (error) {
    console.error('[ADMIN_ASSIGNMENTS_POST]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { userId: adminId } = await auth()
    if (!adminId) {
      return new NextResponse('Unauthorized', { status: 401 })
    }
    if (!(await isAdminUser(adminId))) {
      return new NextResponse('Forbidden', { status: 403 })
    }

    const body = await req.json()
    const parsed = deleteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'بيانات الحذف غير صالحة' }, { status: 400 })
    }

    const { userId, courseId, revokeAll } = parsed.data
    const targetUser = await db.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    })

    if (!targetUser) {
      return new NextResponse('User not found', { status: 404 })
    }

    await db.$transaction(async (tx) => {
      if (revokeAll) {
        await tx.teacherAssignment.deleteMany({ where: { userId } })
      } else if (courseId) {
        await tx.teacherAssignment.deleteMany({ where: { userId, courseId } })
      }

      if (targetUser.role !== 'ADMIN') {
        const [remainingAssignments, remainingPending] = await Promise.all([
          tx.teacherAssignment.count({ where: { userId } }),
          tx.teacherApplication.count({ where: { userId, status: 'PENDING' } }),
        ])

        if (remainingAssignments === 0) {
          await tx.user.update({
            where: { id: userId },
            data: { role: remainingPending > 0 ? 'PENDING_TEACHER' : 'STUDENT' },
          })
        }
      }
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[ADMIN_ASSIGNMENTS_DELETE]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
