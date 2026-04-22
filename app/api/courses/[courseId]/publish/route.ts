import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher' // 👈 لا تنسَ استدعاء حارس البوابة

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  try {
    const resolvedParams = await params;
    
    // 1. جلب الهوية الحقيقية
    const { userId } = await auth();
    
    // 2. الجدار الأول: التحقق من الدخول وصلاحية "المعلم"
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 3. الجدار الثاني: جلب المادة والتأكد من الملكية
    const course = await db.course.findUnique({
      where: { 
        id: resolvedParams.courseId, 
        createdById: userId // تأكيد الملكية
      },
      include: { 
        chapters: { 
          include: { muxData: true } 
        } 
      },
    })

    if (!course) {
      return new NextResponse('Not Found', { status: 404 })
    }

    /** Should have a published chapter */
    const hasPublishedChapter = course.chapters.some((chapter) => chapter.isPublished)

    // التأكد من اكتمال كل الشروط قبل السماح بالنشر
    if (!course.title || !course.description || !course.imageUrl || !course.categoryId || !hasPublishedChapter) {
      return new NextResponse('Missing required fields', { status: 400 })
    }

    // 4. تنفيذ النشر بأمان
    const publishedCourse = await db.course.update({
      where: { id: resolvedParams.courseId },
      data: { isPublished: true },
    })

    return NextResponse.json(publishedCourse)
  } catch (error) {
    console.log("[COURSE_PUBLISH]", error); // 👈 تسجيل الخطأ لتسهيل تتبع أي مشكلة لاحقاً
    return new NextResponse('Internal server error', { status: 500 })
  }
}