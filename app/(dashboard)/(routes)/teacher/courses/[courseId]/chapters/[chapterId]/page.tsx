import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Eye, LayoutDashboard, Video } from 'lucide-react'

import { db } from '@/lib/db'
import { IconBadge } from '@/components/icon-badge'
import { Banner } from '@/components/banner'

import { ChapterTitleForm } from './_components/chapter-title-form'
import { ChapterDescriptionForm } from './_components/chapter-description-form'
import { ChapterAccessForm } from './_components/chapter-access-form'
import { ChapterVideoForm } from './_components/chapter-video-form'
import { ChapterActions } from './_components/chapter-actions'

type ChapterIdPageProps = {
  params: Promise<{
    courseId: string
    chapterId: string
  }>
}

export default async function ChapterIdPage({ params }: ChapterIdPageProps) {
  // 1. فك الـ params
  const resolvedParams = await params;
  
  // 2. جلب هوية المستخدم
  const { userId } = await auth();

  // 3. حماية صارمة 🛑: طرد الزوار
  if (!userId) {
    return redirect('/');
  }

  // 4. جلب بيانات الدرس (الفصل)
  const chapter = await db.chapter.findUnique({
    where: {
      id: resolvedParams.chapterId,
      courseId: resolvedParams.courseId,
    },
    include: {
      muxData: true,
    },
  })

  if (!chapter) {
    return redirect('/')
  }

  const requiredFields = [chapter.title, chapter.description, chapter.videoUrl]

  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const completionText = `(${completedFields}/${totalFields})`
  const isComplete = requiredFields.every(Boolean)

  return (
    <>
      {!chapter.isPublished && (
        <Banner variant="warning" label="هذا الدرس غير منشور. لن يظهر للطلاب في محتويات المادة." />
      )}
      <div className="p-6" dir="rtl">
        <div className="flex items-center justify-between">
          <div className="w-full">
            <Link
              href={`/teacher/courses/${resolvedParams.courseId}`}
              className="mb-6 flex items-center text-sm transition hover:opacity-75"
            >
              {/* استخدمت ArrowRight بدلاً من ArrowLeft لتناسب الاتجاه العربي (من اليمين لليسار) */}
              <ArrowRight className="ml-2 h-4 w-4" />
              العودة لإعداد المادة
            </Link>
            <div className="flex w-full items-center justify-between">
              <div className="flex flex-col gap-y-2">
                <h1 className="text-2xl font-medium">إعداد الدرس</h1>
                <span className="text-sm text-slate-700">أكمل جميع الحقول {completionText}</span>
              </div>
              <ChapterActions
                disabled={!isComplete}
                courseId={resolvedParams.courseId}
                chapterId={resolvedParams.chapterId}
                isPublished={chapter.isPublished}
              />
            </div>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-x-2 mb-4">
                <IconBadge icon={LayoutDashboard} />
                <h2 className="text-xl">تخصيص الدرس</h2>
              </div>
              <ChapterTitleForm
                initialData={chapter}
                courseId={resolvedParams.courseId}
                chapterId={resolvedParams.chapterId}
              />
              <ChapterDescriptionForm
                initialData={chapter}
                courseId={resolvedParams.courseId}
                chapterId={resolvedParams.chapterId}
              />
            </div>
            <div>
              <div className="flex items-center gap-x-2 mb-4">
                <IconBadge icon={Eye} />
                <h2 className="text-xl">إعدادات الوصول</h2>
              </div>
              <ChapterAccessForm
                initialData={chapter}
                courseId={resolvedParams.courseId}
                chapterId={resolvedParams.chapterId}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-x-2 mb-4">
              <IconBadge icon={Video} />
              <h2 className="text-xl">إضافة فيديو الدرس</h2>
            </div>
            <ChapterVideoForm
              initialData={chapter}
              chapterId={resolvedParams.chapterId}
              courseId={resolvedParams.courseId}
            />
          </div>
        </div>
      </div>
    </>
  )
}