import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function Results() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [showDiy, setShowDiy] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('buildfix_result');
    if (!stored) { router.push('/diagnose'); return; }
    setData(JSON.parse(stored));
  }, []);

  if (!data) return null;

  const {
    defect_type, severity, likely_cause, recommended_action,
    professional_required, diy_total_material_cost_zar, diy_time_hours,
    diy_skill_level, diy_steps, contractor_task_rate_zar,
    contractor_rate_per_unit, contractor_unit, imagePreview,
  } = data;

  const sevColor = { low: '#1D9E75', medium: '#f0a500', high: '#E24B4A', critical: '#E24B4A' }[severity] || '#aaa';

  return (
    <>
      <Head>
        <title>Diagnosis Result | BuildFix</title>
      </Head>
      <nav style={{ background: '#0f0f1a', borderBottom: '1px solid #1a1a2e', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 18 }}>🔧 BuildFix</Link>
        <Link href="/diagnose" style={{ color: '#1D9E75', textDecoration: 'none', fontSize: 14 }}>+ New Diagnosis</Link>
      </nav>

      <main style={{ maxWidth: 580, margin: '0 auto', padding: '24px 20px' }}>
        {imagePreview && <img src={imagePreview} alt="Defect" style={{ width: '100%', borderRadius: 12, marginBottom: 16, maxHeight: 240, objectFit: 'cover' }} />}

        {/* Defect header */}
        <div style={C.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={C.label}>DIAGNOSIS</p>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{defect_type}</h2>
            </div>
            <span style={{ background: sevColor + '22', color: sevColor, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', whiteSpace: 'nowrap', marginLeft: 12 }}>{severity}</span>
          </div>
        </div>

        {/* Cause & Action */}
        <div style={C.card}>
          <p style={C.label}>LIKELY CAUSE</p>
          <p style={{ lineHeight: 1.6, marginBottom: 16 }}>{likely_cause}</p>
          <p style={C.label}>RECOMMENDED ACTION</p>
          <p style={{ lineHeight: 1.6 }}>{recommended_action}</p>
        </div>

        {/* Cost cards */}
        {professional_required ? (
          <>
            <div style={{ background: '#E24B4A18', border: '1px solid #E24B4A', borderRadius: 12, padding: 16, marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 20 }}>⚠️</span>
                <p style={{ color: '#E24B4A', fontWeight: 500, lineHeight: 1.5 }}>This issue requires a qualified professional. Do not attempt DIY.</p>
              </div>
            </div>
            <div style={{ background: '#7F77DD18', border: '1px solid #7F77DD', borderRadius: 12, padding: 20, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <p style={{ color: '#7F77DD', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>CONTRACTOR RATE</p>
                  <p style={{ fontSize: 28, fontWeight: 700 }}>R {contractor_task_rate_zar?.toLocaleString() || '850+'}</p>
                  {contractor_rate_per_unit > 0 && (
                    <p style={{ color: '#aaa', fontSize: 13, marginTop: 4 }}>R {contractor_rate_per_unit}/{contractor_unit} · Labour + materials</p>
                  )}
                </div>
                <Link href="/contractors" style={{ background: '#7F77DD', color: '#fff', padding: '10px 20px', borderRadius: 8, textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
                  Find Contractor
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div style={{ background: '#1D9E7518', border: '1px solid #1D9E75', borderRadius: 12, padding: 16 }}>
              <p style={{ color: '#1D9E75', fontSize: 11, fontWeight: 600, marginBottom: 8 }}>DIY</p>
              <p style={{ fontSize: 24, fontWeight: 700 }}>R {diy_total_material_cost_zar?.toLocaleString()}</p>
              <p style={{ color: '#aaa', fontSize: 12, marginTop: 4 }}>{diy_time_hours}hrs · {diy_skill_level}</p>
              {diy_steps?.length > 0 && (
                <>
                  <button onClick={() => setShowDiy(!showDiy)} style={{ background: 'transparent', border: '1px solid #1D9E75', color: '#1D9E75', borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer', marginTop: 10, width: '100%' }}>
                    {showDiy ? 'Hide guide' : 'View DIY guide'}
                  </button>
                  {showDiy && (
                    <div style={{ marginTop: 10 }}>
                      {diy_steps.map((step, i) => <p key={i} style={{ color: '#ccc', fontSize: 12, marginBottom: 6, lineHeight: 1.4 }}>• {step}</p>)}
                    </div>
                  )}
                </>
              )}
            </div>
            <div style={{ background: '#7F77DD18', border: '1px solid #7F77DD', borderRadius: 12, padding: 16 }}>
              <p style={{ color: '#7F77DD', fontSize: 11, fontWeight: 600, marginBottom: 8 }}>CONTRACTOR</p>
              <p style={{ fontSize: 24, fontWeight: 700 }}>R {contractor_task_rate_zar?.toLocaleString() || '850+'}</p>
              {contractor_rate_per_unit > 0 && (
                <p style={{ color: '#aaa', fontSize: 12, marginTop: 4 }}>R {contractor_rate_per_unit}/{contractor_unit}</p>
              )}
              <p style={{ color: '#aaa', fontSize: 12, marginTop: 4 }}>Labour + materials</p>
              <Link href="/contractors" style={{ display: 'block', background: '#7F77DD', color: '#fff', padding: '8px', borderRadius: 6, textDecoration: 'none', fontSize: 12, fontWeight: 600, textAlign: 'center', marginTop: 10 }}>
                Request
              </Link>
            </div>
          </div>
        )}

        {/* App CTA */}
        <div style={{ background: '#1a1a2e', borderRadius: 12, padding: 24, textAlign: 'center', marginTop: 20 }}>
          <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>📱 Get the BuildFix App</p>
          <p style={{ color: '#aaa', fontSize: 13, marginBottom: 16 }}>Save diagnoses, track repairs, and get instant quotes on the go.</p>
          <a href="#" style={{ background: '#1D9E75', color: '#fff', padding: '10px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Download for Android</a>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link href="/diagnose" style={{ color: '#1D9E75', textDecoration: 'none', fontSize: 14 }}>+ Diagnose another problem</Link>
        </div>
      </main>
    </>
  );
}

const C = {
  card: { background: '#161625', borderRadius: 12, padding: 20, marginBottom: 12 },
  label: { color: '#aaa', fontSize: 11, fontWeight: 600, letterSpacing: 1, marginBottom: 4 },
};