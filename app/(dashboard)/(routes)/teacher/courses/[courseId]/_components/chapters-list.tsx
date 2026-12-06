'use client'

import { Chapter } from '@prisma/client'
import { useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd'
import { Grip, Pencil } from 'lucide-react'

interface ChaptersListProps {
  items: Chapter[]
  onReorder: (updateData: { id: string; position: number }[]) => void
  onEdit: (id: string) => void
}

export const ChaptersList = ({ items, onReorder, onEdit }: ChaptersListProps) => {
  const [isMounted, setIsMounted] = useState(false)
  const [chapters, setChapters] = useState(items)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    setChapters(items)
  }, [items])

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const reordered = Array.from(chapters)
    const [reorderedItem] = reordered.splice(result.source.index, 1)
    reordered.splice(result.destination.index, 0, reorderedItem)

    setChapters(reordered)

    const bulkUpdateData = reordered.map((chapter, idx) => ({
      id: chapter.id,
      position: idx + 1,
    }))

    onReorder(bulkUpdateData)
  }

  if (!isMounted) {
    return null
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="chapters">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>
            {chapters.map((chapter, index) => (
              <Draggable key={chapter.id} draggableId={chapter.id} index={index}>
                {(provided) => (
                  <div
                    className="mb-3 flex items-center gap-x-3 rounded-xl text-sm font-bold transition-all"
                    style={{
                      background: 'var(--bg-1)',
                      border: `1px solid ${chapter.isPublished ? 'rgba(47,203,142,0.4)' : 'var(--bg-line)'}`,
                      color: 'var(--fg-1)',
                    }}
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                  >
                    <div
                      className="px-3 py-3.5 cursor-grab"
                      style={{ borderLeft: '1px solid var(--bg-line)', color: 'var(--fg-3)' }}
                      {...provided.dragHandleProps}
                    >
                      <Grip className="h-4 w-4" />
                    </div>

                    <button
                      type="button"
                      onClick={() => onEdit(chapter.id)}
                      className="flex-1 text-right py-3 truncate hover:text-amber-400 transition-colors"
                    >
                      {chapter.position}. {chapter.title}
                    </button>

                    <div className="flex items-center gap-x-2 pl-3">
                      <span
                        className={`mj-pill ${chapter.isPublished ? 'mj-pill-mint' : ''}`}
                        style={{ padding: '3px 10px', fontSize: 11 }}
                      >
                        {chapter.isPublished ? 'منشور' : 'مسودة'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onEdit(chapter.id)}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                        title="تعديل الفصل وإضافة الوسائط"
                      >
                        <Pencil className="h-4 w-4" color="var(--brand-amber)" />
                      </button>
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  )
}
