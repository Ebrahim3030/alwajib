import { GradeCard } from "@/components/grade-card";
import { ArrowRight } from "lucide-react";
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
      <div className="flex items-center justify-between border-b pb-5">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{termTitle} 📚</h1>
          <p className="text-slate-500 mt-2">اختر صفك الدراسي للوصول للمواد والكتب</p>
        </div>
        <Link href="/" className="flex items-center gap-x-2 text-emerald-600 hover:text-emerald-700 font-medium transition">
          <span>العودة للرئيسية</span>
          <ArrowRight className="w-5 h-5 rotate-180" />
        </Link>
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