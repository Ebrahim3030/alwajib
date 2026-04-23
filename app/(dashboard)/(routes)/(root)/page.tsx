import { auth } from "@clerk/nextjs/server";
import { Sparkles, Calendar, FileText, Video, BookCheck, BellRing } from "lucide-react";
import Link from "next/link";

import { getDashboardCourses } from "@/actions/get-dashboard-courses";
import { TermCard } from "./_components/term-card";

// مكون فرعي للأقسام السريعة (Quick Access)
const QuickAccessCard = ({ icon: Icon, title, href, color }: any) => (
  <Link href={href} className="group flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all hover:-translate-y-1">
    <div className={`p-4 rounded-2xl mb-4 transition-colors ${color}`}>
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{title}</h3>
  </Link>
);

export default async function Dashboard() {
  // 1. جلب هوية المستخدم بالطريقة الصحيحة وبدون طرد
  const { userId } = await auth(); 

  // 2. تجهيز متغيرات الدورات (في حال أردت عرضها للطلاب المسجلين لاحقاً)
  // let completedCourses: any[] = [];
  // let coursesInProgress: any[] = [];

  // 3. نجلب بيانات "متابعة الدراسة" فقط إذا كان الزائر يمتلك حساباً
  if (userId) {
    const dashboardData = await getDashboardCourses(userId);
    // completedCourses = dashboardData.completedCourses;
    // coursesInProgress = dashboardData.coursesInProgress;
  }

  return (
    <div className="p-6 md:p-10 space-y-16 max-w-7xl mx-auto" dir="rtl">
      
      {/* 1. Hero Section (تم الحفاظ على التصميم الفخم) */}
      <div className="relative overflow-hidden rounded-[3rem] bg-slate-950 p-10 md:p-20 text-white shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] -ml-40 -mb-40 pointer-events-none" />
        {/* <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5 pointer-events-none" /> */}

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-x-2 text-emerald-400 mb-8 px-4 py-2 bg-emerald-400/10 rounded-full border border-emerald-400/20 backdrop-blur-md cursor-default">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="text-sm font-bold tracking-widest uppercase">منصة الواجب التعليمية</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.3] tracking-tight">
            طريقك نحو <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400">التفوق الدراسي</span> يبدأ من هنا
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
            مذكرات، نماذج اختبارات، وشروحات مبسطة لجميع المراحل. اختر وجهتك وابدأ المذاكرة بذكاء.
          </p>
        </div>
      </div>

      {/* 2. Quick Access Section (الوصول السريع) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full" /> الوصول السريع
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <QuickAccessCard 
            icon={BookCheck} title="نماذج اختبارات" href="/search?category=exams" 
            color="bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white" 
          />
          <QuickAccessCard 
            icon={FileText} title="مذكرات وملخصات" href="/search?category=summaries" 
            color="bg-sky-100 text-sky-600 group-hover:bg-sky-600 group-hover:text-white" 
          />
          <QuickAccessCard 
            icon={Video} title="شروحات فيديو" href="/search?category=video" 
            color="bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white" 
          />
          <QuickAccessCard 
            icon={BellRing} title="المراجعة النهائية" href="/search?category=final" 
            color="bg-amber-100 text-amber-600 group-hover:bg-amber-600 group-hover:text-white" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 3. Term Cards Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-sky-500 rounded-full" /> المسارات الدراسية
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TermCard 
              title="الفصل الدراسي الأول"
              description="مقررات ومذكرات النصف الأول بتنظيم يسهل عليك المذاكرة."
              color="emerald"
              href="/first-term"
            />
            <TermCard 
              title="الفصل الدراسي الثاني"
              description="محتوى شامل ومحدث استعداداً للاختبارات النهائية."
              color="sky"
              href="/second-term"
            />
          </div>
        </div>

        {/* 4. Educational Timeline/Widget */}
        <div className="lg:col-span-1 space-y-6">
           <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full" /> التقويم الدراسي
            </h2>
          </div>
          
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 h-full flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500">اليوم</p>
                <p className="font-black text-slate-800">{new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>

            {/* عداد الإجازات والاختبارات */}
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center border border-slate-100">
                <span className="font-bold text-slate-700">الاختبارات النهائية</span>
                <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-sm font-black">متبقي 45 يوم</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center border border-slate-100">
                <span className="font-bold text-slate-700">إجازة نهاية العام</span>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-black">متبقي 60 يوم</span>
              </div>
            </div>

            {/* بانر الانضمام للمجتمع */}
            <div className="mt-auto pt-6">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white text-center shadow-lg shadow-purple-500/30">
                <h3 className="font-black mb-2">انضم لمجتمع الواجب</h3>
                <p className="text-white/80 text-sm mb-4">احصل على أحدث التلخيصات فور نزولها</p>
                <button className="w-full bg-white text-purple-600 font-bold py-2 rounded-xl hover:bg-slate-50 transition-colors">
                  قناة التليجرام
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}