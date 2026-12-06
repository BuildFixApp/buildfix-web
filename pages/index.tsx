import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>BuildFix | AI Building Inspection South Africa</title>
        <meta name="description" content="Instantly diagnose any building defect with AI. Upload a photo and get repair costs, DIY guides, and qualified contractors in Cape Town and across South Africa." />
        <meta name="keywords" content="building inspection Cape Town, roof leak repair, waterproofing South Africa, building defects diagnosis, building maintenance app SA" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <nav style={S.nav}>
        <div style={S.navInner}>
          <span style={S.logo}>🔧 BuildFix</span>
          <div style={S.navLinks}>
            <Link href="/diagnose" style={S.navLink}>Diagnose</Link>
            <Link href="/contractors" style={S.navLink}>Contractors</Link>
            <Link href="/diagnose" style={S.navBtn}>Try Free</Link>
          </div>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section style={S.hero}>
          <div style={S.heroInner}>
            <div style={S.badge}>🇿🇦 Built for South Africa</div>
            <h1 style={S.h1}>Diagnose Any Building Defect <span style={S.green}>Instantly</span></h1>
            <p style={S.heroSub}>Upload a photo. Get an AI-powered diagnosis with repair costs, DIY guides, and qualified contractors — in seconds.</p>
            <div style={S.heroBtns}>
              <Link href="/diagnose" style={S.primaryBtn}>📸 Upload a Photo — It's Free</Link>
              <a href="#how" style={S.outlineBtn}>How it works</a>
            </div>
            <p style={S.heroNote}>No sign-up required · Cape Town 2026 rates · VAT inclusive</p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" style={S.section}>
          <h2 style={S.h2}>How It Works</h2>
          <div style={S.grid3}>
            {[
              { icon: '📸', title: 'Take a Photo', desc: 'Photograph the defect — roof, wall, ceiling, plumbing, anything.' },
              { icon: '🤖', title: 'AI Analyses It', desc: 'Our AI identifies the problem and calculates repair costs at current SA market rates.' },
              { icon: '🔧', title: 'Fix It', desc: 'Follow the DIY guide or request a vetted contractor with a fixed price upfront.' },
            ].map(s => (
              <div key={s.title} style={S.card}>
                <div style={S.cardIcon}>{s.icon}</div>
                <h3 style={S.cardTitle}>{s.title}</h3>
                <p style={S.cardDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT WE DIAGNOSE */}
        <section style={{ ...S.section, background: '#161625', maxWidth: '100%', padding: '60px 20px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={S.h2}>What We Diagnose</h2>
            <div style={S.chipGrid}>
              {['💧 Roof Leaks','🧱 Plaster Cracks','🔌 Electrical Faults','🚿 Plumbing Issues','🌧️ Waterproofing','🪟 Window Seals','🏠 Structural Cracks','🎨 Damp & Paint','🔩 Carpentry & Timber'].map(d => (
                <div key={d} style={S.chip}>{d}</div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY BUILDFIX */}
        <section style={S.section}>
          <h2 style={S.h2}>Why BuildFix</h2>
          <div style={S.grid4}>
            {[
              { icon: '📊', title: 'Real SA Rates', desc: 'Priced at Cape Town 2026 market rates, VAT inclusive.' },
              { icon: '⚡', title: 'Instant Results', desc: 'Full diagnosis in under 10 seconds.' },
              { icon: '🏗️', title: '26 Years Experience', desc: 'Built by a qualified quantity surveyor and building contractor.' },
              { icon: '🛡️', title: 'No Hidden Costs', desc: 'Fixed price quotes. What you see is what you pay.' },
            ].map(t => (
              <div key={t.title} style={S.trustCard}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{t.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{t.title}</h3>
                <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={S.ctaBanner}>
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Ready to diagnose your building?</h2>
          <p style={{ color: '#aaa', marginBottom: 28, fontSize: 16 }}>Free to use. No sign-up. Instant results.</p>
          <Link href="/diagnose" style={S.primaryBtn}>📸 Start Free Diagnosis</Link>
        </section>

        {/* APP BANNER */}
        <section style={S.appBanner}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>Get the BuildFix App</h3>
            <p style={{ color: '#aaa', fontSize: 14 }}>Diagnose on the go. Available for Android.</p>
          </div>
          <a href="#" style={S.purpleBtn}>📱 Download App</a>
        </section>
      </main>

      <footer style={S.footer}>
        <p>© 2026 BuildFix · mybuildapp.co.za · Built in Cape Town 🇿🇦</p>
      </footer>
    </>
  );
}

const S = {
  nav: { background: '#0f0f1a', borderBottom: '1px solid #1a1a2e', padding: '0 20px', position: 'sticky', top: 0, zIndex: 100 },
  navInner: { maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 },
  logo: { fontSize: 20, fontWeight: 700 },
  navLinks: { display: 'flex', alignItems: 'center', gap: 24 },
  navLink: { color: '#aaa', textDecoration: 'none', fontSize: 15 },
  navBtn: { background: '#1D9E75', color: '#fff', padding: '8px 18px', borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 600 },
  hero: { background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)', padding: '80px 20px' },
  heroInner: { maxWidth: 700, margin: '0 auto', textAlign: 'center' },
  badge: { display: 'inline-block', background: '#1a2a1a', color: '#1D9E75', padding: '6px 14px', borderRadius: 20, fontSize: 13, marginBottom: 24, border: '1px solid #1D9E75' },
  h1: { fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 20 },
  green: { color: '#1D9E75' },
  heroSub: { fontSize: 18, color: '#aaa', marginBottom: 32, lineHeight: 1.6 },
  heroBtns: { display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 },
  primaryBtn: { background: '#1D9E75', color: '#fff', padding: '14px 28px', borderRadius: 10, textDecoration: 'none', fontSize: 16, fontWeight: 700, display: 'inline-block' },
  outlineBtn: { background: 'transparent', color: '#fff', padding: '14px 28px', borderRadius: 10, textDecoration: 'none', fontSize: 16, border: '1px solid #333', display: 'inline-block' },
  heroNote: { color: '#666', fontSize: 13 },
  section: { padding: '60px 20px', maxWidth: 1100, margin: '0 auto' },
  h2: { fontSize: 32, fontWeight: 700, textAlign: 'center', marginBottom: 40 },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 },
  card: { background: '#161625', borderRadius: 12, padding: 28, textAlign: 'center' },
  cardIcon: { fontSize: 40, marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: 600, marginBottom: 10 },
  cardDesc: { color: '#aaa', lineHeight: 1.6 },
  chipGrid: { display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  chip: { background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: 20, padding: '8px 16px', fontSize: 14, color: '#ddd' },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 },
  trustCard: { background: '#161625', borderRadius: 12, padding: 24 },
  ctaBanner: { background: '#1a2a1a', padding: '60px 20px', textAlign: 'center' },
  appBanner: { background: '#161625', padding: '28px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32, flexWrap: 'wrap' },
  purpleBtn: { background: '#7F77DD', color: '#fff', padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 },
  footer: { background: '#0f0f1a', borderTop: '1px solid #1a1a2e', padding: 20, textAlign: 'center', color: '#666', fontSize: 13 },
};