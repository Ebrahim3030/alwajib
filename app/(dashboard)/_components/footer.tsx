import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { Mail, Heart, Send } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="mj-footer">
      <div className="mj-container">
        <div className="mj-footer-grid">
          {/* Brand */}
          <div className="mj-footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <LogoMark size={42} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>الواجب</div>
                <div style={{ fontSize: 11, color: '#8A95AE' }}>المنصة السعودية المجانية</div>
              </div>
            </div>
            <p className="mj-footer-brand-text">
              منصة تعليمية مجانية بالكامل لطلاب ومعلمي المملكة العربية السعودية، تجمع المناهج والملفات والشروحات لجميع المراحل الدراسية.
            </p>
            <div className="mj-footer-social">
              <a href="https://t.me/" target="_blank" rel="noopener noreferrer" aria-label="telegram">
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="mj-footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li><Link href="/">الرئيسية</Link></li>
              <li><Link href="/first-term">الفصل الدراسي الأول</Link></li>
              <li><Link href="/second-term">الفصل الدراسي الثاني</Link></li>
              <li><Link href="/search">تصفح كل المواد</Link></li>
            </ul>
          </div>

          {/* Accounts */}
          <div className="mj-footer-col">
            <h4>الحسابات</h4>
            <ul>
              <li><Link href="/sign-up?role=student">تسجيل طالب عبر Google</Link></li>
              <li><Link href="/sign-up?role=teacher">تسجيل معلم عبر Google</Link></li>
              <li><Link href="/teacher/courses">بوابة المعلمين</Link></li>
              <li><Link href="/about">من نحن</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="mj-footer-col">
            <h4>تواصل معنا</h4>
            <div className="mj-footer-contact">
              <div><Mail size={14} /> support@alwajeb.sa</div>
            </div>
          </div>
        </div>

        <div className="mj-footer-bottom">
          <div>© {new Date().getFullYear()} منصة الواجب التعليمية. جميع الحقوق محفوظة.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            صنع بحب <Heart size={14} fill="#E5524B" color="#E5524B" /> للتعليم في المملكة
          </div>
        </div>
      </div>
    </footer>
  )
}
