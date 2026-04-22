import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher'

export async function POST(request: NextRequest) {
  try {
    // 1. جلب هوية المستخدم الذي أرسل الطلب
    const { userId } = await auth();
    const { title } = await request.json();

    // 2. حماية مزدوجة 🛑: يجب أن يكون مسجلاً الدخول + يجب أن يكون حساب "معلم"
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 3. إنشاء المادة في قاعدة البيانات
    const course = await db.course.create({
      data: {
        title,
        createdById: userId,
      },
    });

    return NextResponse.json(course);
  } catch (error) {
    // من الجيد دائماً طباعة الخطأ في الـ API لتسهيل اكتشاف المشاكل لاحقاً
    // console.log("[COURSES_POST]", error); 
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}