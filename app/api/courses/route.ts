import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { isTeacherUser } from '@/lib/teacher'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const gradeParam = searchParams.get('grade')
    const termParam = searchParams.get('term')

    const grade = gradeParam ? parseInt(gradeParam, 10) : undefined
    const term = termParam ? parseInt(termParam, 10) : undefined

    const courses = await db.course.findMany({
      where: {
        isPublished: true,
        ...(grade && !Number.isNaN(grade) ? { grade } : {}),
        ...(term && !Number.isNaN(term) ? { term } : {}),
      },
      include: {
        category: true,
        _count: {
          select: { chapters: true },
        },
      },
      orderBy: [{ grade: 'asc' }, { term: 'asc' }, { title: 'asc' }],
    })

    return NextResponse.json(courses)
  } catch (error) {
    console.error('[COURSES_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user || !(await isTeacherUser(user.id))) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { title, grade, term, description, imageUrl, categoryId } = await request.json()
    if (!title || typeof title !== 'string') {
      return new NextResponse('Title is required', { status: 400 })
    }

    const course = await db.course.create({
      data: {
        title,
        grade: grade ? Number(grade) : user.grade,
        term: term ? Number(term) : user.term ?? 1,
        description: description ?? null,
        imageUrl: imageUrl ?? '/subjects/arabic.svg',
        categoryId: categoryId ?? null,
        createdById: user.id,
        teacherAssignments: {
          create: { userId: user.id },
        },
      },
    })

    return NextResponse.json(course)
  } catch (error) {
    console.error('[COURSES_POST]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
