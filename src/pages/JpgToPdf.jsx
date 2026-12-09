import React, { useState } from 'react';

function fmtBytes(b) {
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / (1024 * 1024)).toFixed(2) + ' MB';
}

export default function JpgToPdf() {
  const [images, setImages] = useState([]);
  const [pageSize, setPageSize] = useState('a4');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const addImages = (e) => {
    const files = Array.from(e.target.files);
    const newImgs = files.map((f) => ({ file: f, url: URL.createObjectURL(f) }));
    setImages((prev) => [...prev, ...newImgs]);
    setDone(false);
    e.target.value = '';
  };

  const removeImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
    setDone(false);
  };

  const loadjsPDF = () =>
    new Promise((res) => {
      if (window.jspdf) return res();
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      s.onload = res;
      document.head.appendChild(s);
    });

  const convert = async () => {
    if (!images.length) return;
    setLoading(true);
    await loadjsPDF();
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: pageSize });
    const sizes = { a4: [210, 297], a3: [297, 420], letter: [215.9, 279.4] };
    const [pw, ph] = sizes[pageSize];

    for (let i = 0; i < images.length; i++) {
      if (i > 0) pdf.addPage();
      await new Promise((res) => {
        const el = new Image();
        el.onload = () => {
          const ratio = Math.min((pw * 0.95) / el.naturalWidth, (ph * 0.95) / el.naturalHeight);
          const w = el.naturalWidth * ratio;
          const h = el.naturalHeight * ratio;
          const x = (pw - w) / 2;
          const y = (ph - h) / 2;
          const fmt = images[i].file.type === 'image/png' ? 'PNG' : 'JPEG';
          pdf.addImage(el, fmt, x, y, w, h);
          res();
        };
        el.src = images[i].url;
      });
    }

    pdf.save(`converted_${Date.now()}.pdf`);
    setLoading(false);
    setDone(true);
  };

  const S = styles;

  return (
    <div style={S.page}>
      {/* Header */}
      <div style={S.header}>
        <h1 style={S.title}>📄 JPG / PNG <span style={{ color: '#2563eb' }}>to PDF</span></h1>
        <p style={S.sub}>Convert images to PDF using jsPDF — runs in your browser</p>
      </div>

      <div style={S.container}>
        {/* Upload */}
        <div style={S.card}>
          <label style={S.dropzone}>
            <span style={{ fontSize: '2rem' }}>🖼️</span>
            <strong style={{ marginTop: 8 }}>Click to add images</strong>
            <span style={S.subText}>JPG, PNG, WebP supported</span>
            <input type="file" accept="image/*" multiple onChange={addImages} style={{ display: 'none' }} />
          </label>
        </div>

        {/* Preview */}
        {images.length > 0 && (
          <div style={S.card}>
            <p style={S.label}>Selected ({images.length} images)</p>
            <div style={S.grid}>
              {images.map((img, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <img src={img.url} alt="" style={S.thumb} />
                  <button onClick={() => removeImage(i)} style={S.removeBtn}>✕</button>
                  <p style={S.thumbName}>{img.file.name.slice(0, 12)}...</p>
                </div>
              ))}
            </div>

            {/* Page Size */}
            <p style={{ ...S.label, marginTop: 20 }}>Page Size</p>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              {['a4', 'a3', 'letter'].map((s) => (
                <button key={s} onClick={() => setPageSize(s)} style={{
                  ...S.sizeBtn,
                  background: pageSize === s ? '#2563eb' : 'transparent',
                  color: pageSize === s ? '#fff' : '#64748b',
                  borderColor: pageSize === s ? '#2563eb' : '#e2e8f0',
                }}>
                  {s.toUpperCase()}
                </button>
              ))}
            </div>

            <button onClick={convert} disabled={loading} style={S.btn}>
              {loading ? 'Converting...' : `📄 Convert ${images.length} Image(s) to PDF`}
            </button>

            {done && (
              <div style={S.successBox}>✅ PDF downloaded successfully!</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' },
  header: {
    background: '#0f172a', padding: '48px 24px 40px', textAlign: 'center',
    borderBottom: '1px solid #1e293b',
  },
  title: { fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#f8fafc', margin: 0, marginBottom: 10 },
  sub: { color: '#94a3b8', fontSize: '0.9rem', margin: 0 },
  container: { maxWidth: 720, margin: '36px auto', padding: '0 20px 60px' },
  card: {
    background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14,
    padding: 26, marginBottom: 18, boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  dropzone: {
    border: '2px dashed #cbd5e1', borderRadius: 12, padding: '44px 20px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    cursor: 'pointer', background: '#f8fafc', color: '#475569',
  },
  subText: { color: '#94a3b8', fontSize: '0.82rem' },
  label: { fontWeight: 600, fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 10 },
  thumb: { width: '100%', height: 90, objectFit: 'cover', borderRadius: 8, border: '1px solid #e2e8f0' },
  thumbName: { fontSize: '0.7rem', color: '#94a3b8', textAlign: 'center', marginTop: 4 },
  removeBtn: {
    position: 'absolute', top: 4, right: 4, background: '#ef4444', border: 'none',
    borderRadius: '50%', width: 20, height: 20, color: '#fff', fontSize: '0.65rem',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  sizeBtn: {
    flex: 1, padding: '10px', borderRadius: 8, border: '1.5px solid',
    fontWeight: 700, cursor: 'pointer', fontSize: '0.88rem', textTransform: 'uppercase',
  },
  btn: {
    background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10,
    padding: '14px 24px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', width: '100%',
  },
  successBox: {
    marginTop: 14, background: '#f0fdf4', border: '1px solid #bbf7d0',
    borderRadius: 8, padding: '12px 16px', color: '#15803d', fontWeight: 600, fontSize: '0.88rem',
  },
};