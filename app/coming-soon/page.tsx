import { LogoMark } from '@/components/logo-mark'

export default function ComingSoon() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-0)', textAlign: 'center', padding: 24 }}>
      <LogoMark size={64} />
      <h1 style={{ fontSize: 48, fontWeight: 800, color: 'var(--fg-1)', margin: '24px 0 12px' }}>منصة الواجب التعليمية</h1>
      <p style={{ fontSize: 18, color: 'var(--fg-3)' }}>نعمل على تجهيز المنصة لتجربة تعليمية فريدة.. قريباً!</p>
      <div className="mj-hero-pill" style={{ marginTop: 32 }}>
        <span className="mj-dot" style={{ background: 'var(--brand-mint)' }} />
        alwajeb.net
      </div>
    </div>
  )
}