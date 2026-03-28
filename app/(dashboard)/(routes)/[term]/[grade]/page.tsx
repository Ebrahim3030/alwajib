
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import CourseCard from "@/components/course-card"; // تأكد من وجود المكون

type CourseWithChaptersAndCategory = Prisma.CourseGetPayload<{
  include: {
    category: true;
    chapters: { where: { isPublished: true } };
  };
}>;
interface GradePageProps {
  params: Promise<{ 
    term: string; // ستكون "first-term" أو "second-term"
    grade: string; // ستكون رقم الصف مثلاً "1"
  }>;
}

const GradeSubjectsPage = async ({ params }: GradePageProps) => {
  const resolvedParams = await params;
  const termNumber = resolvedParams.term === "first-term" ? 1 : 2;
  const gradeNumber = parseInt(resolvedParams.grade);

  // جلب المواد (الكورسات) التي تطابق الصف والترم
  const subjects = await db.course.findMany({
  where: {
    grade: gradeNumber,
    term: termNumber,
    isPublished: true,
  },
  include: {
    category: true,
    chapters: {
      where: { isPublished: true },
    },
  },
  orderBy: { createdAt: "desc" }
});
  // أضف هذه الدالة البسيطة داخل المكون
const getGradeName = (grade: number) => {
  const grades: { [key: number]: string } = {
    1: "الأول الابتدائي", 2: "الثاني الابتدائي", 3: "الثالث الابتدائي",
    4: "الرابع الابتدائي", 5: "الخامس الابتدائي", 6: "السادس الابتدائي",
    7: "الأول الإعدادي", 8: "الثاني الإعدادي", 9: "الثالث الإعدادي",
    10: "الأول الثانوي", 11: "الثاني الثانوي", 12: "الثالث الثانوي"
  };
  return grades[grade] || `الصف ${grade}`;
};

// واستخدمها في العنوان

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto text-right" dir="rtl">
     <h1 className="text-2xl font-bold text-slate-800 border-r-4 border-emerald-500 pr-3">
        مواد {getGradeName(gradeNumber)} - {termNumber === 1 ? "الترم الأول" : "الترم الثاني"}
        </h1>


      {subjects.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          لا توجد مواد مضافة لهذا الصف حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {subjects.map((subject) => (
            <CourseCard
              key={subject.id}
              id={subject.id}
              title={subject.title}
              imageUrl={subject.imageUrl!}
              chaptersLength={subject.chapters.length}
              price={subject.price!}
              progress={null} // أو احسب التقدم إذا أردت
              category={subject?.category?.name!}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GradeSubjectsPage;