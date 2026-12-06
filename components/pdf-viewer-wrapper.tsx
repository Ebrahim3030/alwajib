'use client'

import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

const PdfClientViewer = dynamic(() => import('@/components/pdf-client-viewer'), {
  ssr: false,
  loading: () => (
    <div
      className="h-[640px] w-full flex flex-col items-center justify-center gap-3 rounded-2xl"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)', color: 'var(--fg-3)' }}
    >
      <Loader2 className="animate-spin" size={28} color="var(--brand-amber)" />
      <span className="text-sm font-bold">جاري تحميل عارض ملفات PDF...</span>
    </div>
  ),
})

export const PdfViewerWrapper = ({ url, title }: { url: string; title?: string }) => {
  return (
    <div className="w-full">
      <PdfClientViewer fileUrl={url} title={title} />
    </div>
  )
}
