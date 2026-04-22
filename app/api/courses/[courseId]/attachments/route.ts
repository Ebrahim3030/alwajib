import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher'

// قمت بتنظيف النوع ليحتوي على courseId فقط لأن هذا مسار إضافة (POST) وليس حذف
type AttachmentParams = {
  params: Promise<{
    courseId: string
  }>
}

export async function POST(request: NextRequest, { params }: AttachmentParams) {
  try {
    // 1. فك المتغيرات
    const resolvedParams = await params;
    const courseId = resolvedParams.courseId;

    // 2. جلب الهوية الحقيقية
    const { userId } = await auth();
    const { url } = await request.json();

    // 3. جدار الحماية الأول (منع الزوار والطلاب)
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 4. جدار الحماية الثاني (التأكد من ملكية المادة)
    const courseOwner = await db.course.findUnique({
      where: {
        id: courseId,
        createdById: userId,
      },
    });

    if (!courseOwner) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 5. حفظ المرفق في قاعدة البيانات
    const attachment = await db.attachment.create({
      data: {
        url,
        // أضفنا fallback هنا تحسباً لأي خطأ في قراءة اسم الملف
        name: url.split('/').pop() || "ملف_مرفق", 
        courseId,
      },
    });

    return NextResponse.json(attachment);
  } catch (error) {
    console.log("[COURSE_ID_ATTACHMENTS]", error); // طباعة الخطأ في السيرفر للمتابعة
    return new NextResponse('Internal server error', { status: 500 });
  }
}