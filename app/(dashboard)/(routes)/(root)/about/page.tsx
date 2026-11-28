'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Target,
  Users,
  Video,
  FileCheck,
  Send,
  ShieldCheck,
} from 'lucide-react'

const STATS = [
  { num: '+٥٠', label: 'مادة دراسية', color: '#f5b82e' },
  { num: '+٢٠٠', label: 'شرح فيديو', color: '#2dd4bf' },
  { num: '+١٢', label: 'صف دراسي', color: '#f87171' },
  { num: '٢٤/٧', label: 'دعم فني', color: '#f5b82e' },
]

const VALUES = [
  {
    id: 'mission',
    title: 'رسالتنا التعليمية',
    sub: 'تيسير الوصول للمعرفة لكل طالب',
    description:
      'نعمل في منصة الواجب على جمع وتنظيم الكتب الدراسية، المذكرات الشاملة، والشروحات المرئية لجميع المراحل الدراسية في مكان واحد مجاني وسهل الاستخدام.',
    iconClass: 'amber',
    Icon: Target,
  },
  {
    id: 'quality',
    title: 'محتوى منظم وموثوق',
    sub: 'مراجعات ونماذج اختبارات محلولة',
    description:
      'نحرص على تقديم ملخصات دقيقة ونماذج اختبارات مع الإجابات النموذجية لمساعدة الطلاب على الفهم العميق والاستعداد الكامل للاختبارات النهائية.',
    iconClass: 'mint',
    Icon: FileCheck,
  },
  {
    id: 'community',
    title: 'مجتمع طلابي متكامل',
    sub: 'دعم مستمر وتحديثات دورية',
    description:
      'نواكب احتياجات الطلاب والمعلمين أولاً بأول عبر قنواتنا الرسمية لتوفير أحدث الملفات والتنبيهات الدراسية طوال العام.',
    iconClass: 'coral',
    Icon: Users,
  },
]

const FEATURES = [
  {
    num: '٠١',
    title: 'مذكرات وملخصات',
    tag: 'شاملة ومبسطة لكل المواد',
    Icon: BookOpen,
  },
  {
    num: '٠٢',
    title: 'شروحات فيديو',
    tag: 'دروس مرئية عالية الجودة',
    Icon: Video,
  },
  {
    num: '٠٣',
    title: 'نماذج اختبارات',
    tag: 'مع نماذج الإجابة المعتمدة',
    Icon: ShieldCheck,
  },
  {
    num: '٠٤',
    title: 'تغطية شاملة',
    tag: 'ابتدائي · إعدادي · ثانوي',
    Icon: Sparkles,
  },
]

export default function AboutPage() {
  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>
      {/* Hero Section (Matches TermPage Hero) */}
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
            <Sparkles size={12} /> تعرف على منصتنا
          </span>
          <h1 className="mj-ch-title">من نحن</h1>
          <p className="mj-ch-sub">
            المنصة التعليمية الأولى للوصول إلى أفضل المذكرات والكتب الدراسية لجميع المراحل التعليمية بسهولة تامة
          </p>
        </div>

        <Link
          href="/"
          className="mj-btn mj-btn-outline"
          style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
        >
          <ArrowRight size={18} /> العودة للرئيسية
        </Link>
      </section>

      {/* Stats Row (Matches HomePage Stats Cards in Screenshot) */}
      <div
        className="mj-grade-grid"
        style={{ marginTop: 32 }}
      >
        {STATS.map((stat, idx) => (
          <div key={idx} className="mj-grade-card" style={{ cursor: 'default' }}>
            <div
              className="mj-gc-num"
              style={{ color: stat.color, fontSize: '1.75rem', fontWeight: 800 }}
            >
              {stat.num}
            </div>
            <div className="mj-gc-name" style={{ marginTop: 6 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Vision & Values Cards (Matches Stage Cards) */}
      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {VALUES.map((item) => {
          const IconComponent = item.Icon
          return (
            <div key={item.id} className="mj-stage-card expanded">
              <div className="mj-stage-head" style={{ cursor: 'default' }}>
                <div className="mj-stage-info">
                  <div className={`mj-stage-icon ${item.iconClass}`}>
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <div className="mj-stage-title">{item.title}</div>
                    <div className="mj-stage-meta">{item.sub}</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '0 24px 22px',
                  lineHeight: 1.8,
                  opacity: 0.85,
                  fontSize: '0.95rem',
                }}
              >
                {item.description}
              </div>
            </div>
          )
        })}
      </div>

      {/* What We Offer Grid (Matches Grade Cards) */}
      <div style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 16 }}>
          ماذا تقدم منصة الواجب؟
        </h2>
        <div className="mj-grade-grid">
          {FEATURES.map((feat) => {
            const FeatIcon = feat.Icon
            return (
              <div key={feat.num} className="mj-grade-card" style={{ cursor: 'default' }}>
                <div className="mj-gc-num" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FeatIcon size={18} />
                  <span>{feat.num}</span>
                </div>
                <div className="mj-gc-name">{feat.title}</div>
                <div className="mj-gc-stage-tag">{feat.tag}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom CTA Banner (Matches Telegram & Term Cards) */}
      <section
        className="mj-stage-card"
        style={{
          marginTop: 40,
          padding: '28px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div>
          <h3 className="mj-stage-title" style={{ fontSize: '1.2rem' }}>
            ابدأ رحلتك الدراسية الآن
          </h3>
          <p className="mj-stage-meta" style={{ marginTop: 6 }}>
            تصفح المقررات الدراسية للفصل الأول أو انضم إلى قناتنا على تليجرام لمتابعة كل جديد.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link
            href="/first-term"
            className="mj-btn"
            style={{
              background: '#f5b82e',
              color: '#0f172a',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span>تصفح المقررات</span>
            <ArrowLeft size={18} />
          </Link>

          <a
            href="https://t.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="mj-btn mj-btn-outline"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Send size={16} />
            <span>قناة التليجرام</span>
          </a>
        </div>
      </section>
    </div>
  )
}