import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import Mux from '@mux/mux-node'
import { db } from '@/lib/db'
import { isTeacher } from '@/lib/teacher' // 👈 أضفنا استدعاء دالة التحقق من المعلم

type Params = Promise<{ chapterId: string; courseId: string }>

const { Video } = new Mux(process.env.MUX_TOKEN_ID!, process.env.MUX_TOKEN_SECRET!)

export async function PATCH(req: NextRequest, { params }: { params: Params }) {
  try {
    const resolvedParams = await params;
    
    // 1. جلب الهوية الحقيقية بدلاً من النص الثابت
    const { userId } = await auth();
    
    // eslint-disable-next-line
    const { isPublished, ...values } = await req.json()

    // 2. جدار الحماية الأول (منع أي شخص ليس معلماً)
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 3. جدار الحماية الثاني (التأكد من ملكية المادة)
    const ownCourse = await db.course.findUnique({ 
      where: { 
        id: resolvedParams.courseId, 
        createdById: userId 
      } 
    });

    if (!ownCourse) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.update({ 
      where: { id: resolvedParams.chapterId }, 
      data: { ...values } 
    });

    if (values.videoUrl) {
      /** Cleaning up existing data */
      const existingMuxData = await db.muxData.findFirst({ where: { chapterId: resolvedParams.chapterId } })
      if (existingMuxData) {
        await Video.Assets.del(existingMuxData.assetId)
        await db.muxData.delete({ where: { id: existingMuxData.id } })
      }

      const asset = await Video.Assets.create({
        input: values.videoUrl,
        playback_policy: 'public',
        test: false,
      })

      await db.muxData.create({
        data: {
          chapterId: resolvedParams.chapterId,
          assetId: asset.id,
          playbackId: asset.playback_ids?.[0]?.id,
        },
      })
    }

    return NextResponse.json(chapter)
  } catch (error) {
    console.log("[CHAPTER_ID_PATCH]", error); // 👈 أضفنا طباعة الخطأ لتسهيل التتبع
    return new NextResponse('Internal server error', { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  try {
    const resolvedParams = await params;
    
    // 1. جلب الهوية الحقيقية
    const { userId } = await auth();

    // 2. جدار الحماية الأول
    if (!userId || !isTeacher(userId)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    // 3. جدار الحماية الثاني
    const ownCourse = await db.course.findUnique({ 
      where: { id: resolvedParams.courseId, createdById: userId } 
    });

    if (!ownCourse) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const chapter = await db.chapter.findUnique({
      where: { id: resolvedParams.chapterId, courseId: resolvedParams.courseId },
    })
    
    if (!chapter) {
      return new NextResponse('Chapter not found', { status: 404 })
    }

    // تنظيف فيديو Mux قبل حذف الدرس
    if (chapter.videoUrl) {
      const existingMuxData = await db.muxData.findFirst({ where: { chapterId: resolvedParams.chapterId } })

      if (existingMuxData) {
        await Video.Assets.del(existingMuxData.assetId)
        await db.muxData.delete({ where: { id: existingMuxData.id } })
      }
    }

    const deletedChapter = await db.chapter.delete({ where: { id: resolvedParams.chapterId } })

    // إذا كان هذا هو الدرس الوحيد المنشور، وقمنا بحذفه، يجب إخفاء المادة كاملة
    const publishedChaptersInCourse = await db.chapter.count({
      where: { courseId: resolvedParams.courseId, isPublished: true },
    })

    if (!publishedChaptersInCourse) {
      await db.course.update({ where: { id: resolvedParams.courseId }, data: { isPublished: false } })
    }

    return NextResponse.json(deletedChapter)
  } catch (error) {
    console.log("[CHAPTER_ID_DELETE]", error); // 👈 أضفنا طباعة الخطأ
    return new NextResponse('Internal server error', { status: 500 })
  }
}