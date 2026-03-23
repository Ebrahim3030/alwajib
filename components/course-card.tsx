import Image from 'next/image'
import Link from 'next/link'
import { BookOpenIcon, FileTextIcon } from 'lucide-react'
import { formatPrice } from '@/lib/format'
import { IconBadge } from './icon-badge'
import { CourseProgress } from './course-progress'


const fallbackImage="/vercel.svg";
type CourseCardProps = {
  id: string
  title: string
  imageUrl: string
  pdfUrl: string
  chaptersLength: number
  price: number
  progress: number | null
  category: string
}

export default function CourseCard({
  id,
  title,
  imageUrl,
  pdfUrl,
  chaptersLength,
  price,
  progress,
  category,
}: CourseCardProps) {
  const targetHref = pdfUrl ? `/courses/${id}/view` : `/grade-one`;
 return (
    <Link href={targetHref} target='_blank'>
      <div className="group h-full overflow-hidden rounded-lg border p-3 transition hover:shadow-sm">
        {/* حاوية الصورة */}
        <div className="relative aspect-video w-full overflow-hidden rounded-md">
          <Image 
            fill 
            className="object-cover transition group-hover:scale-105" 
            alt={title} 
            src={imageUrl || fallbackImage}
          />
          {/* علامة توضيحية اختيارية تظهر أن هذا ملف PDF (مثل واجباتي) */}
          {pdfUrl && (
            <div className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-md shadow-md">
               <FileTextIcon className="h-4 w-4" />
            </div>
          )}
        </div>
s
        <div className="flex flex-col pt-2">
          <div className="line-clamp-2 text-lg font-medium transition group-hover:text-primary md:text-base">
            {title}
          </div>
          <p className="text-xs text-muted-foreground">{category}</p>
          
          <div className="my-3 flex items-center gap-x-1 text-sm md:text-xs">
            <div className="flex items-center gap-x-1 text-slate-500">
              <IconBadge size="sm" icon={BookOpenIcon} />
              <span>
                {chaptersLength} {chaptersLength === 1 ? 'Chapter' : 'Chapters'}
              </span>
            </div>
          </div>

          {progress !== null ? (
            <CourseProgress variant={progress === 100 ? 'success' : 'default'} size="sm" value={progress} />
          ) : (
             <div className="flex items-center justify-between">
                <p className="text-md font-medium text-slate-700 md:text-sm">
                  {price === 0 ? "Free" : formatPrice(price)}
                </p>
                {/* إشارة بصرية أن المحتوى متاح كـ PDF */}
                {pdfUrl && <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-600">PDF Ready</span>}
             </div>
          )}
        </div>
      </div>
    </Link>
  )
}
