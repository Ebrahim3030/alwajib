import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher' // 👈 استدعاء دالة التحقق من المعلم

type Params = Promise<{ chapterId: string; courseId: string }>

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    // 1. فك المتغيرات
    const { chapterId, courseId } = await params;
    
    // 2. جلب الهوية الحقيقية
    const { userId } = await auth();

    // 3. جدار الحماية الأول (يجب أن يكون مسجلاً ومعلماً)
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 4. جدار الحماية الثاني (يجب أن يكون مالك المادة)
    const ownCourse = await db.course.findUnique({ 
      where: { 
        id: courseId, 
        createdById: userId 
      } 
    })
    
    if (!ownCourse) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.findUnique({ 
      where: { id: chapterId, courseId } 
    })
    
    const muxData = await db.muxData.findUnique({ 
      where: { chapterId } 
    })

    // التحقق من اكتمال المتطلبات قبل النشر (المنطق السليم لمنع نشر درس فارغ)
    if (![chapter, muxData, chapter?.title, chapter?.description, chapter?.videoUrl].every(Boolean)) {
      return new NextResponse('Missing required fields', { status: 400 })
    }

    const publishedChapter = await db.chapter.update({
      where: { id: chapterId, courseId },
      data: { isPublished: true },
    })

    return NextResponse.json(publishedChapter)
  } catch (error) {
    console.log("[CHAPTER_PUBLISH]", error); // 👈 تسجيل الخطأ للمتابعة
    return new NextResponse('Internal server error', { status: 500 })
  }
}