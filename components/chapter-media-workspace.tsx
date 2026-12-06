'use client'

import { useMemo, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Download, ExternalLink, File, FileText, Link2, PlayCircle, Video } from 'lucide-react'
import { CustomVideoPlayer } from '@/components/custom-video-player'
import { PdfViewerWrapper } from '@/components/pdf-viewer-wrapper'
import { useConfettiStore } from '@/hooks/use-confetti'

export interface MediaResourceItem {
  id: string
  title: string
  url: string
  type: 'PDF' | 'VIDEO' | 'FILE' | 'LINK'
  description?: string | null
  playbackId?: string | null
}

interface ChapterMediaWorkspaceProps {
  resources: MediaResourceItem[]
  courseId: string
  chapterId: string
  nextChapterId?: string
  isSignedIn: boolean
}

type FilterTab = 'ALL' | 'VIDEO' | 'PDF' | 'OTHER'

export function ChapterMediaWorkspace({
  resources,
  courseId,
  chapterId,
  nextChapterId,
  isSignedIn,
}: ChapterMediaWorkspaceProps) {
  const router = useRouter()
  const confetti = useConfettiStore()

  const videos = useMemo(() => resources.filter((r) => r.type === 'VIDEO'), [resources])
  const pdfs = useMemo(() => resources.filter((r) => r.type === 'PDF'), [resources])
  const others = useMemo(
    () => resources.filter((r) => r.type === 'FILE' || r.type === 'LINK'),
    [resources],
  )

  const [tab, setTab] = useState<FilterTab>('ALL')
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (videos[0]) return videos[0].id
    if (pdfs[0]) return pdfs[0].id
    return resources[0]?.id ?? null
  })

  const activeItem = useMemo(
    () => resources.find((r) => r.id === selectedId) ?? resources[0] ?? null,
    [resources, selectedId],
  )

  const filteredList = useMemo(() => {
    if (tab === 'VIDEO') return videos
    if (tab === 'PDF') return pdfs
    if (tab === 'OTHER') return others
    return resources
  }, [tab, videos, pdfs, others, resources])

  const handleVideoEnd = async () => {
    if (!isSignedIn) return
    try {
      await axios.put(`/api/courses/${courseId}/chapters/${chapterId}/progress`, {
        isCompleted: true,
      })
      if (!nextChapterId) confetti.onOpen()
      toast.success('تم تسجيل إتمام الدرس بنجاح')
      router.refresh()
    } catch {
      // Ignore silent auto-progress errors
    }
  }

  if (resources.length === 0) {
    return (
      <div
        className="rounded-3xl p-10 text-center"
        style={{ background: 'var(--bg-2)', border: '1.5px dashed var(--bg-line)' }}
      >
        <FileText className="mx-auto mb-3" size={36} color="var(--fg-4)" />
        <h3 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
          لا توجد ملفات أو وسائط مرفوعة لهذا الفصل بعد
        </h3>
        <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
          يمكن لمعلم المادة إضافة فيديوهات وملفات PDF ومذكرات من لوحة المعلم.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filter tabs + Playlist */}
      <div
        className="rounded-3xl p-5"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="text-base font-extrabold" style={{ color: 'var(--fg-1)' }}>
            محتويات ووسائط الفصل ({resources.length})
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('ALL')}
              className={`mj-btn mj-btn-sm ${tab === 'ALL' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
            >
              الكل ({resources.length})
            </button>
            {videos.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('VIDEO')}
                className={`mj-btn mj-btn-sm ${tab === 'VIDEO' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
              >
                <Video size={14} /> فيديو ({videos.length})
              </button>
            )}
            {pdfs.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('PDF')}
                className={`mj-btn mj-btn-sm ${tab === 'PDF' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
              >
                <FileText size={14} /> PDF ({pdfs.length})
              </button>
            )}
            {others.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('OTHER')}
                className={`mj-btn mj-btn-sm ${tab === 'OTHER' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
              >
                <File size={14} /> ملفات وروابط ({others.length})
              </button>
            )}
          </div>
        </div>

        {/* Clickable media selector cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredList.map((item) => {
            const active = activeItem?.id === item.id
            const Icon =
              item.type === 'VIDEO'
                ? PlayCircle
                : item.type === 'PDF'
                  ? FileText
                  : item.type === 'LINK'
                    ? Link2
                    : File

            const badgeClass =
              item.type === 'VIDEO'
                ? 'mj-pill-amber'
                : item.type === 'PDF'
                  ? 'mj-pill-coral'
                  : 'mj-pill-mint'

            const typeLabel =
              item.type === 'VIDEO'
                ? 'فيديو'
                : item.type === 'PDF'
                  ? 'PDF'
                  : item.type === 'LINK'
                    ? 'رابط'
                    : 'ملف'

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className="p-3.5 rounded-2xl text-right flex items-center gap-3 transition-all"
                style={{
                  background: active ? 'rgba(255,200,61,0.12)' : 'var(--bg-1)',
                  border: `1.5px solid ${active ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl grid place-items-center shrink-0"
                  style={{
                    background: active ? 'var(--brand-amber)' : 'var(--bg-2)',
                    color: active ? '#1A2440' : 'var(--brand-amber)',
                  }}
                >
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                    {item.title}
                  </div>
                  <div className="mt-1">
                    <span className={`mj-pill ${badgeClass}`} style={{ padding: '2px 8px', fontSize: 10 }}>
                      {typeLabel}
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Viewer */}
      {activeItem && activeItem.type === 'VIDEO' && (
        <CustomVideoPlayer
          url={activeItem.url}
          title={activeItem.title}
          playbackId={activeItem.playbackId}
          onEnded={handleVideoEnd}
        />
      )}

      {activeItem && activeItem.type === 'PDF' && (
        <PdfViewerWrapper url={activeItem.url} title={activeItem.title} />
      )}

      {activeItem && (activeItem.type === 'FILE' || activeItem.type === 'LINK') && (
        <div
          className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl grid place-items-center shrink-0"
              style={{ background: 'var(--brand-mint-soft)', color: 'var(--brand-mint)' }}
            >
              {activeItem.type === 'LINK' ? <Link2 size={22} /> : <File size={22} />}
            </div>
            <div>
              <h3 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                {activeItem.title}
              </h3>
              {activeItem.description && (
                <p className="text-xs mt-1" style={{ color: 'var(--fg-3)' }}>
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activeItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mj-btn mj-btn-primary"
            >
              {activeItem.type === 'LINK' ? (
                <>
                  <ExternalLink size={16} /> فتح الرابط
                </>
              ) : (
                <>
                  <Download size={16} /> تحميل الملف
                </>
              )}
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
