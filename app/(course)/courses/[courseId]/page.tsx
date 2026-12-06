import Link from 'next/link'
import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { AlertCircle, ArrowLeft, BookOpen, ChevronLeft, FileDown, Gamepad2, Settings } from 'lucide-react'
import { db } from '@/lib/db'
import { ChapterCard } from '@/components/chapter-card'
import { canManageCourse } from '@/lib/teacher'
import { getGradeLabel, getTermLabel, getTermSlug } from '@/lib/curriculum'

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { userId } = await auth()
  const { courseId } = await params

  const course = await db.course.findUnique({
    where: { id: courseId },
    include: {
      category: true,
      attachments: { orderBy: { createdAt: 'desc' } },
      chapters: {
        where: { isPublished: true },
        orderBy: { position: 'asc' },
        include: {
          resources: true,
          userProgress: {
            where: { userId: userId ?? 'guest' },
          },
        },
      },
    },
  })

  if (!course) {
    return redirect('/')
  }

  const canManage = await canManageCourse(userId, course.id)
  const termSlug = getTermSlug(course.term)

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8 mj-fade-in" dir="rtl">
      {/* Breadcrumbs */}
      <div className="mj-breadcrumbs" style={{ padding: 0 }}>
        <Link href="/">الرئيسية</Link>
        <ChevronLeft size={14} />
        <Link href={`/${termSlug}`}>{getTermLabel(course.term)}</Link>
        {course.grade && (
          <>
            <ChevronLeft size={14} />
            <Link href={`/${termSlug}/${course.grade}`}>الصف {getGradeLabel(course.grade)}</Link>
          </>
        )}
        <ChevronLeft size={14} />
        <span className="mj-crumb-active">{course.title}</span>
      </div>

      {/* Hero Section */}
      <div className="mj-course-hero flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-5">
          {course.imageUrl && (
            <img
              src={course.imageUrl}
              alt={course.title}
              className="w-28 h-20 rounded-2xl object-cover shrink-0 hidden sm:block"
              style={{ border: '1px solid rgba(255,255,255,0.18)' }}
            />
          )}
          <div>
            <span className="mj-ch-pill">
              <BookOpen size={13} /> {course.category?.name || 'المنهج السعودي'}
            </span>
            <h1 className="mj-ch-title" style={{ fontSize: 36, marginTop: 12 }}>
              {course.title}
            </h1>
            <p className="mj-ch-sub">
              {course.grade ? `الصف ${getGradeLabel(course.grade)} · ` : ''}
              {getTermLabel(course.term)} · {course.chapters.length} فصل دراسي
            </p>
            {course.description && (
              <p className="text-sm mt-3 max-w-2xl leading-relaxed" style={{ opacity: 0.85 }}>
                {course.description}
              </p>
            )}
          </div>
        </div>

        {canManage && (
          <Link
            href={`/teacher/courses/${course.id}`}
            className="mj-btn mj-btn-primary shrink-0"
            style={{ color: '#1A2440' }}
          >
            <Settings size={16} /> إضافة وإدارة الفصول
          </Link>
        )}
      </div>

      {/* Interactive Game Banner for Grade 1 Term 2 Math */}
      {course.id === 'sa-t2-g1-math' && (
        <div
          className="rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          style={{
            background: 'var(--bg-2)',
            border: '1.5px solid rgba(255, 200, 61, 0.45)',
          }}
        >
          <div className="space-y-2.5">
            <div className="mj-pill mj-pill-amber">
              <Gamepad2 size={14} /> لعبة تعليمية تفاعلية مستوحاة من الاختبارات الشهرية والنهائية
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
              مغامرة أبطال الرياضيات — الصف الأول الابتدائي (الفصل الثاني)
            </h2>
            <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--fg-3)' }}>
              تعلّم باللعب عبر ٧ مراحل ممتعة تغطي كامل المنهج والاختبارات: الجمع والطرح، الآحاد والعشرات، القياس، الأنماط، الأشكال والكسور، والنقود السعودية.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['الطرح والجمع', 'القيمة المنزلية', 'القياس', 'الأنماط', 'الأشكال والكسور', 'النقود السعودية', 'الاختبار النهائي'].map((tag) => (
                <span key={tag} className="mj-pill" style={{ fontSize: 11 }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <Link href="/courses/sa-t2-g1-math/game" className="mj-btn mj-btn-primary mj-btn-lg shrink-0">
            <Gamepad2 size={18} /> ابدأ اللعب الآن <ArrowLeft size={18} />
          </Link>
        </div>
      )}

      {/* Chapters Grid */}
      <div>
        <div className="mj-eyebrow-row mb-5">
          <div className="mj-eyebrow-bar" />
          <h2 className="mj-eyebrow-title">فصول ودروس المادة</h2>
        </div>

        {course.chapters.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center p-12 rounded-3xl text-center"
            style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
          >
            <AlertCircle className="w-10 h-10 mb-3" color="var(--fg-4)" />
            <p className="text-lg font-bold" style={{ color: 'var(--fg-1)' }}>
              لا توجد فصول منشورة في هذه المادة حتى الآن
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
              {canManage
                ? 'بصفتك معلماً لهذه المادة، يمكنك إضافة الفصول والملفات الآن.'
                : 'سيتم إضافة الدروس والملفات قريباً.'}
            </p>
            {canManage && (
              <Link href={`/teacher/courses/${course.id}`} className="mj-btn mj-btn-primary mt-5">
                إضافة فصل جديد
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {course.chapters.map((chapter) => {
              const videoCount =
                chapter.resources.filter((r) => r.type === 'VIDEO').length +
                (chapter.videoUrl && !chapter.resources.some((r) => r.url === chapter.videoUrl) ? 1 : 0)
              const pdfCount =
                chapter.resources.filter((r) => r.type === 'PDF').length +
                (chapter.pdfUrl && !chapter.resources.some((r) => r.url === chapter.pdfUrl) ? 1 : 0)
              const fileCount = chapter.resources.filter(
                (r) => r.type === 'FILE' || r.type === 'LINK',
              ).length

              return (
                <ChapterCard
                  key={chapter.id}
                  id={chapter.id}
                  courseId={course.id}
                  title={chapter.title}
                  description={chapter.description}
                  position={chapter.position}
                  isCompleted={Boolean(chapter.userProgress?.[0]?.isCompleted)}
                  videoCount={videoCount}
                  pdfCount={pdfCount}
                  fileCount={fileCount}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Course Attachments */}
      {course.attachments.length > 0 && (
        <div>
          <div className="mj-eyebrow-row mb-4">
            <div className="mj-eyebrow-bar mint" />
            <h2 className="mj-eyebrow-title">مرفقات ومصادر عامة للمادة</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {course.attachments.map((att) => (
              <a
                key={att.id}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mj-card p-4 flex items-center justify-between gap-3"
              >
                <span className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                  {att.name}
                </span>
                <span className="mj-pill mj-pill-mint shrink-0">
                  <FileDown size={14} /> تحميل
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
