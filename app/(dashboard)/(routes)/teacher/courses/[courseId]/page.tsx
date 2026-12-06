import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Eye, File, LayoutDashboard, ListChecks } from 'lucide-react'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { canManageCourse } from '@/lib/teacher'
import { getGradeLabel, getTermLabel } from '@/lib/curriculum'
import { IconBadge } from '@/components/icon-badge'
import { DescriptionForm } from './_components/description-form'
import { AttachmentForm } from './_components/attachment-form'
import { ChaptersForm } from './_components/chapters-form'
import { Banner } from '@/components/banner'

type CourseIdPageProps = {
  params: Promise<{ courseId: string }>
}

export default async function CourseIdPage({ params }: CourseIdPageProps) {
  const { courseId } = await params
  const user = await getOrCreateCurrentUser()

  if (!user) {
    return redirect('/sign-in')
  }

  if (!(await canManageCourse(user.id, courseId))) {
    return redirect('/teacher/courses')
  }

  const course = await db.course.findUnique({
    where: { id: courseId },
    include: {
      category: true,
      attachments: { orderBy: { createdAt: 'desc' } },
      chapters: { orderBy: { position: 'asc' } },
    },
  })

  if (!course) {
    return redirect('/teacher/courses')
  }

  return (
    <div className="space-y-6" dir="rtl">
      {!course.isPublished && (
        <Banner label="هذه المادة غير منشورة حالياً." />
      )}

      {/* Top Header */}
      <div
        className="rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="flex items-center gap-4">
          {course.imageUrl && (
            <img
              src={course.imageUrl}
              alt={course.title}
              className="w-20 h-14 rounded-xl object-cover shrink-0"
            />
          )}
          <div>
            <Link
              href="/teacher/courses"
              className="inline-flex items-center gap-1 text-xs font-bold mb-1 hover:opacity-80"
              style={{ color: 'var(--fg-3)' }}
            >
              <ArrowRight size={14} /> العودة لموادك
            </Link>
            <h1 className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
              {course.title}
            </h1>
            <p className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
              {getGradeLabel(course.grade)} · {getTermLabel(course.term)} · {course.chapters.length} فصل
            </p>
          </div>
        </div>

        <Link href={`/courses/${course.id}`} className="mj-btn mj-btn-outline mj-btn-sm shrink-0">
          <Eye size={15} /> معاينة صفحة المادة للطلاب
        </Link>
      </div>

      {/* Main Grid: Chapters + Description & Attachments */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-x-2 mb-3">
            <IconBadge icon={ListChecks} />
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
              فصول المادة (أضف فصلاً ثم انقر لتعديله وإضافة الوسائط)
            </h2>
          </div>
          <ChaptersForm initialData={course} courseId={course.id} />
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-x-2 mb-3">
              <IconBadge icon={LayoutDashboard} />
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                نبذة عن المادة
              </h2>
            </div>
            <DescriptionForm initialData={course} courseId={course.id} />
          </div>

          <div>
            <div className="flex items-center gap-x-2 mb-3">
              <IconBadge icon={File} />
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                المرفقات العامة للمادة
              </h2>
            </div>
            <AttachmentForm initialData={course} courseId={course.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
