// 'use client'

// import { UserButton, useAuth } from '@clerk/nextjs'
// import { usePathname, useRouter } from 'next/navigation'
// import { LogOut } from 'lucide-react'
// import Link from 'next/link'

// import { Button } from '@/components/ui/button'
// import { SearchInput } from './search-input'
// import { isTeacher } from '@/lib/teacher'




// export const NavbarRoutes = () => {
//   const { userId } = useAuth()

//   const pathname = usePathname()
//   const router = useRouter()

//   const isTeacherPage = pathname?.startsWith('/teacher')
//   const isCoursePage = pathname?.includes('/courses')
//   const isSearchPage = pathname?.includes('/search')





//   return (
//     <>



//       {isSearchPage && (
//         <div className="hidden md:block">
//           <SearchInput />
//         </div>
//       )}
     
//       <div className="ml-auto flex gap-x-2">
//         {isTeacherPage || isCoursePage ? (
//           <Link href="/">
//             <Button size="sm" variant="ghost">
//               <LogOut className="mr-2 h-4 w-4" />
//               Exit
//             </Button>
//           </Link>
//         ) : isTeacher(userId) ? (
//           <Link href="/teacher/courses">
//             <Button size="sm" variant="ghost">
//               Teacher mode
//             </Button>
//           </Link>
//         ) : null}
//         <UserButton />
//       </div>
//     </>
//   )
// }


"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { LogOut, Home, ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SearchInput } from "./search-input";
import { isTeacher } from "@/lib/teacher";

// قاموس لترجمة المسارات إلى أسماء عربية واضحة
const routeNames: Record<string, string> = {
  "/": "الرئيسية",
  "/search": "البحث والمقررات",
  "/first-term": "الترم الأول",
  "/second-term": "الترم الثاني",
  "/teacher/courses": "إدارة لوحة المعلم",
};

export const NavbarRoutes = () => {
  const { userId } = useAuth();
  const pathname = usePathname();

  const isTeacherPage = pathname?.startsWith("/teacher");
  const isPlayerPage = pathname?.includes("/view");
  const isSearchPage = pathname === "/search";

  // استخراج اسم الصفحة الحالية من القاموس، أو إظهار اسم افتراضي
  const currentPageName = routeNames[pathname] || "تفاصيل المادة";

  return (
    <div className="flex w-full items-center justify-between" dir="rtl">
      {/* الجزء الأيمن: مسار التنقل (Breadcrumbs) */}
      <div className="hidden sm:flex items-center gap-x-2 text-sm font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition flex items-center gap-x-1">
          <Home className="w-4 h-4" />
          <span>الرئيسية</span>
        </Link>
        {pathname !== "/" && (
          <>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-slate-900 font-bold bg-slate-100 px-2 py-1 rounded-md">
              {currentPageName}
            </span>
          </>
        )}
      </div>

      {/* شريط البحث يظهر فقط في صفحة البحث */}
      {isSearchPage && (
        <div className="hidden md:block mx-auto">
          <SearchInput />
        </div>
      )}

      {/* الجزء الأيسر: الأزرار وحساب المستخدم */}
      <div className="flex gap-x-2 ml-auto items-center">
        {isTeacherPage || isPlayerPage ? (
          <Link href="/">
            <Button size="sm" variant="ghost" className="text-slate-600 hover:bg-emerald-50 hover:text-emerald-600">
              <LogOut className="ml-2 h-4 w-4" />
              الخروج للرئيسية
            </Button>
          </Link>
        ) : isTeacher(userId) ? (
          <Link href="/teacher/courses">
            <Button size="sm" variant="ghost" className="border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100">
              وضع المعلم
            </Button>
          </Link>
        ) : null}
        
        <div className="border-r border-slate-200 pr-3 mr-3">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </div>
  );
};
