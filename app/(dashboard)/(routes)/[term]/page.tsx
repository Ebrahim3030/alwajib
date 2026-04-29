'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ChevronDown, Layers, ArrowRight } from 'lucide-react'

const GRADES_AR: Record<number, string> = {
  1: 'الأول', 2: 'الثاني', 3: 'الثالث',
  4: 'الرابع', 5: 'الخامس', 6: 'السادس',
}

const STAGES = [
  {
    id: 'primary',
    label: 'المرحلة الابتدائية',
    sub: '٦ صفوف · من الأول إلى السادس',
    iconClass: 'amber',
    iconLetter: 'ا',
    grades: [1, 2, 3, 4, 5, 6].map((n) => ({ id: n, name: `الصف ${GRADES_AR[n]}`, stage: 'ابتدائي' })),
  },
  {
    id: 'middle',
    label: 'المرحلة الإعدادية',
    sub: '٣ صفوف · من الأول إلى الثالث',
    iconClass: 'coral',
    iconLetter: 'إ',
    grades: [7, 8, 9].map((n, i) => ({ id: n, name: `الصف ${GRADES_AR[i + 1]}`, stage: 'إعدادي' })),
  },
  {
    id: 'high',
    label: 'المرحلة الثانوية',
    sub: '٣ صفوف · من الأول إلى الثالث',
    iconClass: 'mint',
    iconLetter: 'ث',
    grades: [10, 11, 12].map((n, i) => ({ id: n, name: `الصف ${GRADES_AR[i + 1]}`, stage: 'ثانوي' })),
  },
]

export default function TermPage() {
  const params = useParams()
  const term = params.term as string
  const router = useRouter()
  const [expanded, setExpanded] = useState<string>('primary')

  if (term !== 'first-term' && term !== 'second-term') {
    router.replace('/')
    return null
  }

  const termTitle = term === 'second-term' ? 'الفصل الدراسي الثاني' : 'الفصل الدراسي الأول'

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>

      {/* Hero */}
      <section className="mj-course-hero" style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src="/dot-pattern.svg" alt="" className="mj-deco" style={{ position: 'absolute', top: 20, left: 30, width: 70, opacity: 0.4 }} />
        {/* <img src="/arrow-doodle-down.svg" alt="" className="mj-deco" style={{ position: 'absolute', bottom: 20, left: 80, width: 80, opacity: 0.5 }} /> */}
        <div>
          <span className="mj-ch-pill"><Layers size={12} /> مكتبة الواجب</span>
          <h1 className="mj-ch-title">{termTitle}</h1>
          <p className="mj-ch-sub">كل ما تحتاجه من كتب وشروحات ومذكرات في مكان واحد</p>
        </div>
        <button
          onClick={() => router.push('/')}
          className="mj-btn mj-btn-outline"
          style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
        >
          <ArrowRight size={18} /> العودة للرئيسية
        </button>
      </section>

      {/* Stage Cards */}
      <div style={{ marginTop: 40 }}>
        {STAGES.map((stage) => {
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
                <button className="mj-stage-toggle">
                  <ChevronDown size={20} />
                </button>
              </div>

              {isOpen && (
                <div className="mj-grade-grid mj-fade-in">
                  {stage.grades.map((g) => (
                    <div
                      key={g.id}
                      className="mj-grade-card"
                      onClick={() => router.push(`/${term}/${g.id}`)}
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
