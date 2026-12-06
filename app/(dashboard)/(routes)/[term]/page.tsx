import { notFound } from 'next/navigation'
import { getTermLabel, parseTermSlug } from '@/lib/curriculum'
import { TermStages } from './_components/term-stages'

interface TermPageProps {
  params: Promise<{ term: string }>
}

export default async function TermPage({ params }: TermPageProps) {
  const { term } = await params
  const termNumber = parseTermSlug(term)

  if (!termNumber) {
    notFound()
  }

  return (
    <TermStages
      termSlug={term as 'first-term' | 'second-term'}
      termTitle={getTermLabel(termNumber)}
    />
  )
}
