// app/(dashboard)/_components/grade-card.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpenText } from "lucide-react";
import { cn } from "@/lib/utils";

interface GradeCardProps {
  title: string;
  color: "emerald" | "sky";
  href: string; // غيرنا onClick إلى href
  icon?: React.ReactNode;
}

export const GradeCard = ({ title, color, href, icon }: GradeCardProps) => {
  const bgColors = color === 'emerald' 
    ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200"
    : "bg-sky-500 hover:bg-sky-600 shadow-sky-200";

  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "group cursor-pointer rounded-3xl p-8 flex flex-col items-center gap-y-4 transition-all shadow-xl text-white",
          bgColors
        )}
      >
        <div className="rounded-full bg-white/20 p-4 backdrop-blur-sm">
          {icon || <BookOpenText className="w-12 h-12" />}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <div className="flex items-center gap-x-2 opacity-0 group-hover:opacity-100 transition">
          <span className="text-sm font-medium">ابدأ الآن</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </motion.div>
    </Link>
  );
};