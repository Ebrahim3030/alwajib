'use client'

import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { ChapterResource, ResourceType } from '@prisma/client'
import { ExternalLink, File, FileText, Link2, Loader2, PlusCircle, Trash2, Upload, Video } from 'lucide-react'
import { FileUpload } from '@/components/file-upload'
import { Input } from '@/components/ui/input'

interface ChapterResourcesFormProps {
  courseId: string
  chapterId: string
  initialResources: ChapterResource[]
}

export function ChapterResourcesForm({
  courseId,
  chapterId,
  initialResources,
}: ChapterResourcesFormProps) {
  const router = useRouter()
  const [isAdding, setIsAdding] = useState(false)
  const [inputMode, setInputMode] = useState<'upload' | 'url'>('upload')
  const [resourceType, setResourceType] = useState<ResourceType>('PDF')
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const endpoint =
    resourceType === 'PDF'
      ? 'chapterPdf'
      : resourceType === 'VIDEO'
        ? 'chapterVideo'
        : 'chapterFile'

  const saveResource = async (targetUrl: string) => {
    const cleanTitle =
      title.trim() ||
      (resourceType === 'PDF'
        ? 'ملف PDF تعليمي'
        : resourceType === 'VIDEO'
          ? 'شرح فيديو'
          : resourceType === 'LINK'
            ? 'رابط إثرائي'
            : 'ملف مرفق')

    try {
      setSaving(true)
      await axios.post(`/api/courses/${courseId}/chapters/${chapterId}/resources`, {
        title: cleanTitle,
        url: targetUrl,
        type: resourceType,
      })
      toast.success('تمت إضافة الوسيط بنجاح')
      setTitle('')
      setUrl('')
      setIsAdding(false)
      router.refresh()
    } catch {
      toast.error('تعذر إضافة الوسيط')
    } finally {
      setSaving(false)
    }
  }

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) {
      toast.error('يرجى إدخال الرابط')
      return
    }
    await saveResource(url.trim())
  }

  const handleDelete = async (resourceId: string) => {
    try {
      setDeletingId(resourceId)
      await axios.delete(`/api/courses/${courseId}/chapters/${chapterId}/resources/${resourceId}`)
      toast.success('تم حذف الوسيط')
      router.refresh()
    } catch {
      toast.error('تعذر حذف الوسيط')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-extrabold" style={{ color: 'var(--fg-1)' }}>
            ملفات ووسائط الفصل ({initialResources.length})
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--fg-3)' }}>
            يمكنك إضافة أكثر من ملف PDF وفيديو وملفات متنوعة لنفس الفصل
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding((v) => !v)}
          className="mj-btn mj-btn-primary mj-btn-sm shrink-0"
        >
          {isAdding ? 'إلغاء' : (
            <>
              <PlusCircle size={15} /> إضافة ملف أو فيديو
            </>
          )}
        </button>
      </div>

      {isAdding && (
        <div
          className="rounded-2xl p-4 mb-5 space-y-4"
          style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
        >
          {/* Resource type */}
          <div>
            <label className="block text-xs font-bold mb-2" style={{ color: 'var(--fg-2)' }}>
              نوع الوسيط
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { id: 'PDF', label: 'ملف PDF', Icon: FileText },
                  { id: 'VIDEO', label: 'فيديو', Icon: Video },
                  { id: 'FILE', label: 'ملف عام', Icon: File },
                  { id: 'LINK', label: 'رابط خارجي', Icon: Link2 },
                ] as const
              ).map((item) => {
                const active = resourceType === item.id
                const Icon = item.Icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setResourceType(item.id)
                      if (item.id === 'LINK') setInputMode('url')
                    }}
                    className="py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                    style={{
                      background: active ? 'var(--brand-amber)' : 'var(--bg-2)',
                      color: active ? '#1A2440' : 'var(--fg-2)',
                      border: `1px solid ${active ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                    }}
                  >
                    <Icon size={14} /> {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold mb-1.5" style={{ color: 'var(--fg-2)' }}>
              عنوان الملف أو الفيديو
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: مذكرة الشرح - الجزء الأول"
              disabled={saving}
            />
          </div>

          {/* Upload vs URL toggle */}
          {resourceType !== 'LINK' && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInputMode('upload')}
                className={`mj-btn mj-btn-sm ${inputMode === 'upload' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
              >
                <Upload size={13} /> رفع ملف من الجهاز
              </button>
              <button
                type="button"
                onClick={() => setInputMode('url')}
                className={`mj-btn mj-btn-sm ${inputMode === 'url' ? 'mj-btn-primary' : 'mj-btn-outline'}`}
              >
                <Link2 size={13} /> إدخال رابط مباشر (أو يوتيوب)
              </button>
            </div>
          )}

          {inputMode === 'upload' && resourceType !== 'LINK' ? (
            <div>
              <FileUpload
                endpoint={endpoint}
                onChange={(uploadedUrl) => {
                  if (uploadedUrl) {
                    saveResource(uploadedUrl)
                  }
                }}
              />
            </div>
          ) : (
            <form onSubmit={handleUrlSubmit} className="space-y-3">
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={
                  resourceType === 'VIDEO'
                    ? 'https://www.youtube.com/watch?v=... أو رابط MP4 مباشر'
                    : 'https://example.com/file.pdf'
                }
                dir="ltr"
                disabled={saving}
              />
              <button
                type="submit"
                disabled={saving || !url.trim()}
                className="mj-btn mj-btn-primary mj-btn-sm"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <PlusCircle size={14} />}
                حفظ الرابط
              </button>
            </form>
          )}
        </div>
      )}

      {/* Existing Resources List */}
      {initialResources.length === 0 ? (
        <div className="py-8 text-center text-sm" style={{ color: 'var(--fg-3)' }}>
          لا توجد ملفات أو فيديوهات مضافة في هذا الفصل حتى الآن.
        </div>
      ) : (
        <div className="space-y-2.5">
          {initialResources.map((res) => {
            const Icon =
              res.type === 'VIDEO'
                ? Video
                : res.type === 'PDF'
                  ? FileText
                  : res.type === 'LINK'
                    ? Link2
                    : File

            return (
              <div
                key={res.id}
                className="p-3.5 rounded-xl flex items-center justify-between gap-3"
                style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-lg grid place-items-center shrink-0"
                    style={{ background: 'var(--bg-2)', color: 'var(--brand-amber)' }}
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate" style={{ color: 'var(--fg-1)' }}>
                      {res.title}
                    </div>
                    <div className="text-[11px] truncate" style={{ color: 'var(--fg-3)' }} dir="ltr">
                      {res.type} · {res.url}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-white/10"
                    title="معاينة"
                  >
                    <ExternalLink size={15} color="var(--fg-2)" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(res.id)}
                    disabled={deletingId === res.id}
                    className="p-2 rounded-lg hover:bg-rose-500/15"
                    title="حذف"
                  >
                    {deletingId === res.id ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} color="#F87171" />
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
