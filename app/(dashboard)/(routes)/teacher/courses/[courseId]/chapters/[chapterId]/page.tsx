import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Eye, Files, LayoutDashboard } from 'lucide-react'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { canManageCourse } from '@/lib/teacher'
import { IconBadge } from '@/components/icon-badge'
import { Banner } from '@/components/banner'
import { ChapterTitleForm } from './_components/chapter-title-form'
import { ChapterDescriptionForm } from './_components/chapter-description-form'
import { ChapterActions } from './_components/chapter-actions'
import { ChapterResourcesForm } from './_components/chapter-resources-form'

type ChapterIdPageProps = {
  params: Promise<{
    courseId: string
    chapterId: string
  }>
}

export default async function ChapterIdPage({ params }: ChapterIdPageProps) {
  const { courseId, chapterId } = await params
  const user = await getOrCreateCurrentUser()

  if (!user) {
    return redirect('/sign-in')
  }

  if (!(await canManageCourse(user.id, courseId))) {
    return redirect('/teacher/courses')
  }

  const chapter = await db.chapter.findUnique({
    where: {
      id: chapterId,
      courseId,
    },
    include: {
      resources: { orderBy: { position: 'asc' } },
      course: { select: { title: true } },
    },
  })

  if (!chapter) {
    return redirect(`/teacher/courses/${courseId}`)
  }

  const hasContent = Boolean(
    chapter.description || chapter.resources.length > 0 || chapter.videoUrl || chapter.pdfUrl,
  )
  const isComplete = Boolean(chapter.title && hasContent)

  return (
    <div className="space-y-6" dir="rtl">
      {!chapter.isPublished && (
        <Banner
          variant="warning"
          label="هذا الفصل غير منشور بعد. أضف وصفاً أو ملفاً/فيديو ثم اضغط على «نشر الفصل للطلاب»."
        />
      )}

      <div
        className="rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div>
          <Link
            href={`/teacher/courses/${courseId}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold mb-2 hover:opacity-80"
            style={{ color: 'var(--fg-3)' }}
          >
            <ArrowRight className="h-4 w-4" />
            العودة لإعداد {chapter.course.title}
          </Link>
          <h1 className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            إعداد الفصل: {chapter.title}
          </h1>
          <p className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
            أضف شرحاً ووسائط متعددة (PDF، فيديو، ملفات أو روابط) ليتمكن الطلاب من تصفحها
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {chapter.isPublished && (
            <Link
              href={`/courses/${courseId}/chapters/${chapterId}`}
              className="mj-btn mj-btn-outline mj-btn-sm"
            >
              <Eye size={14} /> معاينة
            </Link>
          )}
          <ChapterActions
            disabled={!isComplete}
            courseId={courseId}
            chapterId={chapterId}
            isPublished={chapter.isPublished}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex items-center gap-x-2">
            <IconBadge icon={LayoutDashboard} />
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
              بيانات الفصل
            </h2>
          </div>

          <ChapterTitleForm
            initialData={chapter}
            courseId={courseId}
            chapterId={chapterId}
          />

          <ChapterDescriptionForm
            initialData={chapter}
            courseId={courseId}
            chapterId={chapterId}
          />
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-x-2">
            <IconBadge icon={Files} />
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
              ملفات PDF والفيديوهات والمرفقات
            </h2>
          </div>

          <ChapterResourcesForm
            courseId={courseId}
            chapterId={chapterId}
            initialResources={chapter.resources}
          />
        </div>
      </div>
    </div>
  )
}
