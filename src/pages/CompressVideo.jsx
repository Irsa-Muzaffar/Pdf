import React, { useState, useRef } from 'react';

function fmtBytes(b) {
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / (1024 * 1024)).toFixed(2) + ' MB';
}

export default function CompressVideo() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [outputUrl, setOutputUrl] = useState(null);
  const [outputSize, setOutputSize] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quality, setQuality] = useState(0.7);
  const videoRef = useRef();
  const canvasRef = useRef();

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setOutputUrl(null);
    setStatus('');
  };

  // Frame-by-frame canvas re-encoding (browser limitation — for demo/small videos)
  const compress = () => {
    if (!file) return;
    setLoading(true);
    setStatus('Processing... (this may take a moment for large videos)');

    const video = videoRef.current;
    const url = URL.createObjectURL(file);
    video.src = url;
    video.muted = true;

    video.onloadedmetadata = () => {
      const canvas = canvasRef.current;
      const scale = quality;
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(24);

      let mimeType = 'video/webm;codecs=vp8';
      if (!MediaRecorder.isTypeSupported(mimeType)) mimeType = 'video/webm';

      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 1_000_000 * quality });
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const out = URL.createObjectURL(blob);
        setOutputUrl(out);
        setOutputSize(blob.size);
        setStatus('Done!');
        setLoading(false);
        URL.revokeObjectURL(url);
      };

      recorder.start();
      video.play();

      const drawFrame = () => {
        if (video.ended || video.paused) { recorder.stop(); return; }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        requestAnimationFrame(drawFrame);
      };

      video.onplay = drawFrame;
      video.onended = () => recorder.stop();
    };
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = outputUrl;
    a.download = 'compressed_video.webm';
    a.click();
  };

  const S = styles;
  const saved = file && outputSize ? Math.max(0, file.size - outputSize) : 0;
  const pct = file && outputSize ? Math.round((saved / file.size) * 100) : 0;

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🎬 Compress <span style={{ color: '#f59e0b' }}>Video</span></h1>
        <p style={S.sub}>Re-encode video in your browser using MediaRecorder API</p>
        <div style={S.notice}>⚠️ Browser compression works best on small/short videos. Output format: WebM.</div>
      </div>

      <div style={S.container}>
        <div style={S.card}>
          <label style={S.dropzone}>
            <span style={{ fontSize: '2.5rem' }}>🎬</span>
            <strong style={{ marginTop: 8 }}>{file ? `✅ ${file.name}` : 'Click to select video'}</strong>
            <span style={S.subText}>{file ? fmtBytes(file.size) : 'MP4, WebM, MOV — best under 30 seconds'}</span>
            <input type="file" accept="video/*" onChange={handleFile} style={{ display: 'none' }} />
          </label>
        </div>

        {file && (
          <div style={S.card}>
            <p style={S.label}>Output Quality / Resolution Scale</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <span style={S.dimText}>Lower</span>
              <input type="range" min={0.3} max={1} step={0.1} value={quality}
                onChange={(e) => setQuality(+e.target.value)}
                style={{ flex: 1, accentColor: '#f59e0b' }} />
              <span style={S.dimText}>Higher</span>
              <span style={S.badge}>{Math.round(quality * 100)}%</span>
            </div>
            <button onClick={compress} disabled={loading} style={S.btn}>
              {loading ? '⏳ Compressing...' : '🎬 Start Compression'}
            </button>
            {status && <div style={S.statusBox}>{status}</div>}
          </div>
        )}

        {outputUrl && (
          <div style={S.card}>
            <div style={S.successBox}>
              ✅ Compressed! {fmtBytes(file.size)} → {fmtBytes(outputSize)} (saved {pct}%)
            </div>
            <video src={outputUrl} controls style={{ width: '100%', borderRadius: 10, marginBottom: 16, background: '#000' }} />
            <button onClick={download} style={{ ...S.btn, background: '#059669' }}>
              ⬇️ Download Compressed Video (.webm)
            </button>
          </div>
        )}
      </div>

      {/* Hidden elements */}
      <video ref={videoRef} style={{ display: 'none' }} />
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' },
  header: {
    background: '#0f172a', padding: '48px 24px 40px',
    textAlign: 'center', borderBottom: '1px solid #1e293b',
  },
  title: { fontFamily: 'Georgia, serif', fontSize: '2rem', color: '#f8fafc', margin: 0, marginBottom: 10 },
  sub: { color: '#94a3b8', fontSize: '0.9rem', margin: '0 0 14px' },
  notice: {
    display: 'inline-block', background: 'rgba(245,158,11,0.15)',
    color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)',
    borderRadius: 8, padding: '6px 16px', fontSize: '0.82rem', fontWeight: 600,
  },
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
  label: { fontWeight: 600, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 },
  dimText: { color: '#94a3b8', fontSize: '0.78rem' },
  badge: {
    background: '#f59e0b', color: '#fff', fontWeight: 700,
    borderRadius: 8, padding: '4px 12px', fontSize: '0.85rem', minWidth: 50, textAlign: 'center',
  },
  btn: {
    background: '#f59e0b', color: '#fff', border: 'none', borderRadius: 10,
    padding: '14px 24px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', width: '100%',
  },
  statusBox: {
    marginTop: 14, background: '#fffbeb', border: '1px solid #fde68a',
    borderRadius: 8, padding: '10px 14px', color: '#92400e', fontWeight: 600, fontSize: '0.88rem',
  },
  successBox: {
    background: '#f0fdf4', border: '1px solid #bbf7d0', borderLeft: '3px solid #059669',
    borderRadius: 8, padding: '12px 16px', color: '#15803d',
    fontWeight: 600, fontSize: '0.88rem', marginBottom: 16,
  },
};