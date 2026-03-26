// import { auth } from '@clerk/nextjs/server'
// import { redirect } from 'next/navigation'

// import { db } from '@/lib/db'
// import { Categories } from './_component/category'
// import { SearchInput } from '@/components/search-input'
// import { getCourses } from '@/actions/get-courses'
// import CoursesList from '@/components/course-list'

// interface SearchPageProps {
//   searchParams: Promise<{
//     title: string
//     categoryId: string
//   }>
// }

// const SearchPage = async ({ searchParams }: SearchPageProps) => {
// const userId = "user_3A830xm533ptPwAaIqy3rpeCm9o";
//   if (!userId) {
//    // اترك الكود يكمل ليعرض الصفحة العامة أو الكورسات المتاحة للجميع
// }

//   const categories = await db.category.findMany({
//     // orderBy: {
//     //   name: 'asc',
//     // },
//   })

//   const courses = await getCourses({
//     userId,
//     ...(await searchParams),
//   })
//   console.log("DEBUG: Courses count:", courses.length);

//   return (
//     <>
//       <div className="block px-6 pt-6 md:mb-0 md:hidden">
//         <SearchInput />
//       </div>
//       <div className="space-y-4 p-6">
//         <Categories items={categories} />
//         <CoursesList items={courses} />
//       </div>
//     </>
//   )
// }

// export default SearchPage


import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { Categories } from './_component/category'
import { SearchInput } from '@/components/search-input'
import { getCourses } from '@/actions/get-courses'
import CoursesList from '@/components/course-list'

interface SearchPageProps {
  searchParams: Promise<{
    title: string
    categoryId: string
  }>
}

const SearchPage = async ({ searchParams }: SearchPageProps) => {
  // const userId = "user_3A830xm533ptPpeCm9o";
  const userId = "user_3A830xm533ptPpeCm9o";

  if (!userId) {
    // return redirect('/')
  }

  const categories = await db.category.findMany({
    orderBy: {
      name: 'asc',
    },
  })

  const courses = await getCourses({
    userId,
    ...(await searchParams),
  })

  return (
    <>
      <div className="block px-6 pt-6 md:mb-0 md:hidden">
        <SearchInput />
      </div>
      <div className="space-y-4 p-6">
        <Categories items={categories} />
        <CoursesList items={courses} />
      </div>
    </>
  )
}

export default SearchPage