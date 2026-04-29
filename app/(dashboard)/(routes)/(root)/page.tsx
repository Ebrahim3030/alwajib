import Link from 'next/link'
import {
  Calendar, FileText, Video, BookCheck, BellRing,
  Layers, ArrowLeft, Send, ChevronDown,
} from 'lucide-react'
import { SubjectIcon } from '@/components/subject-icon'

const today = new Date()
const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

const QUICK_TILES = [
  { label: 'المراجعة النهائية', sub: 'مذكرات شاملة', subj: 'islamic' as const, bg: 'rgba(255,200,61,0.14)', ic: '#FFC83D', href: '/search?category=final' },
  { label: 'شروحات فيديو', sub: '+200 درس مرئي', subj: 'science' as const, bg: 'rgba(156,123,255,0.14)', ic: '#9C7BFF', href: '/search?category=video' },
  { label: 'مذكرات وملخصات', sub: 'كل المراحل', subj: 'arabic' as const, bg: 'rgba(91,168,255,0.14)', ic: '#5BA8FF', href: '/search?category=summaries' },
  { label: 'نماذج اختبارات', sub: 'مع نموذج الإجابة', subj: 'social' as const, bg: 'rgba(229,82,75,0.14)', ic: '#E5524B', href: '/search?category=exams' },
]

