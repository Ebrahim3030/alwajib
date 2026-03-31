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
    emerald: "from-emerald-500 to-teal-600 shadow-emerald-200 hover:shadow-emerald-300",
    sky: "from-sky-500 to-blue-600 shadow-sky-200 hover:shadow-sky-300",
  };

  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -8 }}
        className={cn(
          "relative group overflow-hidden rounded-[2.5rem] p-8 min-h-[250px] flex flex-col justify-between text-white bg-gradient-to-br transition-all duration-500 shadow-xl",
          styles[color]
        )}
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-700">
          <BookOpen size={180} />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-3xl font-black mb-2">{title}</h3>
            <p className="text-white/80 font-medium leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between mt-6 pt-6 border-t border-white/10">
          <span className="font-bold text-sm bg-white/10 px-4 py-2 rounded-full">تصفح المقررات</span>
          <div className="bg-white text-slate-900 p-3 rounded-full group-hover:-translate-x-2 transition-transform shadow-lg">
            <ArrowLeft className="w-5 h-5" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};