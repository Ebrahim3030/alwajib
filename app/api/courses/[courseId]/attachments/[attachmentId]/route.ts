import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher'

type AttachmentParams = {
  params: Promise<{
    courseId: string
    attachmentId: string
  }>
}

export async function DELETE(request: NextRequest, { params }: AttachmentParams) {
  try {
    // 1. فك المتغيرات (رقم المادة ورقم المرفق)
    const resolvedParams = await params;
    const { courseId, attachmentId } = resolvedParams;
    
    // 2. جلب الهوية الحقيقية
    const { userId } = await auth();

    // 3. جدار الحماية الأول (يجب أن يكون معلماً ومسجل الدخول)
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 4. جدار الحماية الثاني (يجب أن يكون هو المالك الحقيقي لهذه المادة)
    const courseOwner = await db.course.findUnique({ 
      where: { 
        id: courseId, 
        createdById: userId 
      } 
    });

    if (!courseOwner) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // 5. الحذف بأمان
    const attachment = await db.attachment.delete({ 
      where: { 
        courseId: courseId, 
        id: attachmentId 
      } 
    });

    return NextResponse.json(attachment);
  } catch (error) {
    // تسجيل الخطأ لتسهيل الصيانة
    console.log('[ATTACHMENT_DELETE]', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}