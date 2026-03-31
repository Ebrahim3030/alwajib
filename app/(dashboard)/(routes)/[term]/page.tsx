import { GradeCard } from "@/components/grade-card";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface TermPageProps {
  params: Promise<{ term: string }>;
}

const TermPage = async ({ params }: TermPageProps) => {
  const { term } = await params;

  // التحقق من صحة الترم في الرابط
  const isFirstTerm = term === "first-term";
  const isSecondTerm = term === "second-term";

  if (!isFirstTerm && !isSecondTerm) {
    return notFound();
  }

  const termTitle = isFirstTerm ? "الفصل الدراسي الأول" : "الفصل الدراسي الثاني";

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto text-right" dir="rtl">
      {/* الهيدر */}

      <div className="relative bg-slate-900 rounded-[2.5rem] p-10 overflow-hidden text-white mb-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-x-2 text-emerald-400 mb-4">
              <BookOpen className="w-5 h-5" />
              <span className="text-sm font-bold tracking-widest uppercase">مكتبة الواجب</span>
            </div>
            <h1 className="text-4xl font-black">{termTitle}</h1>
            <p className="text-slate-400 mt-3 font-medium">كل ما تحتاجه من كتب وشروحات ومذكرات في مكان واحد</p>
          </div>
          <Link href="/" className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl border border-white/10 transition flex items-center gap-x-2 text-sm font-bold">
            العودة للرئيسية
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
      <div className="space-y-10">
        {/* المرحلة الابتدائية */}
        <section>
          <h2 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-x-2">
            <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
            المرحلة الابتدائية
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((grade) => (
              <GradeCard 
                key={grade}
                level="ابتدائي"
                title={`الصف ${grade === 1 ? 'الأول' : grade === 2 ? 'الثاني' : grade === 3 ? 'الثالث' : grade === 4 ? 'الرابع' : grade === 5 ? 'الخامس' : 'السادس'}`}
                // تعديل الرابط ليكون ديناميكياً: /[term]/[grade]
                href={`/${term}/${grade}`} 
                iconType="elementary"
                color="blue"
              />
            ))}
          </div>
        </section>

        {/* المرحلة الإعدادية */}
        <section>
          <h2 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-x-2">
            <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
            المرحلة الإعدادية
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[7, 8, 9].map((grade) => (
              <GradeCard 
                key={grade}
                level="إعدادي"
                title={`الصف ${grade === 7 ? 'الأول' : grade === 8 ? 'الثاني' : 'الثالث'}`}
                href={`/${term}/${grade}`}
                iconType="middle"
                color="orange"
              />
            ))}
          </div>
        </section>

        {/* المرحلة الثانوية */}
        <section>
          <h2 className="text-xl font-bold text-slate-700 mb-6 flex items-center gap-x-2">
            <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
            المرحلة الثانوية
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[10, 11, 12].map((grade) => (
              <GradeCard 
                key={grade}
                level="ثانوي"
                title={`الصف ${grade === 10 ? 'الأول' : grade === 11 ? 'الثاني' : 'الثالث'}`}
                href={`/${term}/${grade}`}
                iconType="high"
                color="purple"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermPage;