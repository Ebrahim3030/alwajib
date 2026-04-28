import Link from 'next/link'
import { LogoMark } from '@/components/logo-mark'
import { Instagram, Twitter, Facebook, Mail, Phone, Heart, Send } from 'lucide-react'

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
                <div style={{ fontSize: 11, color: '#8A95AE' }}>alwajeb.net</div>
              </div>
            </div>
            <p className="mj-footer-brand-text">
              المنصة التعليمية الأولى للوصول إلى أفضل المذكرات والكتب الدراسية لجميع المراحل التعليمية في مكان واحد وبسهولة تامة.
            </p>
            <div className="mj-footer-social">
              <a href="#" aria-label="instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="telegram"><Send size={18} /></a>
            </div>
          </div>

          {/* Quick links */}
          <div className="mj-footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li><Link href="/">الرئيسية</Link></li>
              <li><Link href="/first-term">تصفح المواد</Link></li>
              <li><Link href="/about">من نحن</Link></li>
              <li><Link href="/search">المراجعة النهائية</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="mj-footer-col">
            <h4>قانوني</h4>
            <ul>
              <li><Link href="/privacy">سياسة الخصوصية</Link></li>
              <li><Link href="/terms">شروط الاستخدام</Link></li>
              <li><Link href="/refund">سياسة الاسترجاع</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="mj-footer-col">
            <h4>تواصل معنا</h4>
            <div className="mj-footer-contact">
              <div><Mail size={14} /> support@alwajeb.com</div>
              <div><Phone size={14} /> +20 123 456 789</div>
            </div>
          </div>
        </div>

        <div className="mj-footer-bottom">
          <div>© {new Date().getFullYear()} منصة الواجب التعليمية. جميع الحقوق محفوظة.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            صنع بحب <Heart size={14} fill="#E5524B" color="#E5524B" /> للتعليم
          </div>
        </div>
      </div>
    </footer>
  )
}
