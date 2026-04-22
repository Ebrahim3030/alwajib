// app/(dashboard)/layout.tsx
import { Navbar } from './_components/navbar'
import { Footer } from './_components/footer'
// import Sidebar from './_components/sidebar'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    // استخدام خلفية رمادية فاتحة جداً لإبراز البطاقات
    <div className="h-full bg-slate-50 min-h-screen flex flex-col font-sans">
      <div className="fixed inset-y-0 z-50 h-[80px] w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <Navbar />
      </div>
      
      {/* <div className="fixed inset-y-0 z-50 hidden h-full w-56 flex-col md:flex">
        <Sidebar />
      </div> */}
      
      <main className="pt-[80px] flex-grow flex flex-col">
        <div className="flex-grow w-full">
          {children}
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default DashboardLayout