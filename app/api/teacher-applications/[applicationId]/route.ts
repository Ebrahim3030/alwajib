import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'

type Params = Promise<{ applicationId: string }>

export async function DELETE(_req: NextRequest, { params }: { params: Params }) {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { applicationId } = await params

    const existing = await db.teacherApplication.findUnique({
      where: { id: applicationId },
    })

    if (!existing || existing.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 })
    }

    if (existing.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'لا يمكن إلغاء طلب تمت مراجعته بالفعل' },
        { status: 400 },
      )
    }

    await db.$transaction(async (tx) => {
      await tx.teacherApplication.delete({
        where: { id: applicationId },
      })

      const [remainingPending, remainingAssignments] = await Promise.all([
        tx.teacherApplication.count({
          where: { userId: user.id, status: 'PENDING' },
        }),
        tx.teacherAssignment.count({
          where: { userId: user.id },
        }),
      ])

      if (user.role === 'PENDING_TEACHER' && remainingPending === 0 && remainingAssignments === 0) {
        await tx.user.update({
          where: { id: user.id },
          data: { role: 'STUDENT' },
        })
      }
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[TEACHER_APPLICATION_DELETE]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
