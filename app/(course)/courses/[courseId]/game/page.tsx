import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import { Grade1Term2MathGame } from '@/components/games/grade1-term2-math-game'

interface CourseGamePageProps {
  params: Promise<{ courseId: string }>
}

export default async function CourseGamePage({ params }: CourseGamePageProps) {
  const { courseId } = await params

  if (courseId !== 'sa-t2-g1-math') {
    redirect(`/courses/${courseId}`)
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-6 mj-fade-in" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="mj-breadcrumbs" style={{ padding: 0 }}>
          <Link href="/">الرئيسية</Link>
          <ChevronLeft size={14} />
          <Link href="/second-term">الفصل الدراسي الثاني</Link>
          <ChevronLeft size={14} />
          <Link href="/second-term/1">الصف الأول الابتدائي</Link>
          <ChevronLeft size={14} />
          <Link href="/courses/sa-t2-g1-math">الرياضيات</Link>
          <ChevronLeft size={14} />
          <span className="mj-crumb-active">لعبة أبطال الرياضيات</span>
        </div>

        <Link href="/courses/sa-t2-g1-math" className="mj-btn mj-btn-outline mj-btn-sm">
          <ArrowRight size={14} /> العودة لصفحة المادة
        </Link>
      </div>

      <Grade1Term2MathGame />
    </div>
  )
}
