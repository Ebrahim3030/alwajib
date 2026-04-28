import Image from 'next/image'
import Link from 'next/link'
import { FileText } from 'lucide-react'
import { formatPrice } from '@/lib/format'

type CourseCardProps = {
  id: string
  title: string
  imageUrl: string
  chaptersLength: number
  price: number
  progress: number | null
  category: string
}

export default function CourseCard({ id, title, imageUrl, chaptersLength, price, progress, category }: CourseCardProps) {
  return (
    <Link href={`/courses/${id}`} className="mj-mat-card" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}>
      <div className="mj-mat-cover" style={{ height: 160, position: 'relative' }}>
        <Image
          fill
          className="object-cover"
          alt={title}
          src={imageUrl || '/vercel.svg'}
          style={{ borderRadius: '20px 20px 0 0' }}
        />
      </div>
      <div className="mj-mat-body">
        <div className="mj-mat-meta">{category}</div>
        <div className="mj-mat-title" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {title}
        </div>
        <div className="mj-mat-foot">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--fg-3)', fontWeight: 600 }}>
            <FileText size={14} /> {chaptersLength} محتوى
          </span>
          <span className={`mj-mat-price ${price === 0 ? 'free' : ''}`}>
            {price === 0 ? 'مجاني' : formatPrice(price)}
          </span>
        </div>
      </div>
    </Link>
  )
}
