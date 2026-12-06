import Link from 'next/link'
import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { ArrowLeft, ArrowRight, ChevronLeft, FileDown, LogIn } from 'lucide-react'
import { getChapter } from '@/actions/get-chapter'
import { Preview } from '@/components/preview'
import { ChapterMediaWorkspace, MediaResourceItem } from '@/components/chapter-media-workspace'
import { CourseProgressButton } from './_components/course-progress-button'
import { getGradeLabel, getTermLabel, getTermSlug } from '@/lib/curriculum'

interface ChapterPageProps {
  params: Promise<{
    courseId: string
    chapterId: string
  }>
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { userId } = await auth()
  const { courseId, chapterId } = await params

  const { chapter, course, attachments, nextChapter, prevChapter, userProgress } = await getChapter({
    userId,
    courseId,
    chapterId,
  })

  if (!chapter || !course) {
    return redirect(`/courses/${courseId}`)
  }

  const resources: MediaResourceItem[] = chapter.resources.map((r) => ({
    id: r.id,
    title: r.title,
    url: r.url,
    type: r.type,
    description: r.description,
    playbackId: r.playbackId,
  }))

  // Include legacy single videoUrl / pdfUrl if not duplicated in ChapterResource
  if (chapter.videoUrl && !resources.some((r) => r.url === chapter.videoUrl)) {
    resources.unshift({
      id: `legacy-video-${chapter.id}`,
      title: `شرح فيديو: ${chapter.title}`,
      url: chapter.videoUrl,
      type: 'VIDEO',
      playbackId: chapter.muxData?.playbackId ?? null,
    })
  }

  if (chapter.pdfUrl && !resources.some((r) => r.url === chapter.pdfUrl)) {
    resources.push({
      id: `legacy-pdf-${chapter.id}`,
      title: `ملف PDF: ${chapter.title}`,
      url: chapter.pdfUrl,
      type: 'PDF',
    })
  }

  const termSlug = getTermSlug(course.term)

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8 mj-fade-in" dir="rtl">
      {/* Breadcrumbs */}
      <div className="mj-breadcrumbs" style={{ padding: 0, flexWrap: 'wrap' }}>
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
        <Link href={`/courses/${courseId}`}>{course.title}</Link>
        <ChevronLeft size={14} />
        <span className="mj-crumb-active">{chapter.title}</span>
      </div>

      {/* Chapter Header Card */}
      <div
        className="rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="mj-pill mj-pill-amber">الفصل {chapter.position}</span>
            <span className="mj-pill">{course.title}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            {chapter.title}
          </h1>
          {chapter.description && (
            <div className="text-sm leading-relaxed" style={{ color: 'var(--fg-2)' }}>
              <Preview value={chapter.description} />
            </div>
          )}
        </div>

        <div className="shrink-0">
          {userId ? (
            <CourseProgressButton
              chapterId={chapter.id}
              courseId={courseId}
              nextChapterId={nextChapter?.id}
              isCompleted={Boolean(userProgress?.isCompleted)}
            />
          ) : (
            <Link href="/sign-in" className="mj-btn mj-btn-outline">
              <LogIn size={16} /> سجّل دخولك لحفظ التقدم
            </Link>
          )}
        </div>
      </div>

      {/* Interactive Media Workspace (Videos + Custom PDF Viewer + Files/Links) */}
      <ChapterMediaWorkspace
        resources={resources}
        courseId={courseId}
        chapterId={chapter.id}
        nextChapterId={nextChapter?.id}
        isSignedIn={Boolean(userId)}
      />

      {/* Course-level Attachments */}
      {attachments.length > 0 && (
        <div
          className="rounded-3xl p-6"
          style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
        >
          <h2 className="text-base font-extrabold mb-3" style={{ color: 'var(--fg-1)' }}>
            مرفقات المادة العامة
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {attachments.map((att) => (
              <a
                key={att.id}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl flex items-center justify-between gap-2 transition-all hover:border-amber-400/50"
                style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
              >
                <span className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                  {att.name}
                </span>
                <span className="mj-pill mj-pill-mint shrink-0">
                  <FileDown size={13} /> فتح
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Prev / Next Chapter Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {prevChapter ? (
          <Link
            href={`/courses/${courseId}/chapters/${prevChapter.id}`}
            className="mj-card p-4 flex items-center gap-3"
          >
            <ArrowRight size={18} color="var(--brand-amber)" />
            <div className="min-w-0">
              <div className="text-xs" style={{ color: 'var(--fg-3)' }}>
                الفصل السابق
              </div>
              <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                {prevChapter.title}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextChapter && (
          <Link
            href={`/courses/${courseId}/chapters/${nextChapter.id}`}
            className="mj-card p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs" style={{ color: 'var(--fg-3)' }}>
                الفصل التالي
              </div>
              <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                {nextChapter.title}
              </div>
            </div>
            <ArrowLeft size={18} color="var(--brand-amber)" />
          </Link>
        )}
      </div>
    </div>
  )
}
