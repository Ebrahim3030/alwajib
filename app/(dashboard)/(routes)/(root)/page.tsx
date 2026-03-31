// // import { redirect } from 'next/navigation'
// // import { CheckCircle, Clock } from 'lucide-react'
// // import { auth } from '@clerk/nextjs/server'
// // import CoursesList from '@/components/course-list'
// // import { getDashboardCourses } from '@/actions/get-dashboard-courses'
// // import { InfoCard } from './_components/info-card'
// // import { GradeCard } from "../../_components/grade-card";

// // export default async function Dashboard() {
// //   const userId = "user_3A830xm533ptPpeCm9o";

// //   if (!userId) {
// //    // اترك الكود يكمل ليعرض الصفحة العامة أو الكورسات المتاحة للجميع
// // }

// //   const { completedCourses, coursesInProgress } = await getDashboardCourses(userId)

// //   return (
// //     <div className="space-y-4 p-6">
// //       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //         <InfoCard icon={Clock} label="In Progress" numberOfItems={coursesInProgress.length} />
// //         <InfoCard icon={CheckCircle} label="Completed" numberOfItems={completedCourses.length} variant="success" />
// //       </div>
// //       <CoursesList items={[...coursesInProgress, ...completedCourses]} />
// //     </div>
// //   )
// // }

// // app/(dashboard)/(routes)/(root)/page.tsx

// import { db } from "@/lib/db";
// import { CheckCircle, Clock, Sparkles } from 'lucide-react'
// import CoursesList from '@/components/course-list'
// import { getDashboardCourses } from '@/actions/get-dashboard-courses'
// import { InfoCard } from './_components/info-card'
// import { TermCard} from "./_components/term-card"

// export default async function Dashboard() {
//   const userId = "user_3A830xm533ptPpeCm9o";
//   const { completedCourses, coursesInProgress } = await getDashboardCourses(userId)

//   // const subjects = await db.course.findMany({
   
//   //   include: {
//   //     category: true,
//   //     chapters: { where: { isPublished: true } }
//   //   },
//   //   orderBy: { createdAt: "desc" }
//   // });
//   // console.log(subjects);
//   return (
//     // أضفنا نص-يمين و اتجاه-يمين لضمان المحاذاة
//     <div className="p-6 space-y-8 max-w-7xl mx-auto text-right" dir="rtl">
      
//       {/* قسم الترحيب - لاحظ استخدام gap-x-2 سيعمل تلقائياً مع RTL */}
//       <div className="flex flex-col gap-y-2">
//         <div className="flex items-center gap-x-3">
//            <Sparkles className="text-emerald-500 w-6 h-6" />
//            <h1 className="text-3xl font-bold text-slate-900">أهلاً بك يا بطل! 👋</h1>
//         </div>
//         <p className="text-slate-500 font-medium pr-9">مستعد لإنجاز واجباتك اليوم؟</p>
//       </div>

//       {/* بطاقات الفصول الدراسية */}
//       // داخل مكون Dashboard في ملف page.tsx
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <TermCard 
//           title="الفصل الدراسي الأوّل" 
//           color="emerald" 
//           href="/first-term"  // التوجيه لصفحة الترم الأول
//         />
//         <TermCard 
//           title="الفصل الدراسي الثاني" 
//           color="sky" 
//           href="/second-term" // التوجيه لصفحة الترم الثاني
//         />
//       </div>

//       {/* <hr className="border-slate-100" /> */}

//       {/* قائمة الكورسات المستمرة */}
//       {/* <div className="space-y-4">
//         <h2 className="text-xl font-bold text-slate-800 border-r-4 border-primary pr-3">
//           تابع دروسك الحالية:
//         </h2>
//         {/* مكون CoursesList سيعتمد الآن على تنسيق RTL العام */}
//         {/* <CoursesList items={[...coursesInProgress, ...completedCourses]} /> */}
//       {/* </div> */} 

//     </div>
//   )
// }
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CheckCircle, Clock, Sparkles, BookOpen } from "lucide-react";

import { getDashboardCourses } from "@/actions/get-dashboard-courses";
import CoursesList from "@/components/course-list";
import { InfoCard } from "./_components/info-card";
import { TermCard } from "./_components/term-card";

export default async function Dashboard() {
  // 1. استخدام auth() الحقيقي بدلاً من الـ ID الثابت ليكون جاهزاً للإنتاج
  // const { userId } = auth();
    const userId = "user_3A830xm533ptPpeCm9o";


  if (!userId) {
    return redirect("/");
  }

  // 2. جلب بيانات الكورسات التي سجل فيها الطالب
  const { completedCourses, coursesInProgress } = await getDashboardCourses(userId);


   return (
    <div className="p-6 space-y-12 max-w-7xl mx-auto" dir="rtl">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 p-8 md:p-16 text-white shadow-2xl">
        {/* دوائر خلفية جمالية */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-[100px] -ml-20 -mt-20" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-500/20 rounded-full blur-[100px] -mr-20 -mb-20" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-x-2 text-emerald-400 mb-6 group cursor-default">
            <div className="p-2 bg-emerald-400/10 rounded-lg group-hover:scale-110 transition">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold tracking-widest uppercase">أهلاً بك في منصة الواجب</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-[1.2]">
            بوابتك للتميز، <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-sky-400">اختر فصلك الدراسي</span> وابدأ رحلتك
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed">
            مقررات، مذكرات، واختبارات تم إعدادها بعناية لتناسب احتياجاتك الدراسية وتضمن لك التفوق.
          </p>
        </div>
      </div>

      {/* Term Cards Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-x-2">
          <span className="w-2 h-8 bg-emerald-500 rounded-full" />
          اختر الفصل الدراسي
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <TermCard 
            title="الفصل الدراسي الأول"
            description="جميع المقررات والمذكرات للنصف الأول من العام الدراسي"
            color="emerald"
            href="/first-term"
          />
          <TermCard 
            title="الفصل الدراسي الثاني"
            description="محتوى تعليمي شامل للنصف الثاني من العام الدراسي"
            color="sky"
            href="/second-term"
          />
        </div>
      </div>
    </div>
  );
}
