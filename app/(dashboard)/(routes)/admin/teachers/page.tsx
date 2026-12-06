import { notFound, redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { db } from '@/lib/db'
import { isAdminUser } from '@/lib/admin'
import { AdminTeachersClient } from './_components/admin-teachers-client'

export default async function AdminTeachersPage() {
  const { userId } = await auth()
  if (!userId) {
    redirect('/sign-in')
  }
  if (!(await isAdminUser(userId))) {
    notFound()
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

  const serializedApplications = applications.map((a) => ({
    id: a.id,
    userId: a.userId,
    courseId: a.courseId,
    status: a.status,
    note: a.note,
    adminNote: a.adminNote,
    createdAt: a.createdAt.toISOString(),
    reviewedAt: a.reviewedAt ? a.reviewedAt.toISOString() : null,
    user: a.user,
    course: a.course,
  }))

  const serializedTeachers = teachers.map((t) => ({
    id: t.id,
    name: t.name,
    email: t.email,
    imageUrl: t.imageUrl,
    role: t.role,
    assignments: t.teacherAssignments.map((a) => ({
      id: a.id,
      courseId: a.courseId,
      course: a.course,
    })),
  }))

  return (
    <AdminTeachersClient
      applications={serializedApplications}
      teachers={serializedTeachers}
    />
  )
}
