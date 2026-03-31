import { Navbar } from './_components/navbar'
import { Footer } from './_components/footer'
import Sidebar from './_components/sidebar'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full">
      <div className="fixed inset-y-0 z-50 h-[80px] w-full">
        <Navbar />
      </div>
      {/* <div className="fixed inset-y-0 z-50 hidden h-full w-56 flex-col md:flex">
        <Sidebar />
      </div> */}
     <main className="pt-[80px] flex-grow flex flex-col"> {/* flex-grow لتوزيع المساحة */}
        <div className="flex-grow p-6">
          {children}
        </div>
        <Footer /> {/* التذييل المنظم */}
      </main>
      
    </div>
  )
}

export default DashboardLayout
