import Head from 'next/head';
import Link from 'next/link';

const contractors = [
  { name: 'Cape Builds', specialties: ['Waterproofing', 'Roofing', 'Plaster'], rating: 4.8, jobs: 142, area: 'Cape Town · Southern Suburbs' },
  { name: 'Fix It Fast', specialties: ['Plumbing', 'Electrical', 'General'], rating: 4.6, jobs: 89, area: 'Cape Town · Northern Suburbs' },
  { name: 'Pro Repair SA', specialties: ['Structural', 'Roofing', 'Painting'], rating: 4.9, jobs: 203, area: 'Cape Town · All Areas' },
];

export default function Contractors() {
  return (
    <>
      <Head>
        <title>Find a Building Contractor Cape Town | BuildFix</title>
        <meta name="description" content="Find vetted building contractors in Cape Town with fixed price quotes. No surprises, no hidden costs." />
      </Head>
      <nav style={{ background: '#0f0f1a', borderBottom: '1px solid #1a1a2e', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 18 }}>🔧 BuildFix</Link>
        <Link href="/diagnose" style={{ background: '#1D9E75', color: '#fff', padding: '8px 16px', borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>Diagnose Free</Link>
      </nav>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Vetted Contractors</h1>
        <p style={{ color: '#aaa', marginBottom: 32 }}>All contractors are verified by BuildFix. Fixed price quotes — no surprises.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {contractors.map((c) => (
            <div key={c.name} style={{ background: '#161625', borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <h2 style={{ fontSize: 18, fontWeight: 600 }}>{c.name}</h2>
                  <p style={{ color: '#aaa', fontSize: 13, marginTop: 2 }}>📍 {c.area}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#f0a500', fontWeight: 600 }}>⭐ {c.rating}</p>
                  <p style={{ color: '#aaa', fontSize: 12 }}>{c.jobs} jobs</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                {c.specialties.map(s => (
                  <span key={s} style={{ background: '#1a1a2e', border: '1px solid #2a2a3e', borderRadius: 20, padding: '4px 12px', fontSize: 12, color: '#ccc' }}>{s}</span>
                ))}
              </div>
              <button style={{ width: '100%', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: 8, padding: 12, fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                Request Quote
              </button>
            </div>
          ))}
        </div>

        <div style={{ background: '#1a2a1a', border: '1px solid #1D9E75', borderRadius: 12, padding: 24, marginTop: 32, textAlign: 'center' }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Are you a contractor?</h3>
          <p style={{ color: '#aaa', fontSize: 14, marginBottom: 16 }}>Join BuildFix and receive verified job leads in your area.</p>
          <button style={{ background: '#1D9E75', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 24px', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
            Apply to Join
          </button>
        </div>
      </main>
    </>
  );
}