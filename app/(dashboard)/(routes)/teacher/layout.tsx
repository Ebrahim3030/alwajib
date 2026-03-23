import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { isTeacher } from '@/lib/teacher'

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
const userId = "user_3A830xm533ptPwAaIqy3rpeCm9o";
  if (!isTeacher(userId)) {
    return redirect('/')
  }
  console.log("teacher page")
  return <>
  <div>alfhg</div>
  {children}
  </>
}
