import { db } from '@/lib/db'
import { redirect } from 'next/navigation'
import CourseCard from '@/components/course-card'
import { BookOpen, LayoutDashboard } from 'lucide-react'

// 1. تعريف النوع الذي يدمج الكورس مع العلاقات المطلوبة
// type CourseWithChaptersAndCategory = Prisma.CourseGetPayload<{
//   include: {
//     category: true;
//     chapters: { where: { isPublished: true } };
//   };
// }>;

interface GradePageProps {
  params: Promise<{
    term: string
    grade: string
  }>
}

const GradeSubjectsPage = async ({ params }: GradePageProps) => {
  const resolvedParams = await params
  const termNumber = resolvedParams.term === 'first-term' ? 1 : 2
  const gradeNumber = parseInt(resolvedParams.grade)

  // 2. تحديد نوع المصفوفة بشكل صريح لتطابق الـ include
  const subjects = await db.course.findMany({
    where: {
      grade: gradeNumber,
      term: termNumber,
      isPublished: true,
    },
    include: {
      category: true,
      chapters: { where: { isPublished: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  const getGradeName = (grade: number) => {
    const grades: { [key: number]: string } = {
      1: 'الأول الابتدائي',
      2: 'الثاني الابتدائي',
      3: 'الثالث الابتدائي',
      4: 'الرابع الابتدائي',
      5: 'الخامس الابتدائي',
      6: 'السادس الابتدائي',
      7: 'الأول الإعدادي',
      8: 'الثاني الإعدادي',
      9: 'الثالث الإعدادي',
      10: 'الأول الثانوي',
      11: 'الثاني الثانوي',
      12: 'الثالث الثانوي',
    }
    return grades[grade] || `الصف ${grade}`
  }
  console.log(subjects)

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6 text-right lg:p-10" dir="rtl">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-8 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-x-2 text-sm font-bold text-emerald-600">
            <LayoutDashboard className="h-4 w-4" />
            <span>تصفح المواد الدراسية</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900">
            مواد <span className="text-emerald-600">{getGradeName(gradeNumber)}</span>
          </h1>
          <p className="mt-1 font-medium text-slate-500">
            {termNumber === 1 ? 'الفصل الدراسي الأول' : 'الفصل الدراسي الثاني'} • {subjects.length} مادة مضافة
          </p>
        </div>
      </div>

      {subjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-slate-200 bg-slate-50 py-24">
          <div className="mb-4 rounded-full bg-white p-6 shadow-sm">
            <BookOpen className="h-12 w-12 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">لا توجد مواد حالياً</h3>
          <p className="mt-2 text-slate-500">نعمل حالياً على إضافة المحتوى لهذا الصف، انتظرنا قريباً!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((subject) => (
            <CourseCard
              key={subject.id}
              id={subject.id}
              title={subject.title}
              imageUrl={subject.imageUrl!}
              // pdfUrl={subject.pdfUrl!}
              // الآن لن يظهر خطأ هنا لأن TypeScript يعرف بوجود chapters
              chaptersLength={subject.chapters.length}
              price={subject.price!}
              progress={null}
              // ولن يظهر خطأ هنا لوجود category
              category={subject?.category?.name!}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default GradeSubjectsPage
