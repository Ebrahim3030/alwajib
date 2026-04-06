// app/(course)/courses/[courseId]/_components/chapter-card.tsx
"use client";

import Link from "next/link";
import { FileText, PlayCircle, BookOpen, LockOpen, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChapterCardProps {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  isFree: boolean;
  hasPdf: boolean;
  hasVideo: boolean;
}

export const ChapterCard = ({
  id,
  courseId,
  title,
  description,
  isFree,
  hasPdf,
  hasVideo,
}: ChapterCardProps) => {
  return (
    <Link href={`/courses/${courseId}/chapters/${id}`} className="group block">
      <div className="relative flex flex-col justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200 hover:-translate-y-1 h-full min-h-[180px]">
        
        {/* الأيقونات العلوية لتوضيح نوع المحتوى */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {hasPdf && (
              <div className="p-2 bg-rose-50 text-rose-500 rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
            )}
            {hasVideo && (
              <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl">
                <PlayCircle className="w-5 h-5" />
              </div>
            )}
            {!hasPdf && !hasVideo && (
              <div className="p-2 bg-emerald-50 text-emerald-500 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
            )}
          </div>

          {/* شارة مجاني / مدفوع */}
          {isFree ? (
             <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
               <LockOpen className="w-3 h-3" /> مجاني
             </div>
          ) : (
             <div className="flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
               <Lock className="w-3 h-3" /> مدفوع
             </div>
          )}
        </div>

        {/* عنوان الفصل ووصفه */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
            {title}
          </h3>
          {description && (
            <div 
              className="text-sm text-slate-500 line-clamp-2 leading-relaxed"
              // ملاحظة: إذا كان الوصف يأتي كـ HTML من مكتبة التعديل، يمكنك استخدام dangerouslySetInnerHTML
              // dangerouslySetInnerHTML={{ __html: description }}
            >
              {description.replace(/<[^>]*>?/gm, '') /* إزالة علامات HTML إذا كانت موجودة لعرض نص نقي */}
            </div>
          )}
        </div>

        {/* زر سفلي وهمي للجمالية */}
        <div className="mt-6 pt-4 border-t border-slate-50 flex items-center text-emerald-600 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          <span>عرض المحتوى</span>
          <span className="mr-2">←</span>
        </div>
      </div>
    </Link>
  );
};