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
  ShieldCheck,
} from 'lucide-react'

const STATS = [
  { num: '+٢٤٠', label: 'مقرر دراسي', color: '#f5b82e' },
  { num: '١٢', label: 'صف دراسي سعودي', color: '#2dd4bf' },
  { num: '١٠٠٪', label: 'مجاني للجميع', color: '#f87171' },
  { num: '٣', label: 'مراحل تعليمية', color: '#f5b82e' },
]

const VALUES = [
  {
    id: 'mission',
    title: 'رسالتنا التعليمية',
    sub: 'تيسير الوصول للمعرفة لكل طالب في المملكة',
    description:
      'نعمل في منصة الواجب على تنظيم مقررات المنهج السعودي، المذكرات الشاملة، والشروحات المرئية لجميع المراحل الدراسية في مكان واحد مجاني وسهل الاستخدام.',
    iconClass: 'amber',
    Icon: Target,
  },
  {
    id: 'quality',
    title: 'محتوى متعدد الوسائط ومنظم',
    sub: 'عارض PDF مخصص ومشغل فيديو متكامل',
    description:
      'كل فصل دراسي يمكن أن يضم العديد من ملفات PDF والمذكرات وشروحات الفيديو داخل صفحة مستقلة تسهل المذاكرة وتدعم متابعة التقدم الدراسي.',
    iconClass: 'mint',
    Icon: FileCheck,
  },
  {
    id: 'community',
    title: 'تمكين المعلمين والطلاب',
    sub: 'دخول اختياري عبر Google لمتابعة التقدم وإثراء المحتوى',
    description:
      'يمكن للطلاب تصفح كل المواد بحرية أو تسجيل الدخول لحساب مؤشر تقدمهم في صفهم، كما يمكن للمعلمين إضافة الفصول والملفات لمادتهم وصفهم.',
    iconClass: 'coral',
    Icon: Users,
  },
]

const FEATURES = [
  {
    num: '٠١',
    title: 'مذكرات وملفات PDF',
    tag: 'عارض مخصص سريع وواضح',
    Icon: BookOpen,
  },
  {
    num: '٠٢',
    title: 'شروحات فيديو',
    tag: 'مشغل فيديو متكامل لكل فصل',
    Icon: Video,
  },
  {
    num: '٠٣',
    title: 'تتبع التقدم',
    tag: 'مؤشر إنجاز حسب الصف الدراسي',
    Icon: ShieldCheck,
  },
  {
    num: '٠٤',
    title: 'تغطية شاملة',
    tag: 'ابتدائي · متوسط · ثانوي',
    Icon: Sparkles,
  },
]

export default function AboutPage() {
  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>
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
            منصة الواجب التعليمية المجانية لمناهج التعليم في المملكة العربية السعودية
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

      <div className="mj-grade-grid" style={{ marginTop: 32, gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {STATS.map((stat, idx) => (
          <div key={idx} className="mj-grade-card" style={{ cursor: 'default' }}>
            <div className="mj-gc-num" style={{ color: stat.color, fontSize: '1.5rem', fontWeight: 800, width: 'auto', padding: '0 12px' }}>
              {stat.num}
            </div>
            <div className="mj-gc-name" style={{ marginTop: 6 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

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

              <div style={{ padding: '14px 4px 0', lineHeight: 1.8, color: 'var(--fg-2)', fontSize: '0.95rem' }}>
                {item.description}
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 16, color: 'var(--fg-1)' }}>
          ماذا تقدم منصة الواجب؟
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feat) => {
            const FeatIcon = feat.Icon
            return (
              <div key={feat.num} className="mj-grade-card" style={{ cursor: 'default' }}>
                <div className="mj-gc-num" style={{ display: 'flex', alignItems: 'center', gap: 6, width: 'auto', padding: '0 12px' }}>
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
            تصفح المقررات الدراسية مجاناً أو سجّل بحساب Google كطالب أو معلم.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/first-term" className="mj-btn mj-btn-primary">
            <span>تصفح المقررات</span>
            <ArrowLeft size={18} />
          </Link>
          <Link href="/sign-up?role=teacher" className="mj-btn mj-btn-outline">
            <span>التسجيل كمعلم</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
