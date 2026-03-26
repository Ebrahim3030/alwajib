'use client'

import { UserButton, useAuth } from '@clerk/nextjs'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { SearchInput } from './search-input'
import { isTeacher } from '@/lib/teacher'




export const NavbarRoutes = () => {
  const { userId } = useAuth()

  const pathname = usePathname()
  const router = useRouter()

  const isTeacherPage = pathname?.startsWith('/teacher')
  const isCoursePage = pathname?.includes('/courses')
  const isSearchPage = pathname?.includes('/search')


  const grades = [
    { label: 'Grade 1', path: '/grade-one' },
    { label: 'Grade 2', path: '/grade-two' },
    { label: 'Grade 3', path: '/grade-three' },
    { label: 'Grade 4', path: '/grade-four' },
    { label: 'Grade 5', path: '/grade-five' },
  ];
  // const onClick = () => {
  //   router.push(`/grade-one`)
  // }
  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <>
      <div className="flex flex-row gap-y-1 px-3 py-4">
      {grades.map((grade) => {
        const isActive = pathname === grade.path;
        
        return (
          <button
            key={grade.path}
            onClick={() => handleNavigation(grade.path)}
            className={`
              group flex items-center gap-x-3 rounded-lg px-8 py-3 text-sm font-medium transition-all
              duration-200 ease-in-out outline-none
              ${isActive 
                ? 'bg-sky-100 text-sky-700 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-600'
              }
            `}
          >
            {/* شريط جانبي صغير يظهر فقط عند الاختيار */}
            {/* <div className={`
              absolute left-0 h-6 w-1 rounded-r-full bg-sky-700 transition-opacity
              ${isActive ? 'opacity-100' : 'opacity-0'}
            `} /> */}

            {/* يمكنك إضافة أيقونة هنا إذا أردت مستقبلاً */}
            <span className="truncate">
              {grade.label}
            </span>
            
            {/* سهم صغير يظهر عند التمرير (Hover) */}
            {!isActive && (
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 text-xs">
                →
              </span>
            )}
          </button>
        );
      })}
    </div>


      {/* {isSearchPage && (
        <div className="hidden md:block">
          <SearchInput />
        </div>
      )}
     
      <div className="ml-auto flex gap-x-2">
        {isTeacherPage || isCoursePage ? (
          <Link href="/">
            <Button size="sm" variant="ghost">
              <LogOut className="mr-2 h-4 w-4" />
              Exit
            </Button>
          </Link>
        ) : isTeacher(userId) ? (
          <Link href="/teacher/courses">
            <Button size="sm" variant="ghost">
              Teacher mode
            </Button>
          </Link>
        ) : null}
        <UserButton />
      </div> */}
    </>
  )
}
