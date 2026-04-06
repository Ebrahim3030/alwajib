// app/(dashboard)/_components/footer-routes.tsx
import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, BookOpen } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-slate-400 pt-16 pb-8 mt-20" dir="rtl">
      {/* خط علوي متدرج للفصل الجمالي */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
        
        {/* عمود الشعار */}
        <div className="col-span-1 md:col-span-1 space-y-6">
          <div className="flex items-center gap-x-2 text-white">
            <div className="bg-gradient-to-br from-emerald-400 to-sky-500 p-2 rounded-xl shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">الـواجـب</h2>
          </div>
          <p className="text-sm leading-relaxed font-medium">
            منصتك التعليمية الأولى للوصول إلى أفضل المذكرات والكتب الدراسية لجميع المراحل التعليمية في مكان واحد وبسهولة تامة.
          </p>
        </div>

        {/* روابط سريعة */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> روابط سريعة
          </h3>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-transform">الرئيسية</Link></li>
            <li><Link href="/search" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-transform">تصفح المواد</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-transform">من نحن</Link></li>
          </ul>
        </div>

        {/* سياسات */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-sky-500 rounded-full" /> قانوني
          </h3>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="/privacy" className="hover:text-sky-400 hover:translate-x-1 inline-block transition-transform">سياسة الخصوصية</Link></li>
            <li><Link href="/terms" className="hover:text-sky-400 hover:translate-x-1 inline-block transition-transform">شروط الاستخدام</Link></li>
          </ul>
        </div>

        {/* التواصل */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" /> تواصل معنا
          </h3>
          <div className="flex gap-4 mb-6">
            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-emerald-500 hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-sky-500 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-pink-500 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
          <div className="space-y-3 text-sm font-medium">
            <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-4 h-4 text-emerald-400" /> support@alwajib.com
            </div>
            <div className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-4 h-4 text-sky-400" /> +20 123 456 789
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium">
        <p>© {new Date().getFullYear()} منصة الواجب التعليمية. جميع الحقوق محفوظة.</p>
        <p className="flex items-center gap-1">صُنع بحب للتعليم <span className="text-red-500">❤️</span></p>
      </div>
    </footer>
  );
};