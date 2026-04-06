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


// app/(dashboard)/_components/navbar-routes.tsx
"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { LogOut, Home, ChevronLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SearchInput } from "./search-input";
import { isTeacher } from "@/lib/teacher";

const routeNames: Record<string, string> = {
  "/": "الرئيسية",
  "/search": "البحث والمقررات",
  "/first-term": "الترم الأول",
  "/second-term": "الترم الثاني",
  "/teacher/courses": "لوحة المعلم",
};

export const NavbarRoutes = () => {
  const { userId } = useAuth();
  const pathname = usePathname();

  const isTeacherPage = pathname?.startsWith("/teacher");
  const isPlayerPage = pathname?.includes("/view");
  const isSearchPage = pathname === "/search";

  const currentPageName = routeNames[pathname] || "تفاصيل المادة";

  return (
    <div className="flex w-full items-center justify-between px-6 h-full" dir="rtl">
      {/* مسار التنقل بلمسة حديثة */}
      <div className="hidden sm:flex items-center gap-x-1.5 text-sm font-semibold">
        <Link 
          href="/" 
          className="flex items-center gap-x-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 px-3 py-2 rounded-full transition-all"
        >
          <Home className="w-4 h-4" />
          <span>الرئيسية</span>
        </Link>
        
        {pathname !== "/" && (
          <>
            <ChevronLeft className="w-4 h-4 text-slate-300" />
            <div className="flex items-center text-slate-800 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-full">
              {currentPageName}
            </div>
          </>
        )}
      </div>

      {isSearchPage && (
        <div className="hidden md:block mx-auto w-full max-w-md">
          <SearchInput />
        </div>
      )}

      {/* الأزرار الجانبية */}
      <div className="flex gap-x-3 ml-auto items-center">
        {isTeacherPage || isPlayerPage ? (
          <Link href="/">
            <Button size="sm" variant="ghost" className="rounded-full text-slate-600 hover:bg-slate-100 transition-colors">
              <LogOut className="ml-2 h-4 w-4" />
              الخروج
            </Button>
          </Link>
        ) : isTeacher(userId) ? (
          <Link href="/teacher/courses">
            <Button size="sm" className="rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-all shadow-sm">
              وضع المعلم
            </Button>
          </Link>
        ) : null}
        
        <div className="border-r border-slate-200 pr-3 mr-1">
          <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: "w-9 h-9 shadow-sm" } }} />
        </div>
      </div>
    </div>
  );
};