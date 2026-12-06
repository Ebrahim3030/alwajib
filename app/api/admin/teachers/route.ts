import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import { isAdminUser } from '@/lib/admin'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 })
    }
    if (!(await isAdminUser(userId))) {
      return new NextResponse('Forbidden', { status: 403 })
    }

    const [applications, teachers] = await Promise.all([
      db.teacherApplication.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              imageUrl: true,
              role: true,
            },
          },
          course: {
            select: {
              id: true,
              title: true,
              grade: true,
              term: true,
              imageUrl: true,
            },
          },
        },
        orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
      }),
      db.user.findMany({
        where: {
          OR: [
            { role: 'TEACHER' },
            { teacherAssignments: { some: {} } },
          ],
        },
        select: {
          id: true,
          name: true,
          email: true,
          imageUrl: true,
          role: true,
          teacherAssignments: {
            include: {
              course: {
                select: {
                  id: true,
                  title: true,
                  grade: true,
                  term: true,
                  imageUrl: true,
                },
              },
            },
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { updatedAt: 'desc' },
      }),
    ])

    const pendingCount = applications.filter((a) => a.status === 'PENDING').length
    const totalAssignmentsCount = teachers.reduce((sum, t) => sum + t.teacherAssignments.length, 0)

    return NextResponse.json({
      applications,
      teachers,
      stats: {
        pendingCount,
        approvedTeachersCount: teachers.length,
        totalAssignmentsCount,
      },
    })
  } catch (error) {
    console.error('[ADMIN_TEACHERS_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
