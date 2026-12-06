'use client'

import qs from 'query-string'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

interface CategoryItemProps {
  label: string
  value?: string
}

export const CategoryItem = ({ label, value }: CategoryItemProps) => {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentCategoryId = searchParams.get('categoryId')
  const currentTitle = searchParams.get('title')
  const currentGrade = searchParams.get('grade')
  const currentTerm = searchParams.get('term')

  const isSelected = currentCategoryId === value

  const onClick = () => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          title: currentTitle,
          grade: currentGrade,
          term: currentTerm,
          categoryId: isSelected ? null : value,
        },
      },
      { skipNull: true, skipEmptyString: true },
    )

    router.push(url)
  }

  return (
    <button
      onClick={onClick}
      type="button"
      className="shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all"
      style={{
        background: isSelected ? 'var(--brand-amber)' : 'var(--bg-2)',
        color: isSelected ? '#1A2440' : 'var(--fg-2)',
        border: `1px solid ${isSelected ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
      }}
    >
      {label}
    </button>
  )
}
