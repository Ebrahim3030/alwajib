import Link from 'next/link'
import {
  ArrowLeft,
  BookOpenCheck,
  Calendar,
  Clock,
  GraduationCap,
  Layers,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { db } from '@/lib/db'
import { getOrCreateCurrentUser } from '@/lib/current-user'
import { isAdminUser } from '@/lib/admin'
import { getGradeProgress } from '@/actions/get-grade-progress'
import { getGradeLabel, getTermLabel, getTermSlug } from '@/lib/curriculum'
import { SubjectIcon } from '@/components/subject-icon'

const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

const QUICK_TILES = [
  { label: 'تصفح كل المواد', sub: 'الصفوف ١ إلى ١٢', subj: 'islamic' as const, bg: 'rgba(255,200,61,0.14)', ic: '#FFC83D', href: '/search' },
  { label: 'المرحلة الابتدائية', sub: 'الصفوف ١ - ٦', subj: 'arabic' as const, bg: 'rgba(91,168,255,0.14)', ic: '#5BA8FF', href: '/first-term' },
  { label: 'المرحلة المتوسطة', sub: 'الصفوف ١ - ٣ متوسط', subj: 'science' as const, bg: 'rgba(47,203,142,0.14)', ic: '#2FCB8E', href: '/first-term' },
  { label: 'المرحلة الثانوية', sub: 'المسارات والثانوية', subj: 'physics' as const, bg: 'rgba(156,123,255,0.14)', ic: '#9C7BFF', href: '/first-term' },
]

export default async function HomePage() {
  const today = new Date()
  const dayName = DAYS_AR[today.getDay()]
  const monthName = MONTHS_AR[today.getMonth()]
  const dayNum = today.getDate()

  const [user, coursesCount, chaptersCount] = await Promise.all([
    getOrCreateCurrentUser(),
    db.course.count({ where: { isPublished: true } }),
    db.chapter.count({ where: { isPublished: true } }),
  ])

  const isAdmin = await isAdminUser(user?.id)
  const isTeacher = isAdmin || user?.role === 'TEACHER'
  const isPendingTeacher = !isTeacher && user?.role === 'PENDING_TEACHER'

  const [gradeProgress, pendingAppsCount] = await Promise.all([
    user && !isTeacher && user.grade
      ? getGradeProgress(user.id, user.grade, user.term)
      : Promise.resolve(null),
    isAdmin
      ? db.teacherApplication.count({ where: { status: 'PENDING' } })
      : Promise.resolve(0),
  ])

  return (
    <div className="mj-container mj-fade-in" style={{ paddingBottom: 80 }}>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="mj-hero">
        <img
          src="/dot-pattern.svg"
          alt=""
          className="mj-deco"
          style={{ position: 'absolute', top: 30, right: 30, width: 80, opacity: 0.5, pointerEvents: 'none' }}
        />
        <img
          src="/dot-pattern.svg"
          alt=""
          className="mj-deco"
          style={{ position: 'absolute', bottom: 30, left: 30, width: 80, opacity: 0.5, pointerEvents: 'none' }}
        />

        <div className="mj-hero-center">
          <div className="mj-hero-pill">
            <span className="mj-dot" style={{ background: 'var(--brand-mint)' }} />
            منصة الواجب · المنهج السعودي المجاني
          </div>
          <h1 className="mj-hero-h1">
            طريقك نحو <span className="t-arabic-script">التفوق الدراسي</span> يبدأ من هنا
          </h1>
          <p className="mj-hero-p">
            جميع مقررات المنهج السعودي من الصف الأول الابتدائي حتى الثالث الثانوي مجاناً بالكامل، مع شروحات فيديو وملفات PDF منظمة لكل فصل.
          </p>
          <div className="mj-hero-cta">
            <Link href="/first-term" className="mj-btn mj-btn-primary mj-btn-lg">
              ابدأ المذاكرة الآن <ArrowLeft size={18} />
            </Link>
            <Link href="/search" className="mj-btn mj-btn-outline mj-btn-lg">
              تصفح المقررات
            </Link>
          </div>
        </div>
      </section>

      {/* ── Personalized Status & Progress Strip ────────────── */}
      <section style={{ marginTop: 28 }} className="space-y-4">
        {isAdmin && (
          <div
            className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ background: 'var(--bg-2)', border: '1.5px solid rgba(255, 200, 61, 0.5)' }}
          >
            <div>
              <div className="mj-pill mj-pill-amber mb-2">
                <ShieldCheck size={14} /> لوحة مدير المنصة
              </div>
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                {pendingAppsCount > 0
                  ? `لديك ${pendingAppsCount} طلب مادة بانتظار اعتمادك للمعلمين`
                  : 'إدارة طلبات المعلمين وإسناد المواد والصفوف'}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--fg-3)' }}>
                فقط أنت كمدير للمنصة تملك صلاحية اعتماد المعلمين وتعيينهم للمواد والصفوف المختلفة.
              </p>
            </div>
            <Link href="/admin/teachers" className="mj-btn mj-btn-primary shrink-0">
              <ShieldCheck size={16} /> فتح لوحة اعتماد المعلمين
            </Link>
          </div>
        )}

        {user && isPendingTeacher && (
          <div
            className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ background: 'var(--bg-2)', border: '1.5px solid rgba(255, 200, 61, 0.35)' }}
          >
            <div>
              <div className="mj-pill mj-pill-amber mb-2">
                <Clock size={13} /> طلب التدريس قيد المراجعة
              </div>
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                تم استلام طلبك كمعلم وهو بانتظار موافقة مدير المنصة
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--fg-3)' }}>
                بمجرد اعتماد المواد التي اخترتها ستتمكن من رفع الفصول وملفات PDF والفيديوهات.
              </p>
            </div>
            <Link href="/profile" className="mj-btn mj-btn-outline shrink-0">
              متابعة حالة الطلب <ArrowLeft size={16} />
            </Link>
          </div>
        )}

        {user && !isTeacher && gradeProgress && (
          <div
            className="rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{ background: 'var(--bg-2)', border: '1.5px solid rgba(47, 203, 142, 0.35)' }}
          >
            <div className="space-y-2 flex-1 w-full">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="mj-pill mj-pill-mint">
                  <GraduationCap size={14} /> تقدمك الدراسي الحالي
                </span>
                <span className="mj-pill">
                  الصف {getGradeLabel(gradeProgress.grade)} · {getTermLabel(user.term)}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 pt-1">
                <h2 className="text-xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
                  أتممت {gradeProgress.completedChapters} من أصل {gradeProgress.totalChapters} فصلاً دراسياً
                </h2>
                <span className="text-2xl font-extrabold" style={{ color: 'var(--brand-mint)' }}>
                  {gradeProgress.percentage}%
                </span>
              </div>

              <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'var(--bg-1)' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${gradeProgress.percentage}%`, background: 'var(--brand-mint)' }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href={`/${getTermSlug(user.term)}/${gradeProgress.grade}`}
                className="mj-btn mj-btn-primary"
              >
                مواد صفي <ArrowLeft size={16} />
              </Link>
              <Link href="/profile" className="mj-btn mj-btn-outline">
                التفاصيل وتغيير الصف
              </Link>
            </div>
          </div>
        )}

        {user && !isTeacher && !isPendingTeacher && !user.grade && (
          <div
            className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
          >
            <div>
              <div className="mj-pill mj-pill-amber mb-2">
                <Sparkles size={13} /> خطوة سريعة
              </div>
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                اختر صفك الدراسي لتفعيل مؤشر التقدم
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--fg-3)' }}>
                بعد اختيار صفك، سيظهر لك هنا شريط يوضح ما أنجزته من دروس ومواد صفك.
              </p>
            </div>
            <Link href="/onboarding" className="mj-btn mj-btn-primary shrink-0">
              تحديد الصف الدراسي <ArrowLeft size={16} />
            </Link>
          </div>
        )}

        {user && isTeacher && !isAdmin && (
          <div
            className="rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ background: 'var(--bg-2)', border: '1.5px solid rgba(255, 200, 61, 0.35)' }}
          >
            <div>
              <div className="mj-pill mj-pill-amber mb-2">
                <BookOpenCheck size={13} /> معلم معتمد
              </div>
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                مرحباً أ. {user.name || user.email}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--fg-3)' }}>
                لديك {user.teacherAssignments.length} مقرر معتمد لإضافة الفصول والملفات.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/teacher/courses" className="mj-btn mj-btn-primary">
                لوحة المعلم وإضافة الفصول <ArrowLeft size={16} />
              </Link>
              <Link href="/profile" className="mj-btn mj-btn-outline">
                التقديم لمواد إضافية
              </Link>
            </div>
          </div>
        )}

        {!user && (
          <div
            className="rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
          >
            <div>
              <div className="mj-pill mj-pill-mint mb-2">
                <Sparkles size={13} /> تصفح مفتوح ومجاني للجميع
              </div>
              <h2 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                هل ترغب بحفظ تقدمك الدراسي أو التقديم كمعلم؟
              </h2>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--fg-3)' }}>
                الدخول عبر Google اختياري تماماً؛ سجّل كطالب لمتابعة إنجازك أو قدّم كمعلم لإضافة الفصول بعد اعتماد الإدارة.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/sign-up?role=student" className="mj-btn mj-btn-primary mj-btn-sm">
                <GraduationCap size={15} /> دخول طالب (Google)
              </Link>
              <Link href="/sign-up?role=teacher" className="mj-btn mj-btn-outline mj-btn-sm">
                <BookOpenCheck size={15} /> التقديم كمعلم
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ── Quick Access ──────────────────────────────────── */}
      <section style={{ marginTop: 42 }}>
        <div className="mj-eyebrow-row">
          <div className="mj-eyebrow-bar" />
          <div className="mj-eyebrow-title">الوصول السريع للمراحل</div>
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
              <img
                src="/dot-pattern.svg"
                alt=""
                style={{ position: 'absolute', bottom: -10, left: -10, width: 60, opacity: 0.18, pointerEvents: 'none' }}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Calendar + Terms ──────────────────────────────── */}
      <section className="mj-cal-terms-grid" style={{ marginTop: 52 }}>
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
                <span className="mj-pill mj-pill-mint" style={{ fontSize: 11, padding: '4px 10px' }}>مجاني ١٠٠٪</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-1)' }}>جميع المقررات مفتوحة</span>
              </div>
              <div className="mj-schedule-item">
                <span className="mj-pill mj-pill-amber" style={{ fontSize: 11, padding: '4px 10px' }}>المنهج السعودي</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-1)' }}>ابتدائي · متوسط · ثانوي</span>
              </div>
            </div>
          </div>

          <div className="mj-tg-card" style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,200,61,0.18)', color: '#FFC83D', display: 'grid', placeItems: 'center' }}>
                <Send size={18} />
              </div>
              <div className="mj-tg-title">شارك كمعلم أو طالب</div>
            </div>
            <div className="mj-tg-desc">سجّل مجاناً عبر حساب Google لمتابعة تقدمك أو التقديم لإضافة الدروس لمادتك.</div>
            <Link href="/sign-up" className="mj-tg-cta">
              ابدأ الآن مجاناً
            </Link>
          </div>
        </div>

        <div>
          <div className="mj-eyebrow-row">
            <div className="mj-eyebrow-bar mint" />
            <div className="mj-eyebrow-title">الفصول الدراسية</div>
          </div>

          <div className="mj-term-grid" style={{ marginTop: 18 }}>
            <Link href="/first-term" className="mj-term-card mj-term-1">
              <span className="mj-tc-eyebrow">
                <Layers size={12} /> الفصل الأول
              </span>
              <div>
                <h3 className="mj-tc-title">الفصل الدراسي الأول</h3>
                <p className="mj-tc-desc">مقررات وفصول النصف الأول لجميع الصفوف السعودية بتنظيم يسهل عليك المذاكرة.</p>
              </div>
              <span className="mj-tc-cta">تصفح المقررات <ArrowLeft size={16} /></span>
            </Link>

            <Link href="/second-term" className="mj-term-card mj-term-2">
              <span className="mj-tc-eyebrow">
                <Layers size={12} /> الفصل الثاني
              </span>
              <div>
                <h3 className="mj-tc-title">الفصل الدراسي الثاني</h3>
                <p className="mj-tc-desc">محتوى شامل ومنظم مع عارض PDF ومشغل فيديو مخصص لكل فصل دراسي.</p>
              </div>
              <span className="mj-tc-cta">تصفح المقررات <ArrowLeft size={16} /></span>
            </Link>
          </div>

          {/* Stats strip */}
          <div className="mj-stat-strip" style={{ marginTop: 20 }}>
            <div className="mj-stat-card">
              <div className="mj-stat-num">{coursesCount}</div>
              <div className="mj-stat-label">مقرر سعودي متاح</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num" style={{ color: 'var(--brand-mint)' }}>{chaptersCount}</div>
              <div className="mj-stat-label">فصل دراسي منشور</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num" style={{ color: 'var(--brand-coral)' }}>١٢</div>
              <div className="mj-stat-label">صف دراسي</div>
            </div>
            <div className="mj-stat-card">
              <div className="mj-stat-num">١٠٠٪</div>
              <div className="mj-stat-label">مجاني للجميع</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
