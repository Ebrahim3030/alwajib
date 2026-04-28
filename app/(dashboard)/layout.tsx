import { Navbar } from './_components/navbar'
import { Footer } from './_components/footer'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-0)' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default DashboardLayout