'use client'

import qs from 'query-string'
import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/hooks/use-debounce'

export const SearchInput = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const initialTitle = searchParams.get('title') || ''
  const [value, setValue] = useState(initialTitle)
  const debouncedValue = useDebounce(value, 350)

  const currentCategoryId = searchParams.get('categoryId')
  const currentGrade = searchParams.get('grade')
  const currentTerm = searchParams.get('term')

  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          categoryId: currentCategoryId,
          grade: currentGrade,
          term: currentTerm,
          title: debouncedValue,
        },
      },
      { skipEmptyString: true, skipNull: true },
    )

    router.push(url)
  }, [debouncedValue, currentCategoryId, currentGrade, currentTerm, router, pathname])

  return (
    <div className="relative w-full md:w-[340px]">
      <Search className="absolute right-3.5 top-3 h-4 w-4" color="var(--fg-3)" />
      <Input
        onChange={(e) => setValue(e.target.value)}
        value={value}
        className="w-full rounded-full pr-10"
        style={{
          background: 'var(--bg-2)',
          borderColor: 'var(--bg-line)',
          color: 'var(--fg-1)',
        }}
        placeholder="ابحث باسم المادة (مثال: الرياضيات)..."
      />
    </div>
  )
}
