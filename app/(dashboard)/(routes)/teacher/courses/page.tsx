import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, BookOpen, FileText, Layers, PlusCircle } from 'lucide-react'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { getTeacherCourses } from '@/lib/teacher'
import { getGradeLabel, getTermLabel } from '@/lib/curriculum'

export default async function TeacherCoursesPage() {
  const user = await getOrCreateCurrentUser()
  if (!user) {
    redirect('/sign-in')
  }

  const courses = await getTeacherCourses(user.id)

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            المواد الدراسية المسندة لك
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
            يمكنك إضافة الفصول والدروس وملفات PDF والفيديوهات داخل المادة والصف المخصصين لك.
          </p>
        </div>

        <Link href="/profile" className="mj-btn mj-btn-outline mj-btn-sm shrink-0">
          تعديل المادة أو الصف الدراسي
        </Link>
      </div>

      {courses.length === 0 ? (
        <div
          className="rounded-3xl p-10 text-center"
          style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
        >
          <BookOpen className="mx-auto mb-3" size={38} color="var(--brand-amber)" />
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
            لم يتم اختيار مادة دراسية بعد
          </h2>
          <p className="text-sm mt-1 mb-5" style={{ color: 'var(--fg-3)' }}>
            اختر الصف الدراسي والمادة التي تدرّسها لتتمكن من إضافة الفصول والمحتوى التعليمي.
          </p>
          <Link href="/onboarding?role=teacher" className="mj-btn mj-btn-primary">
            <PlusCircle size={16} /> اختيار الصف والمادة
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => {
            const publishedCount = course.chapters.filter((ch) => ch.isPublished).length
            return (
              <div
                key={course.id}
                className="mj-card overflow-hidden flex flex-col"
              >
                {course.imageUrl && (
                  <div className="h-36 w-full overflow-hidden" style={{ background: 'var(--bg-1)' }}>
                    <img
                      src={course.imageUrl}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="mj-pill mj-pill-amber">
                      <Layers size={12} /> {getGradeLabel(course.grade)}
                    </span>
                    <span className="mj-pill mj-pill-mint">
                      {getTermLabel(course.term)}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--fg-3)' }}>
                    <span className="inline-flex items-center gap-1">
                      <FileText size={14} /> {course.chapters.length} فصل ({publishedCount} منشور)
                    </span>
                  </div>

                  <div className="mt-auto pt-3 flex items-center gap-2" style={{ borderTop: '1px solid var(--bg-line)' }}>
                    <Link
                      href={`/teacher/courses/${course.id}`}
                      className="mj-btn mj-btn-primary mj-btn-sm flex-1 justify-center"
                    >
                      إدارة الفصول <ArrowLeft size={14} />
                    </Link>
                    <Link
                      href={`/courses/${course.id}`}
                      className="mj-btn mj-btn-outline mj-btn-sm"
                    >
                      معاينة
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