export default async function HomePage() {
  const dayName = DAYS_AR[today.getDay()]
  const monthName = MONTHS_AR[today.getMonth()]
  const dayNum = today.getDate()

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="mj-hero">
        <img src="/dot-pattern.svg" alt="" className="mj-deco" style={{ position: 'absolute', top: 30, right: 30, width: 80, opacity: 0.5, pointerEvents: 'none' }} />
        <img src="/dot-pattern.svg" alt="" className="mj-deco" style={{ position: 'absolute', bottom: 30, left: 30, width: 80, opacity: 0.5, pointerEvents: 'none' }} />
        {/* <img src="/arrow-doodle-down.svg" alt="" className="mj-deco" style={{ position: 'absolute', top: 32, left: 40, width: 110, opacity: 0.85, transform: 'rotate(-15deg)', pointerEvents: 'none' }} /> */}
        {/* <img src="/arrow-doodle-up.svg" alt="" className="mj-deco" style={{ position: 'absolute', bottom: 40, right: 60, width: 130, opacity: 0.85, transform: 'rotate(20deg)', pointerEvents: 'none' }} /> */}

        <div className="mj-hero-center">
          <div className="mj-hero-pill">
            <span className="mj-dot" style={{ background: 'var(--brand-mint)' }} />
            منصة الواجب التعليمية
          </div>
          <h1 className="mj-hero-h1">
            طريقك نحو <span className="t-arabic-script">التفوق الدراسي</span> يبدأ من هنا
          </h1>
          <p className="mj-hero-p">
            مذكرات، نماذج اختبارات، وشروحات مبسطة لجميع المراحل. اختر وجهتك وابدأ المذاكرة بذكاء.
          </p>
          <div className="mj-hero-cta">
            <Link href="/first-term" className="mj-btn mj-btn-primary mj-btn-lg">
              ابدأ المذاكرة الآن <ArrowLeft size={18} />
            </Link>
            <Link href="/first-term" className="mj-btn mj-btn-outline mj-btn-lg">
              تصفح المقررات
            </Link>
          </div>
        </div>
      </section>

      {/* ── Quick Access ──────────────────────────────────── */}
      <section style={{ marginTop: 48 }}>
        <div className="mj-eyebrow-row">
          <div className="mj-eyebrow-bar" />
          <div className="mj-eyebrow-title">الوصول السريع</div>
        </div>
        <div className="mj-quick-grid" style={{ marginTop: 18 }}>
          {QUICK_TILES.map((t) => (
            <Link key={t.label} href={t.href} className="mj-quick-tile">
              <div className="mj-qt-ic" style={{ background: t.bg, color: t.ic }}>
                <SubjectIcon subject={t.subj} size={36} />
              </div>
              <div>
                <div className="mj-qt-sub">{t.sub}</div>
                <div className="mj-qt-label">{t.label}</div>
              </div>
              <img src="/dot-pattern.svg" alt="" style={{ position: 'absolute', bottom: -10, left: -10, width: 60, opacity: 0.18, pointerEvents: 'none' }} />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Calendar + Terms ──────────────────────────────── */}
      <section className="mj-cal-terms-grid" style={{ marginTop: 56 }}>
        {/* Left column: calendar + telegram */}
        <div>
          <div className="mj-eyebrow-row">
            <div className="mj-eyebrow-bar" />
            <div className="mj-eyebrow-title">التقويم الدراسي</div>
          </div>

          <div className="mj-cal-card" style={{ marginTop: 18 }}>
            <div className="mj-cal-row">
              <div>
                <div className="mj-cal-day">{dayNum}</div>
                <div className="mj-cal-month">{`${dayName}، ${monthName} ${today.getFullYear()}`}</div>
              </div>
              <div className="mj-cal-icon"><Calendar size={20} /></div>
            </div>
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="mj-schedule-item">
                <span className="mj-pill mj-pill-coral" style={{ fontSize: 11, padding: '4px 10px' }}>متبقي ٤٥ يوم</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-1)' }}>الاختبارات النهائية</span>
              </div>
              <div className="mj-schedule-item">
                <span className="mj-pill mj-pill-mint" style={{ fontSize: 11, padding: '4px 10px' }}>متبقي ٦٠ يوم</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-1)' }}>إجازة نهاية العام</span>
              </div>
            </div>
          </div>

          <div className="mj-tg-card" style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,200,61,0.18)', color: '#FFC83D', display: 'grid', placeItems: 'center' }}>
                <Send size={18} />
              </div>
              <div className="mj-tg-title">انضم لمجتمع الواجب</div>
            </div>
            <div className="mj-tg-desc">احصل على أحدث الملخصات فور نزولها وتنبيهات الاختبارات على قناتنا الرسمية.</div>
            <button className="mj-tg-cta">
              <Send size={16} /> قناة التليجرام
            </button>
          </div>
        </div>

        {/* Right column: term cards + stats */}
        <div>
          <div className="mj-eyebrow-row">
            <div className="mj-eyebrow-bar mint" />
            <div className="mj-eyebrow-title">المسارات الدراسية</div>
          </div>

          <div className="mj-term-grid" style={{ marginTop: 18 }}>
            <Link href="/first-term" className="mj-term-card mj-term-1">
              <span className="mj-tc-eyebrow">
                <Layers size={12} /> الترم الأول
              </span>
              <div>
                <h3 className="mj-tc-title">الفصل الدراسي الأول</h3>
                <p className="mj-tc-desc">مقررات ومذكرات النصف الأول بتنظيم يسهل عليك المذاكرة والمراجعة.</p>
              </div>
              <span className="mj-tc-cta">تصفح المقررات <ArrowLeft size={16} /></span>
              {/* <img src="/arrow-doodle-up.svg" className="mj-tc-doodle mj-deco" alt="" /> */}
            </Link>

            <Link href="/second-term" className="mj-term-card mj-term-2">
              <span className="mj-tc-eyebrow">
                <Layers size={12} /> الترم الثاني
              </span>
              <div>
                <h3 className="mj-tc-title">الفصل الدراسي الثاني</h3>
                <p className="mj-tc-desc">محتوى شامل ومحدّث استعدادًا للاختبارات النهائية لكل الصفوف.</p>
              </div>
              <span className="mj-tc-cta">تصفح المقررات <ArrowLeft size={16} /></span>
              {/* <img src="/arrow-doodle-down.svg" className="mj-tc-doodle mj-deco" alt="" /> */}
            </Link>
          </div>

          {/* Stats strip */}
          <div className="mj-stat-strip" style={{ marginTop: 20 }}>
            <div className="mj-stat-card">
              <div className="mj-stat-num">+٥٠</div>
              <div className="mj-stat-label">مادة دراسية</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num" style={{ color: 'var(--brand-mint)' }}>+٢٠٠</div>
              <div className="mj-stat-label">شرح فيديو</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num" style={{ color: 'var(--brand-coral)' }}>+١٢</div>
              <div className="mj-stat-label">صف دراسي</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num">٢٤/٧</div>
              <div className="mj-stat-label">دعم فني</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
