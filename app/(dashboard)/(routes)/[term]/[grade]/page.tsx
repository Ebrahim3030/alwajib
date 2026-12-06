import Link from 'next/link'
import { notFound } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import { BookOpen, ChevronLeft, GraduationCap, Layers } from 'lucide-react'
import { db } from '@/lib/db'
import CourseCard from '@/components/course-card'
import { getGradeLabel, getTermLabel, parseTermSlug } from '@/lib/curriculum'

interface GradePageProps {
  params: Promise<{ term: string; grade: string }>
}

export default async function GradeSubjectsPage({ params }: GradePageProps) {
  const { term, grade } = await params
  const termNumber = parseTermSlug(term)
  const gradeNumber = parseInt(grade, 10)

  if (!termNumber || Number.isNaN(gradeNumber) || gradeNumber < 1 || gradeNumber > 12) {
    notFound()
  }

  const { userId } = await auth()
  const gradeName = getGradeLabel(gradeNumber)
  const termTitle = getTermLabel(termNumber)

  const subjects = await db.course.findMany({
    where: { grade: gradeNumber, term: termNumber, isPublished: true },
    include: { category: true, chapters: { where: { isPublished: true }, select: { id: true } } },
    orderBy: { title: 'asc' },
  })

  const allChapterIds = subjects.flatMap((s) => s.chapters.map((ch) => ch.id))

  const completedRows =
    userId && allChapterIds.length > 0
      ? await db.userProgress.findMany({
          where: {
            userId,
            chapterId: { in: allChapterIds },
            isCompleted: true,
          },
          select: { chapterId: true },
        })
      : []

  const completedSet = new Set(completedRows.map((r) => r.chapterId))
  const progressMap = new Map<string, number>()

  let totalChapters = 0
  let completedChapters = 0

  if (userId) {
    for (const s of subjects) {
      const chCount = s.chapters.length
      const doneCount = s.chapters.filter((ch) => completedSet.has(ch.id)).length
      totalChapters += chCount
      completedChapters += doneCount
      progressMap.set(s.id, chCount > 0 ? (doneCount / chCount) * 100 : 0)
    }
  }

  const gradeSummary = userId
    ? {
        totalChapters,
        completedChapters,
        percentage: totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0,
      }
    : null

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>
      {/* Breadcrumbs */}
      <div className="mj-breadcrumbs" style={{ marginTop: 10 }}>
        <Link href="/">الرئيسية</Link>
        <ChevronLeft size={14} />
        <Link href={`/${term}`}>{termTitle}</Link>
        <ChevronLeft size={14} />
        <span className="mj-crumb-active">الصف {gradeName}</span>
      </div>

      {/* Page header */}
      <section style={{ marginTop: 10, textAlign: 'right' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--brand-mint)',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          <Layers size={16} /> المنهج السعودي · {termTitle}
        </div>
        <h1
          style={{
            fontSize: 40,
            fontWeight: 800,
            margin: '10px 0 8px',
            color: 'var(--fg-1)',
            letterSpacing: '-0.01em',
          }}
        >
          مواد <span className="t-arabic-script">الصف {gradeName}</span>
        </h1>
        <p style={{ fontSize: 15, color: 'var(--fg-3)', margin: 0 }}>
          {subjects.length} مادة دراسية مجانية ومتاحة للجميع
        </p>
      </section>

      {/* Grade Progress summary bar for signed-in users */}
      {gradeSummary && (
        <div
          className="rounded-2xl p-5 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
        >
          <div className="flex-1">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--fg-1)' }}>
                <GraduationCap size={17} color="var(--brand-mint)" />
                تقدمك في الصف {gradeName} ({gradeSummary.completedChapters} / {gradeSummary.totalChapters} فصل)
              </span>
              <span className="text-sm font-extrabold" style={{ color: 'var(--brand-mint)' }}>
                {gradeSummary.percentage}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-1)' }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${gradeSummary.percentage}%`, background: 'var(--brand-mint)' }}
              />
            </div>
          </div>
        </div>
      )}

      {subjects.length === 0 ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 24,
            border: '2px dashed var(--bg-line)',
            background: 'var(--bg-2)',
            padding: '96px 24px',
            marginTop: 40,
          }}
        >
          <div style={{ marginBottom: 16, borderRadius: '50%', background: 'var(--bg-3)', padding: 24 }}>
            <BookOpen size={48} color="var(--fg-4)" />
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-1)' }}>لا توجد مواد حالياً</h3>
          <p style={{ marginTop: 8, color: 'var(--fg-3)' }}>نعمل حالياً على إضافة المحتوى لهذا الصف، انتظرنا قريباً!</p>
        </div>
      ) : (
        <div className="mj-mat-grid" style={{ marginTop: 32 }}>
          {subjects.map((subject) => (
            <CourseCard
              key={subject.id}
              id={subject.id}
              title={subject.title}
              imageUrl={subject.imageUrl}
              chaptersLength={subject.chapters.length}
              progress={userId ? (progressMap.get(subject.id) ?? 0) : null}
              category={subject?.category?.name ?? ''}
              hasGame={subject.id === 'sa-t2-g1-math'}
            />
          ))}
        </div>
      )}
    </div>
  )
}
