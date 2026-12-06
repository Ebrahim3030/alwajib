'use client'

import { Course } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown, MoreHorizontal, Pencil } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { getGradeLabel, getTermLabel } from '@/lib/curriculum'

export const columns: ColumnDef<Course>[] = [
  {
    accessorKey: 'title',
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        المادة
        <ArrowUpDown className="mr-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: 'grade',
    header: 'الصف والفصل',
    cell: ({ row }) => {
      const course = row.original
      return (
        <span className="text-xs">
          {getGradeLabel(course.grade)} · {getTermLabel(course.term)}
        </span>
      )
    },
  },
  {
    accessorKey: 'isPublished',
    header: 'الحالة',
    cell: ({ row }) => {
      const isPublished = row.getValue('isPublished') || false
      return (
        <Badge className={cn('bg-slate-500', isPublished && 'bg-emerald-600')}>
          {isPublished ? 'منشور' : 'مسودة'}
        </Badge>
      )
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const { id } = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-4 w-8 p-0">
              <span className="sr-only">خيارات</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <Link href={`/teacher/courses/${id}`}>
              <DropdownMenuItem>
                <Pencil className="ml-2 h-4 w-4" />
                إدارة الفصول
              </DropdownMenuItem>
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
