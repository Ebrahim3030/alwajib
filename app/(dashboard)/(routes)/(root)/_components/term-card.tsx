// app/(dashboard)/_components/term-card.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface TermCardProps {
  title: string;
  description: string;
  color: "emerald" | "sky";
  href: string;
}

export const TermCard = ({ title, description, color, href }: TermCardProps) => {
  const styles = {
    emerald: "from-emerald-500 via-emerald-600 to-teal-700 shadow-emerald-500/30 hover:shadow-emerald-500/50",
    sky: "from-sky-500 via-blue-600 to-indigo-700 shadow-sky-500/30 hover:shadow-sky-500/50",
  };

  return (
    <Link href={href} className="block w-full">
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 80 }}
        className={cn(
          "relative group overflow-hidden rounded-[2.5rem] p-8 min-h-[260px] flex flex-col justify-between text-white bg-gradient-to-br transition-all duration-500 shadow-2xl border border-white/10",
          styles[color]
        )}
      >
        {/* خلفية جمالية متوهجة */}
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* أيقونة الخلفية الكبيرة */}
        {/* <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-125 group-hover:-rotate-12 transition-all duration-700">
          <BookOpen size={200} />
        </div> */}

        <div className="relative z-10 space-y-5">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-3xl font-black mb-2 tracking-tight">{title}</h3>
            <p className="text-white/80 font-medium leading-relaxed max-w-[90%]">{description}</p>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between mt-8 pt-6 border-t border-white/10">
          <span className="font-bold text-sm bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10">
            تصفح المقررات
          </span>
          <div className="bg-white text-slate-900 p-3.5 rounded-full group-hover:-translate-x-3 transition-transform duration-300 shadow-lg">
            <ArrowLeft className="w-5 h-5" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};