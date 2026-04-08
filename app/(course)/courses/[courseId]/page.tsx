// import { redirect } from 'next/navigation'
// import { db } from '@/lib/db'

// const CourseIdPage = async ({ params }: { params: Promise<{ courseId: string }> }) => {
//   const { courseId } = await params
//   const course = await db.course.findUnique({
//     where: {
//       id: courseId,
//     },
//     include: {
//       chapters: {
//         where: {
//           isPublished: true,
//         },
//         orderBy: {
//           position: 'asc',
//         },
//       },
//     },
//   })
//   console.log(`the cours is ${courseId}`)
//   if (!course) {
//     return redirect('/')
//   }

//   // return redirect(`/courses/${course.id}/chapters/${course.chapters[0].id}`)
//     // return redirect(`/courses/${course.id}`)
    
//     return(
//       <>
//       <div>
//         course is {courseId}
//       </div>
//       </>
//     )
// }

// export default CourseIdPage

// app/(course)/courses/[courseId]/page.tsx
// app/(course)/courses/[courseId]/page.tsx
// app/(course)/courses/[courseId]/page.tsx
import { redirect } from "next/navigation";
import { BookOpen, AlertCircle } from "lucide-react";
import { db } from "@/lib/db";
import { ChapterCard } from "@/components/chapter-card";

export default async function SubjectPage({
  params
}: {
  params: Promise<{ courseId: string }> // 👈 1. تعديل النوع ليصبح Promise
}) {
  const userId = "user_3A830xm533ptPpeCm9o";
  
  if (!userId) {
    return redirect("/");
  }

  // 👈 2. السطران السحريان لحل المشكلة: فك الـ params أولاً
  const resolvedParams = await params;
  const courseId = resolvedParams.courseId;

  // جلب بيانات المادة مع فصولها
  const course = await db.course.findUnique({
    where: {
      id: courseId, // 👈 3. استخدام courseId النظيف هنا (بدون params.)
    },
    include: {
      chapters: {
        where: { isPublished: true },
        orderBy: { position: "asc" },
      },
    },
  });

// ... بقية الكود كما هو بدون تغيير

  if (!course) {
    return redirect("/");
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10" dir="rtl">
      
      {/* 1. ترويسة المادة (Hero Section) مبسطة وأنيقة */}
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 p-8 md:p-12 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-x-2 text-emerald-400 mb-4 px-3 py-1.5 bg-emerald-400/10 rounded-full border border-emerald-400/20 backdrop-blur-md">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-bold">ملف المادة</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-4">{course.title}</h1>
          {course.description && (
            <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
              {course.description}
            </p>
          )}
        </div>
      </div>

      {/* 2. شبكة الفصول (Chapter Cards Grid) */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-emerald-500 rounded-full" /> 
          محتويات المادة
        </h2>

        {course.chapters.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-3xl border border-slate-100 text-slate-500">
            <AlertCircle className="w-10 h-10 mb-4 text-slate-400" />
            <p className="text-lg font-medium">لا توجد ملفات أو دروس مضافة في هذه المادة حتى الآن.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {course.chapters.map((chapter) => (
              <ChapterCard 
                key={chapter.id}
                id={chapter.id}
                courseId={course.id}
                title={chapter.title}
                description={chapter.description}
                isFree={chapter.isFree}
                pdfUrl={chapter.pdfUrl}
                videoUrl={chapter.videoUrl}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}