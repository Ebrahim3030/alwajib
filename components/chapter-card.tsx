"use client";

import Link from "next/link";
import { FileText, PlayCircle, BookOpen, LockOpen, Lock } from "lucide-react";

interface ChapterCardProps {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  isFree: boolean;
  pdfUrl: string | null;
  videoUrl: string | null;
}

export const ChapterCard = ({
  id,
  courseId,
  title,
  description,
  isFree,
  pdfUrl,
  videoUrl,
}: ChapterCardProps) => {
  
  // Notice: We removed the blank tab logic. Everyone goes to the beautifully designed chapter page!
  return (
    <Link 
      href={`/courses/${courseId}/chapters/${id}`} 
      className="group block h-full"
    >
      <div className="relative flex flex-col justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-emerald-200 hover:-translate-y-1 h-full min-h-[180px]">
        
        {/* Top Icons */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {pdfUrl && (
              <div className="p-2 bg-rose-50 text-rose-500 rounded-xl">
                <FileText className="w-5 h-5" />
              </div>
            )}
            {videoUrl && (
              <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl">
                <PlayCircle className="w-5 h-5" />
              </div>
            )}
            {!pdfUrl && !videoUrl && (
              <div className="p-2 bg-emerald-50 text-emerald-500 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
            )}
          </div>

          {/* Badges */}
          {isFree ? (
             <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
               <LockOpen className="w-3 h-3" /> Free
             </div>
          ) : (
             <div className="flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
               <Lock className="w-3 h-3" /> Premium
             </div>
          )}
        </div>

        {/* Title & Description */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
            {title}
          </h3>
          {description && (
            <div className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {description.replace(/<[^>]*>?/gm, '')}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};