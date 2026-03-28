// import { redirect } from 'next/navigation'
// import { CheckCircle, Clock } from 'lucide-react'
// import { auth } from '@clerk/nextjs/server'
// import CoursesList from '@/components/course-list'
// import { getDashboardCourses } from '@/actions/get-dashboard-courses'
// import { InfoCard } from './_components/info-card'
// import { GradeCard } from "../../_components/grade-card";

// export default async function Dashboard() {
//   const userId = "user_3A830xm533ptPpeCm9o";

//   if (!userId) {
//    // اترك الكود يكمل ليعرض الصفحة العامة أو الكورسات المتاحة للجميع
// }

//   const { completedCourses, coursesInProgress } = await getDashboardCourses(userId)

//   return (
//     <div className="space-y-4 p-6">
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <InfoCard icon={Clock} label="In Progress" numberOfItems={coursesInProgress.length} />
//         <InfoCard icon={CheckCircle} label="Completed" numberOfItems={completedCourses.length} variant="success" />
//       </div>
//       <CoursesList items={[...coursesInProgress, ...completedCourses]} />
//     </div>
//   )
// }

// app/(dashboard)/(routes)/(root)/page.tsx
import { CheckCircle, Clock, Sparkles } from 'lucide-react'
import CoursesList from '@/components/course-list'
import { getDashboardCourses } from '@/actions/get-dashboard-courses'
import { InfoCard } from './_components/info-card'
import { TermCard} from "./_components/term-card"

export default async function Dashboard() {
  const userId = "user_3A830xm533ptPpeCm9o";
  const { completedCourses, coursesInProgress } = await getDashboardCourses(userId)

  return (
    // أضفنا نص-يمين و اتجاه-يمين لضمان المحاذاة
    <div className="p-6 space-y-8 max-w-7xl mx-auto text-right" dir="rtl">
      
      {/* قسم الترحيب - لاحظ استخدام gap-x-2 سيعمل تلقائياً مع RTL */}
      <div className="flex flex-col gap-y-2">
        <div className="flex items-center gap-x-3">
           <Sparkles className="text-emerald-500 w-6 h-6" />
           <h1 className="text-3xl font-bold text-slate-900">أهلاً بك يا بطل! 👋</h1>
        </div>
        <p className="text-slate-500 font-medium pr-9">مستعد لإنجاز واجباتك اليوم؟</p>
      </div>

      {/* بطاقات الفصول الدراسية */}
      // داخل مكون Dashboard في ملف page.tsx
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TermCard 
          title="الفصل الدراسي الأوّل" 
          color="emerald" 
          href="/first-term"  // التوجيه لصفحة الترم الأول
        />
        <TermCard 
          title="الفصل الدراسي الثاني" 
          color="sky" 
          href="/second-term" // التوجيه لصفحة الترم الثاني
        />
      </div>

      {/* <hr className="border-slate-100" /> */}

      {/* قائمة الكورسات المستمرة */}
      {/* <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800 border-r-4 border-primary pr-3">
          تابع دروسك الحالية:
        </h2>
        {/* مكون CoursesList سيعتمد الآن على تنسيق RTL العام */}
        {/* <CoursesList items={[...coursesInProgress, ...completedCourses]} /> */}
      {/* </div> */} 

    </div>
  )
}