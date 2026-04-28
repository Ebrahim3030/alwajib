import { db } from '@/lib/db'
import CourseCard from '@/components/course-card'
import { BookOpen, Layers } from 'lucide-react'
import { SubjectIcon } from '@/components/subject-icon'

interface GradePageProps {
  params: Promise<{ term: string; grade: string }>
}

const GRADE_NAMES: Record<number, string> = {
  1: 'الأول الابتدائي', 2: 'الثاني الابتدائي', 3: 'الثالث الابتدائي',
  4: 'الرابع الابتدائي', 5: 'الخامس الابتدائي', 6: 'السادس الابتدائي',
  7: 'الأول الإعدادي', 8: 'الثاني الإعدادي', 9: 'الثالث الإعدادي',
  10: 'الأول الثانوي', 11: 'الثاني الثانوي', 12: 'الثالث الثانوي',
}

export default async function GradeSubjectsPage({ params }: GradePageProps) {
  const { term, grade } = await params
  const termNumber = term === 'first-term' ? 1 : 2
  const gradeNumber = parseInt(grade)
  const gradeName = GRADE_NAMES[gradeNumber] || `الصف ${gradeNumber}`

  const subjects = await db.course.findMany({
    where: { grade: gradeNumber, term: termNumber, isPublished: true },
    include: { category: true, chapters: { where: { isPublished: true } } },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>

      {/* Page header */}
      <section style={{ marginTop: 24, textAlign: 'right' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--brand-mint)', fontWeight: 700, fontSize: 14 }}>
          <Layers size={16} /> تصفح المواد الدراسية
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 800, margin: '12px 0 8px', color: 'var(--fg-1)', letterSpacing: '-0.01em' }}>
          مواد <span className="t-arabic-script">الصف {gradeName}</span>
        </h1>
        <p style={{ fontSize: 16, color: 'var(--fg-3)', margin: 0 }}>
          {termNumber === 1 ? 'الفصل الدراسي الأول' : 'الفصل الدراسي الثاني'} · {subjects.length} مواد متاحة
        </p>
      </section>

      {subjects.length === 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: 24, border: '2px dashed var(--bg-line)', background: 'var(--bg-2)', padding: '96px 24px', marginTop: 40 }}>
          <div style={{ marginBottom: 16, borderRadius: '50%', background: 'var(--bg-3)', padding: 24 }}>
            <BookOpen size={48} color="var(--fg-4)" />
          </div>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-1)' }}>لا توجد مواد حالياً</h3>
          <p style={{ marginTop: 8, color: 'var(--fg-3)' }}>نعمل حالياً على إضافة المحتوى لهذا الصف، انتظرنا قريباً!</p>
        </div>
      ) : (
        <div className="mj-mat-grid" style={{ marginTop: 40 }}>
          {subjects.map((subject) => (
            <CourseCard
              key={subject.id}
              id={subject.id}
              title={subject.title}
              imageUrl={subject.imageUrl!}
              chaptersLength={subject.chapters.length}
              price={subject.price!}
              progress={null}
              category={subject?.category?.name!}
            />
          ))}
        </div>
      )}
    </div>
  )
}
