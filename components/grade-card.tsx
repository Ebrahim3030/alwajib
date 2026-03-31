"use client";

import Link from "next/link";
import { GraduationCap, School, BookOpen, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GradeCardProps {
  level: string;
  title: string;
  href: string;
  iconType: "elementary" | "middle" | "high";
  color: "blue" | "orange" | "purple";
}

export const GradeCard = ({ level, title, href, iconType, color }: GradeCardProps) => {
  const icons = {
    elementary: <BookOpen className="w-8 h-8" />,
    middle: <School className="w-8 h-8" />,
    high: <GraduationCap className="w-8 h-8" />,
  };

  const colors = {
    blue: "hover:border-blue-500 bg-blue-50/50 text-blue-700 shadow-blue-100",
    orange: "hover:border-orange-500 bg-orange-50/50 text-orange-700 shadow-orange-100",
    purple: "hover:border-purple-500 bg-purple-50/50 text-purple-700 shadow-purple-100",
  };

  return (
    <Link href={href}>
      <motion.div 
        whileHover={{ y: -5 }}
        className={cn(
          "group relative flex flex-col items-center p-8 rounded-[2rem] border-2 border-transparent transition-all duration-300 text-center space-y-4 shadow-sm",
          colors[color]
        )}
      >
        <div className="p-5 rounded-2xl bg-white shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          {icons[iconType]}
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">{level}</span>
          <h3 className="text-xl font-extrabold mt-1 group-hover:text-slate-900 transition-colors">{title}</h3>
        </div>
        <div className="flex items-center gap-x-1 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
          <span>عرض المواد</span>
          <ChevronLeft className="w-4 h-4" />
        </div>
      </motion.div>
    </Link>
  );
};