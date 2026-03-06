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
    {grades.map((grade) => (
        <div
          key={grade.path}
          onClick={() => handleNavigation(grade.path)}
          className={`
           cursor-pointer p-2
            ${pathname === grade.path ? 'bg-slate-200 font-bold' : ''} 
          `}
        >
          {grade.label}
        </div>
      ))}


      {isSearchPage && (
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
      </div>
    </>
  )
}
