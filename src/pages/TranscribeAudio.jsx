import React, { useState, useRef } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #09090f;
    --surface: #0f0f1a;
    --card: #13131f;
    --border: #1e1e30;
    --accent: #00e5ff;
    --accent2: #7c3aed;
    --danger: #ff3b5c;
    --text: #e8e8f0;
    --muted: #5a5a7a;
    --success: #00e5a0;
  }

  body {
    font-family: 'Syne', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
  }

  .ta-page {
    position: relative;
    z-index: 1;
    max-width: 780px;
    margin: 0 auto;
    padding: 20px 16px 60px;
    font-family: 'Syne', sans-serif;
  }

  .ta-page::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: -1;
  }

  .ta-header { padding: 48px 0 40px; text-align: center; }

  .ta-logo-row {
    display: flex; align-items: center; justify-content: center;
    gap: 14px; margin-bottom: 12px;
  }

  .ta-mic-icon {
    width: 52px; height: 52px;
    background: linear-gradient(135deg, #00e5ff, #7c3aed);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 24px rgba(0,229,255,0.3);
    flex-shrink: 0;
  }

  .ta-h1 {
    font-size: clamp(1.8rem, 5vw, 2.6rem);
    font-weight: 800;
    letter-spacing: -1px;
    color: var(--text);
  }

  .ta-h1 span { color: var(--accent); }

  .ta-tagline {
    color: var(--muted);
    font-size: 0.85rem;
    font-family: 'DM Mono', monospace;
    letter-spacing: 1px;
    margin-top: 6px;
  }

  .ta-badges {
    display: flex; gap: 8px; justify-content: center;
    flex-wrap: wrap; margin-top: 16px;
  }

  .ta-badge {
    background: rgba(0,229,255,0.07);
    border: 1px solid rgba(0,229,255,0.2);
    color: var(--accent);
    font-size: 0.72rem;
    font-family: 'DM Mono', monospace;
    padding: 4px 12px; border-radius: 999px; letter-spacing: 0.5px;
  }

  .ta-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px; margin-bottom: 16px;
    position: relative; overflow: hidden;
  }

  .ta-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,229,255,0.3), transparent);
  }

  .ta-controls-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px; margin-bottom: 24px;
  }

  @media (max-width: 480px) { .ta-controls-row { grid-template-columns: 1fr; } }

  .ta-label {
    font-size: 0.7rem;
    font-family: 'DM Mono', monospace;
    letter-spacing: 1.5px; color: var(--muted);
    text-transform: uppercase; margin-bottom: 8px;
  }

  .ta-select {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    font-family: 'Syne', sans-serif;
    font-size: 0.88rem; color: var(--text);
    cursor: pointer; appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%235a5a7a' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    transition: border-color 0.2s;
  }

  .ta-select:focus { outline: none; border-color: var(--accent); }

  .ta-mode-btns { display: flex; gap: 8px; }

  .ta-mode-btn {
    flex: 1; padding: 11px 8px; border-radius: 10px;
    border: 1px solid var(--border);
    background: transparent; color: var(--muted);
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
  }

  .ta-mode-btn.active {
    background: rgba(0,229,255,0.1);
    border-color: var(--accent); color: var(--accent);
  }

  .ta-mic-area {
    display: flex; flex-direction: column;
    align-items: center; gap: 16px; padding: 8px 0;
  }

  .ta-waveform {
    display: flex; align-items: center;
    gap: 3px; height: 40px;
  }

  .ta-wave-bar {
    width: 4px; background: var(--border);
    border-radius: 2px; height: 8px;
    transition: height 0.1s;
  }

  .ta-waveform.active .ta-wave-bar {
    background: var(--accent);
    animation: taWave 0.8s ease-in-out infinite;
  }

  .ta-wave-bar:nth-child(1)  { animation-delay: 0s; }
  .ta-wave-bar:nth-child(2)  { animation-delay: 0.1s; }
  .ta-wave-bar:nth-child(3)  { animation-delay: 0.2s; }
  .ta-wave-bar:nth-child(4)  { animation-delay: 0.3s; }
  .ta-wave-bar:nth-child(5)  { animation-delay: 0.4s; }
  .ta-wave-bar:nth-child(6)  { animation-delay: 0.3s; }
  .ta-wave-bar:nth-child(7)  { animation-delay: 0.2s; }
  .ta-wave-bar:nth-child(8)  { animation-delay: 0.1s; }
  .ta-wave-bar:nth-child(9)  { animation-delay: 0s; }
  .ta-wave-bar:nth-child(10) { animation-delay: 0.15s; }
  .ta-wave-bar:nth-child(11) { animation-delay: 0.25s; }
  .ta-wave-bar:nth-child(12) { animation-delay: 0.35s; }

  @keyframes taWave {
    0%, 100% { height: 6px; }
    50% { height: 32px; }
  }

  .ta-mic-btn {
    width: 90px; height: 90px; border-radius: 50%;
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    background: linear-gradient(135deg, #00e5ff, #0099bb);
    box-shadow: 0 0 0 8px rgba(0,229,255,0.1);
  }

  .ta-mic-btn.recording {
    background: linear-gradient(135deg, #ff3b5c, #cc0033);
    animation: taPulse 1.5s ease-out infinite;
  }

  .ta-mic-btn:hover { transform: scale(1.06); }
  .ta-mic-btn:active { transform: scale(0.96); }

  @keyframes taPulse {
    0%   { box-shadow: 0 0 0 0 rgba(255,59,92,0.5); }
    70%  { box-shadow: 0 0 0 20px rgba(255,59,92,0); }
    100% { box-shadow: 0 0 0 0 rgba(255,59,92,0); }
  }

  .ta-status {
    font-size: 0.8rem;
    font-family: 'DM Mono', monospace;
    color: var(--muted); letter-spacing: 1px;
  }

  .ta-status.recording { color: #ff3b5c; }

  .ta-error {
    background: rgba(255,59,92,0.08);
    border: 1px solid rgba(255,59,92,0.25);
    border-left: 3px solid #ff3b5c;
    border-radius: 10px; padding: 12px 16px;
    color: #ff7090; font-size: 0.83rem;
    font-family: 'DM Mono', monospace; margin-top: 8px;
  }

  .ta-transcript-header {
    display: flex; justify-content: space-between;
    align-items: center; margin-bottom: 12px;
  }

  .ta-word-badge {
    background: rgba(124,58,237,0.15);
    border: 1px solid rgba(124,58,237,0.3);
    color: #a78bfa; font-size: 0.72rem;
    font-family: 'DM Mono', monospace;
    padding: 4px 10px; border-radius: 6px;
  }

  .ta-textarea {
    width: 100%; background: var(--surface);
    border: 1px solid var(--border); border-radius: 12px;
    padding: 16px; font-family: 'DM Mono', monospace;
    font-size: 0.88rem; color: var(--text);
    resize: vertical; outline: none; line-height: 1.8;
    min-height: 180px; transition: border-color 0.2s;
  }

  .ta-textarea:focus { border-color: rgba(0,229,255,0.3); }
  .ta-textarea::placeholder { color: var(--muted); }

  .ta-actions { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }

  .ta-action-btn {
    display: flex; align-items: center; gap: 7px;
    padding: 10px 18px; border-radius: 10px;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--muted); font-family: 'Syne', sans-serif;
    font-size: 0.82rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
  }

  .ta-action-btn:disabled { opacity: 0.35; cursor: not-allowed; }
  .ta-action-btn.copy:hover:not(:disabled)     { border-color: #7c3aed; color: #a78bfa; }
  .ta-action-btn.download:hover:not(:disabled) { border-color: #00e5a0; color: #00e5a0; }
  .ta-action-btn.clear:hover:not(:disabled)    { border-color: #ff3b5c; color: #ff3b5c; }

  .ta-footer {
    text-align: center; margin-top: 32px;
    color: var(--muted); font-size: 0.72rem;
    font-family: 'DM Mono', monospace;
    letter-spacing: 0.5px; line-height: 1.7;
  }
`;

const MicIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <rect x="8" y="1" width="8" height="14" rx="4" fill="white" />
    <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <line x1="12" y1="17" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <line x1="8" y1="22" x2="16" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const StopIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
    <rect x="4" y="4" width="16" height="16" rx="2" />
  </svg>
);

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);

const LANGS = [
  { code: 'en-US', label: '🇺🇸 English (US)' },
  { code: 'en-GB', label: '🇬🇧 English (UK)' },
  { code: 'ur-PK', label: '🇵🇰 Urdu' },
  { code: 'hi-IN', label: '🇮🇳 Hindi' },
  { code: 'ar-SA', label: '🇸🇦 Arabic' },
  { code: 'fr-FR', label: '🇫🇷 French' },
  { code: 'de-DE', label: '🇩🇪 German' },
  { code: 'es-ES', label: '🇪🇸 Spanish' },
  { code: 'zh-CN', label: '🇨🇳 Chinese' },
];

export default function TranscribeAudio() {
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const [lang, setLang] = useState('en-US');
  const [continuous, setContinuous] = useState(true);
  const [copyFlash, setCopyFlash] = useState(false);
  const recogRef = useRef(null);
  const finalTextRef = useRef('');

  const supported =
    typeof window !== 'undefined' &&
    ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);

  const words = transcript.trim() === '' ? 0 : transcript.trim().split(/\s+/).length;

  const start = () => {
    if (!supported) {
      setError('⚠ Web Speech API not supported. Please use Google Chrome.');
      return;
    }
    setError('');
    finalTextRef.current = transcript;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = lang;
    rec.continuous = continuous;
    rec.interimResults = true;

    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTextRef.current += t + ' ';
        else interim = t;
      }
      setTranscript(finalTextRef.current + interim);
    };

    rec.onerror = (e) => {
      if (e.error !== 'no-speech') setError('Error: ' + e.error);
      setListening(false);
    };

    rec.onend = () => setListening(false);

    recogRef.current = rec;
    rec.start();
    setListening(true);
  };

  const stop = () => {
    if (recogRef.current) recogRef.current.stop();
    setListening(false);
  };

  const copy = () => {
    if (transcript) {
      navigator.clipboard.writeText(transcript);
      setCopyFlash(true);
      setTimeout(() => setCopyFlash(false), 1200);
    }
  };

  const download = () => {
    if (!transcript) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([transcript], { type: 'text/plain' }));
    a.download = 'transcript.txt';
    a.click();
  };

  const clear = () => {
    setTranscript('');
    finalTextRef.current = '';
  };

  return (
    <>
      <style>{styles}</style>
      <div className="ta-page">

        {/* Header */}
        <div className="ta-header">
          <div className="ta-logo-row">
            <div className="ta-mic-icon"><MicIcon /></div>
            <h1 className="ta-h1">Transcribe <span>Audio</span></h1>
          </div>
          <p className="ta-tagline">// SPEECH → TEXT · WEB SPEECH API · OFFLINE</p>
          <div className="ta-badges">
            <span className="ta-badge">NO SERVER</span>
            <span className="ta-badge">OFFLINE READY</span>
            <span className="ta-badge">9 LANGUAGES</span>
            <span className="ta-badge">FREE</span>
          </div>
        </div>

        {/* Controls Card */}
        <div className="ta-card">
          <div className="ta-controls-row">
            <div>
              <p className="ta-label">Language</p>
              <select
                className="ta-select"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                {LANGS.map((l) => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>
            <div>
              <p className="ta-label">Mode</p>
              <div className="ta-mode-btns">
                <button
                  className={`ta-mode-btn ${continuous ? 'active' : ''}`}
                  onClick={() => setContinuous(true)}
                >
                  🔁 Continuous
                </button>
                <button
                  className={`ta-mode-btn ${!continuous ? 'active' : ''}`}
                  onClick={() => setContinuous(false)}
                >
                  1️⃣ Single
                </button>
              </div>
            </div>
          </div>

          {/* Mic */}
          <div className="ta-mic-area">
            <div className={`ta-waveform ${listening ? 'active' : ''}`}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="ta-wave-bar" />
              ))}
            </div>
            <button
              className={`ta-mic-btn ${listening ? 'recording' : ''}`}
              onClick={listening ? stop : start}
            >
              {listening ? <StopIcon /> : <MicIcon />}
            </button>
            <span className={`ta-status ${listening ? 'recording' : ''}`}>
              {listening ? '● RECORDING...' : 'CLICK TO START'}
            </span>
          </div>

          {error && <div className="ta-error">{error}</div>}
        </div>

        {/* Transcript Card */}
        <div className="ta-card">
          <div className="ta-transcript-header">
            <p className="ta-label">Transcript</p>
            <span className="ta-word-badge">{words} WORDS</span>
          </div>
          <textarea
            className="ta-textarea"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Your spoken words will appear here..."
            rows={10}
          />
          <div className="ta-actions">
            <button
              className={`ta-action-btn copy`}
              onClick={copy}
              disabled={!transcript}
              style={copyFlash ? { borderColor: '#00e5a0', color: '#00e5a0' } : {}}
            >
              <CopyIcon /> {copyFlash ? 'Copied!' : 'Copy'}
            </button>
            <button className="ta-action-btn download" onClick={download} disabled={!transcript}>
              <DownloadIcon /> Download .txt
            </button>
            <button className="ta-action-btn clear" onClick={clear} disabled={!transcript}>
              <TrashIcon /> Clear
            </button>
          </div>
        </div>

        <p className="ta-footer">
          Uses browser's built-in Web Speech API · No audio sent to servers<br />
          Best results in Google Chrome · Microphone permission required
        </p>
      </div>
    </>
  );
}