import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-20" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* عمود الشعار والوصف */}
        <div className="col-span-1 md:col-span-1 space-y-4">
          <h2 className="text-2xl font-black text-white italic">الـواجـب</h2>
          <p className="text-sm leading-relaxed">
            منصتك التعليمية الأولى للوصول إلى أفضل المذكرات والكتب الدراسية لجميع المراحل التعليمية في مكان واحد وبسهولة تامة.
          </p>
        </div>

        {/* روابط سريعة */}
        <div>
          <h3 className="text-white font-bold mb-4">روابط سريعة</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-emerald-400 transition">الرئيسية</Link></li>
            <li><Link href="/search" className="hover:text-emerald-400 transition">تصفح المواد</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400 transition">من نحن</Link></li>
          </ul>
        </div>

        {/* سياسات وقوانين */}
        <div>
          <h3 className="text-white font-bold mb-4">قانوني</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-emerald-400 transition">سياسة الخصوصية</Link></li>
            <li><Link href="/terms" className="hover:text-emerald-400 transition">شروط الاستخدام</Link></li>
          </ul>
        </div>

        {/* تواصل معنا */}
        <div>
          <h3 className="text-white font-bold mb-4">تواصل معنا</h3>
          <div className="flex gap-4 mb-4">
            <Facebook className="w-5 h-5 hover:text-emerald-400 cursor-pointer" />
            <Twitter className="w-5 h-5 hover:text-emerald-400 cursor-pointer" />
            <Instagram className="w-5 h-5 hover:text-emerald-400 cursor-pointer" />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@alwajib.com</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +20 123 456 789</div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
        © {new Date().getFullYear()} منصة الواجب التعليمية. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
};