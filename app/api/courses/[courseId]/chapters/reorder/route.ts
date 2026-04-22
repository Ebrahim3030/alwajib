import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher' // 👈 إضافة دالة التحقق

export async function PUT(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const resolvedParams = await params;
    const courseId = resolvedParams.courseId;
    
    // 1. جلب الهوية الحقيقية
    const { userId } = await auth();

    // 2. الجدار الأول: هل هو مسجل وهل هو معلم؟
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { list } = await req.json()
    
    // 3. الجدار الثاني: هل هو المالك الفعلي لهذه المادة؟
    const courseOwner = await db.course.findUnique({ 
      where: { 
        id: courseId, 
        createdById: userId 
      } 
    })

    if (!courseOwner) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 4. تحديث ترتيب الدروس بأمان
    for (const item of list) {
      await db.chapter.update({
        where: { id: item.id },
        data: { position: item.position },
      })
    }

    return new NextResponse('Success', { status: 200 })
  } catch (error) {
    console.log("[REORDER_CHAPTERS]", error); // 👈 تسجيل الخطأ
    return new NextResponse('Internal server error', { status: 500 })
  }
}