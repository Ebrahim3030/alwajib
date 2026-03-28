import Link from "next/link";
import { GraduationCap, School, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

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
    blue: "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100",
  };

  return (
    <Link href={href}>
      <div className={cn(
        "group flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-300 text-center space-y-4 shadow-sm",
        colors[color]
      )}>
        <div className="p-4 rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform">
          {icons[iconType]}
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider opacity-70">{level}</span>
          <h3 className="text-xl font-bold mt-1">{title}</h3>
        </div>
      </div>
    </Link>
  );
};