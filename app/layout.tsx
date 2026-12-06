import type { Metadata } from 'next'
import { Tajawal } from 'next/font/google'
// @ts-ignore
import './globals.css' 
import { ClerkProvider } from '@clerk/nextjs'
import { ToastProvider } from '@/components/providers/toaster-provider'
import { ConfettiProvider } from '@/components/providers'

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '700', '800'],
})

export const metadata: Metadata = {
  title: 'الواجب · منصة المناهج السعودية',
  description: 'المنصة التعليمية الأولى للوصول إلى أفضل المذكرات والكتب الدراسية لجميع المراحل',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider dynamic afterSignOutUrl="/">
      <html lang="ar" dir="rtl" data-theme="dark">
        <head>
          {/* Restore theme from localStorage before first paint */}
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){try{var t=localStorage.getItem('mj-theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
            }}
          />
        </head>
        <body className={tajawal.className}>
          <ConfettiProvider />
          <ToastProvider />
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
