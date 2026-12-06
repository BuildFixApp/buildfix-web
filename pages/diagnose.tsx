import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

const API = 'https://buildfixapi-production.up.railway.app';

export default function Diagnose() {
  const router = useRouter();
  const fileRef = useRef();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const submit = async () => {
    if (!image) return setError('Please upload a photo first.');
    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('image', image);
      fd.append('location', location || 'Unknown');
      fd.append('area', area || '');
      fd.append('context', context || '');
      const res = await fetch(`${API}/api/diagnose`, { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Diagnosis failed. Please try again.');
      const data = await res.json();
      localStorage.setItem('buildfix_result', JSON.stringify({ ...data, imagePreview: preview }));
      router.push('/results');
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0f0f1a', textAlign: 'center', padding: 20 }}>
      <div style={{ fontSize: 56, marginBottom: 20 }}>🔍</div>
      <h2 style={{ fontSize: 24, marginBottom: 10 }}>Analysing your photo...</h2>
      <p style={{ color: '#aaa', marginBottom: 32 }}>Our AI building inspector is on the case</p>
      <div style={{ width: 200, height: 4, background: '#1a1a2e', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: '70%', height: '100%', background: '#1D9E75' }} />
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Diagnose a Building Defect | BuildFix</title>
        <meta name="description" content="Upload a photo of your building defect and get an instant AI diagnosis with repair costs for South Africa." />
      </Head>
      <nav style={{ background: '#0f0f1a', borderBottom: '1px solid #1a1a2e', padding: '16px 24px' }}>
        <Link href="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 18 }}>🔧 BuildFix</Link>
      </nav>
      <main style={{ maxWidth: 580, margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Upload a Photo</h1>
        <p style={{ color: '#aaa', marginBottom: 32 }}>Take a clear photo of the defect and answer a few quick questions.</p>

        {/* Upload zone */}
        <div
          onClick={() => fileRef.current.click()}
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          onDragOver={(e) => e.preventDefault()}
          style={{ border: `2px dashed ${preview ? '#1D9E75' : '#333'}`, borderRadius: 12, padding: preview ? 0 : 48, textAlign: 'center', cursor: 'pointer', marginBottom: 24, background: '#161625', overflow: 'hidden' }}
        >
          {preview
            ? <img src={preview} alt="Preview" style={{ width: '100%', maxHeight: 280, objectFit: 'contain' }} />
            : (<>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
                <p style={{ color: '#aaa' }}>Click to upload or drag a photo here</p>
                <p style={{ color: '#555', fontSize: 12, marginTop: 8 }}>JPG, PNG or HEIC</p>
              </>)}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFile(e.target.files[0])} />
        </div>
        {preview && (
          <button onClick={() => fileRef.current.click()} style={{ background: 'transparent', border: '1px solid #333', color: '#aaa', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', marginBottom: 16, fontSize: 13 }}>
            🔄 Change photo
          </button>
        )}

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          <div>
            <label style={L}>📍 Location <span style={{ color: '#aaa' }}>(where is the defect?)</span></label>
            <input style={I} placeholder="e.g. Main bedroom ceiling, Kitchen wall..." value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
          <div>
            <label style={L}>📐 Approximate affected area <span style={{ color: '#555' }}>(optional)</span></label>
            <input style={I} placeholder="e.g. 5m², 3 linear metres..." value={area} onChange={(e) => setArea(e.target.value)} />
          </div>
          <div>
            <label style={L}>💬 Additional context <span style={{ color: '#555' }}>(optional)</span></label>
            <textarea style={{ ...I, height: 80, resize: 'vertical' }} placeholder="e.g. Started after heavy rain, getting worse over winter..." value={context} onChange={(e) => setContext(e.target.value)} />
          </div>
        </div>

        {error && <p style={{ color: '#E24B4A', marginBottom: 16, fontSize: 14 }}>⚠️ {error}</p>}

        <button onClick={submit} disabled={!image} style={{ width: '100%', background: image ? '#1D9E75' : '#2a2a3e', color: '#fff', border: 'none', borderRadius: 10, padding: 16, fontSize: 16, fontWeight: 700, cursor: image ? 'pointer' : 'not-allowed' }}>
          🔍 Diagnose Now
        </button>

        <p style={{ color: '#555', fontSize: 12, textAlign: 'center', marginTop: 12 }}>Free · No sign-up required</p>
      </main>
    </>
  );
}

const L = { display: 'block', color: '#ccc', fontSize: 14, marginBottom: 6, fontWeight: 500 };
const I = { width: '100%', background: '#161625', border: '1px solid #2a2a3e', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 15, outline: 'none', display: 'block' };