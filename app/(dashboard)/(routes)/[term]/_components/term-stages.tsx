'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown, Layers, ArrowRight } from 'lucide-react'
import { SAUDI_STAGES } from '@/lib/curriculum'

interface TermStagesProps {
  termSlug: 'first-term' | 'second-term'
  termTitle: string
}

export function TermStages({ termSlug, termTitle }: TermStagesProps) {
  const router = useRouter()
  const [expanded, setExpanded] = useState<string>('primary')

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>
      {/* Hero */}
      <section
        className="mj-course-hero"
        style={{
          marginTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <img
          src="/dot-pattern.svg"
          alt=""
          className="mj-deco"
          style={{ position: 'absolute', top: 20, left: 30, width: 70, opacity: 0.4 }}
        />
        <div>
          <span className="mj-ch-pill">
            <Layers size={12} /> المنهج السعودي
          </span>
          <h1 className="mj-ch-title">{termTitle}</h1>
          <p className="mj-ch-sub">اختر المرحلة والصف الدراسي لاستعراض جميع المواد مجاناً</p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/')}
          className="mj-btn mj-btn-outline"
          style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
        >
          <ArrowRight size={18} /> العودة للرئيسية
        </button>
      </section>

      {/* Stage Cards */}
      <div style={{ marginTop: 40 }}>
        {SAUDI_STAGES.map((stage) => {
          const isOpen = expanded === stage.id
          return (
            <div key={stage.id} className={`mj-stage-card ${isOpen ? 'expanded' : ''}`}>
              <div
                className="mj-stage-head"
                onClick={() => setExpanded(isOpen ? '' : stage.id)}
              >
                <div className="mj-stage-info">
                  <div className={`mj-stage-icon ${stage.iconClass}`}>{stage.iconLetter}</div>
                  <div>
                    <div className="mj-stage-title">{stage.label}</div>
                    <div className="mj-stage-meta">{stage.sub}</div>
                  </div>
                </div>
                <button type="button" className="mj-stage-toggle" aria-label="عرض الصفوف">
                  <ChevronDown size={20} />
                </button>
              </div>

              {isOpen && (
                <div className="mj-grade-grid mj-fade-in">
                  {stage.grades.map((g) => (
                    <div
                      key={g.id}
                      className="mj-grade-card"
                      onClick={() => router.push(`/${termSlug}/${g.id}`)}
                    >
                      <div className="mj-gc-num">{g.id}</div>
                      <div className="mj-gc-name">{g.name}</div>
                      <div className="mj-gc-stage-tag">{g.stage}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
