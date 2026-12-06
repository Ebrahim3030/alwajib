import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'

const profileSchema = z.object({
  grade: z.number().int().min(1).max(12),
  term: z.number().int().min(1).max(2).optional(),
})

export async function GET() {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }
    return NextResponse.json(user)
  } catch (error) {
    console.error('[PROFILE_GET]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getOrCreateCurrentUser()
    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const parsed = profileSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'بيانات الصف الدراسي غير صالحة' }, { status: 400 })
    }

    const { grade, term } = parsed.data

    const updated = await db.user.update({
      where: { id: user.id },
      data: {
        grade,
        term: term ?? 1,
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('[PROFILE_PATCH]', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
