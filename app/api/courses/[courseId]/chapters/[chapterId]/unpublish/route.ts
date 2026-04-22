import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher' // 👈 استدعاء دالة المعلم

type Params = Promise<{ chapterId: string; courseId: string }>

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    const resolvedParams = await params;
    
    // 1. جلب الهوية الحقيقية
    const { userId } = await auth();
    
    // 2. الجدار الأول: التحقق من الدخول وصلاحية المعلم
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 3. الجدار الثاني: التحقق من ملكية المادة
    const ownCourse = await db.course.findUnique({ 
      where: { 
        id: resolvedParams.courseId, 
        createdById: userId 
      } 
    })
    
    if (!ownCourse) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 4. تنفيذ إلغاء النشر للدرس
    const unpublishedChapter = await db.chapter.update({
      where: { 
        id: resolvedParams.chapterId, 
        courseId: resolvedParams.courseId 
      },
      data: { isPublished: false },
    })

    // 5. المنطق الذكي: إخفاء المادة بالكامل إذا لم يتبقَ بها دروس منشورة
    const publishedChapters = await db.chapter.count({
      where: { 
        courseId: resolvedParams.courseId, 
        isPublished: true 
      },
    })
    
    if (!publishedChapters) {
      await db.course.update({ 
        where: { id: resolvedParams.courseId }, 
        data: { isPublished: false } 
      })
    }

    return NextResponse.json(unpublishedChapter)
  } catch (error) {
    console.log("[CHAPTER_UNPUBLISH]", error); // 👈 تسجيل الخطأ للمتابعة
    return new NextResponse('Internal server error', { status: 500 })
  }
}