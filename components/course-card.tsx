import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, FileText, LayoutDashboard } from 'lucide-react'
import { formatPrice } from '@/lib/format'
import { IconBadge } from './icon-badge'

type CourseCardProps = {
  id: string;
  title: string;
  imageUrl: string;
  pdfUrl: string;
  chaptersLength: number;
  price: number;
  progress: number | null;
  category: string;
}

export default function CourseCard({ id, title, imageUrl, pdfUrl, chaptersLength, price, progress, category }: CourseCardProps) {
  const targetHref = pdfUrl ? `/courses/${id}/view` : `/courses/${id}`;

  return (
    <Link href={targetHref} target='_blank'>
      <div className="group h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 transition hover:shadow-xl hover:border-emerald-200">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          <Image fill className="object-cover transition duration-500 group-hover:scale-110" alt={title} src={imageUrl || "/vercel.svg"} />
          {pdfUrl && (
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-red-600 px-2 py-1 rounded-lg shadow-sm flex items-center gap-x-1 text-[10px] font-bold">
              <FileText className="h-3 w-3" />
              PDF
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="flex flex-col p-3">
          <div className="text-xs font-semibold text-emerald-600 mb-1 px-2 py-0.5 bg-emerald-50 w-fit rounded-full">
            {category}
          </div>
          <div className="line-clamp-2 text-md font-bold text-slate-800 transition group-hover:text-emerald-700 h-12">
            {title}
          </div>
          
          <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
             <div className="flex items-center gap-x-1.5 text-slate-500">
               <div className="p-1.5 bg-slate-100 rounded-md">
                 <BookOpen className="h-3.5 w-3.5" />
               </div>
               <span className="text-xs font-medium">{chaptersLength} درس</span>
             </div>

             <p className="text-md font-black text-slate-900">
                {price === 0 ? <span className="text-emerald-600">مجاني</span> : formatPrice(price)}
             </p>
          </div>
        </div>
      </div>
    </Link>
  )
}