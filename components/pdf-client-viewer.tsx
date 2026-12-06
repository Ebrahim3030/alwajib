'use client'

import { useState } from 'react'
import { Worker, Viewer } from '@react-pdf-viewer/core'
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout'
import { Download, ExternalLink, Maximize2, Minimize2, RefreshCw } from 'lucide-react'

import '@react-pdf-viewer/core/lib/styles/index.css'
import '@react-pdf-viewer/default-layout/lib/styles/index.css'

interface PdfClientViewerProps {
  fileUrl: string
  title?: string
}

const PdfClientViewer = ({ fileUrl, title }: PdfClientViewerProps) => {
  const [useIframeFallback, setUseIframeFallback] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    sidebarTabs: (defaultTabs) => [defaultTabs[0]],
  })

  return (
    <div
      className={
        expanded
          ? 'fixed inset-0 z-50 flex flex-col'
          : 'flex flex-col rounded-2xl overflow-hidden'
      }
      style={{
        background: 'var(--bg-1)',
        border: '1px solid var(--bg-line)',
        height: expanded ? '100vh' : '760px',
      }}
    >
      {/* Custom Arabic PDF Toolbar */}
      <div
        className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0"
        style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--bg-line)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="mj-pill mj-pill-mint">ملف PDF</span>
          <span className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
            {title || 'عارض المستندات'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUseIframeFallback((v) => !v)}
            className="mj-btn mj-btn-outline mj-btn-sm"
            title="تبديل وضع العرض"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">{useIframeFallback ? 'العارض التفاعلي' : 'عرض بديل'}</span>
          </button>

          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mj-btn mj-btn-outline mj-btn-sm"
            title="فتح في تبويب جديد"
          >
            <ExternalLink size={14} />
            <span className="hidden sm:inline">فتح</span>
          </a>

          <a
            href={fileUrl}
            download
            className="mj-btn mj-btn-primary mj-btn-sm"
            title="تحميل الملف"
          >
            <Download size={14} />
            <span>تحميل</span>
          </a>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mj-btn mj-btn-outline mj-btn-sm"
            title={expanded ? 'تصغير' : 'ملء الشاشة'}
          >
            {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Viewer Surface */}
      <div className="flex-1 overflow-hidden bg-slate-100" dir="ltr">
        {useIframeFallback ? (
          <iframe src={fileUrl} title={title || 'PDF'} className="w-full h-full border-0" />
        ) : (
          <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
            <Viewer fileUrl={fileUrl} plugins={[defaultLayoutPluginInstance]} theme="light" />
          </Worker>
        )}
      </div>
    </div>
  )
}

export default PdfClientViewer
