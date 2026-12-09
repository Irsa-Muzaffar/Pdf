import React, { useState } from 'react';

function analyze(text) {
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, '').length;
  const sentences = text.trim() === '' ? 0 : text.split(/[.!?]+/).filter((s) => s.trim()).length;
  const paragraphs = text.trim() === '' ? 0 : text.split(/\n+/).filter((p) => p.trim()).length;
  const readTime = Math.max(1, Math.ceil(words / 200));
  return { words, chars, charsNoSpace, sentences, paragraphs, readTime };
}

export default function WordCounter() {
  const [text, setText] = useState('');
  const stats = analyze(text);

  const statCards = [
    { label: 'Words', value: stats.words, color: '#2563eb' },
    { label: 'Characters', value: stats.chars, color: '#7c3aed' },
    { label: 'Chars (no spaces)', value: stats.charsNoSpace, color: '#0891b2' },
    { label: 'Sentences', value: stats.sentences, color: '#059669' },
    { label: 'Paragraphs', value: stats.paragraphs, color: '#d97706' },
    { label: 'Read Time (min)', value: stats.readTime, color: '#dc2626' },
  ];

  const S = styles;

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📝 Word <span style={{ color: '#059669' }}>Counter</span></h1>
        <p style={S.sub}>Count words, characters, sentences — instant & free</p>
      </div>

      <div style={S.container}>
        {/* Stats Grid */}
        <div style={S.statsGrid}>
          {statCards.map((s) => (
            <div key={s.label} style={{ ...S.statCard, borderTop: `3px solid ${s.color}` }}>
              <div style={{ ...S.statVal, color: s.color }}>{s.value}</div>
              <div style={S.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Textarea */}
        <div style={S.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={S.label}>Your Text</p>
            {text && (
              <button onClick={() => setText('')} style={S.clearBtn}>✕ Clear</button>
            )}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Start typing or paste your text here..."
            style={S.textarea}
            rows={12}
          />
        </div>

        {/* Text Tools */}
        <div style={S.card}>
          <p style={S.label}>Quick Text Tools</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {[
              { label: 'UPPERCASE', fn: () => setText(text.toUpperCase()) },
              { label: 'lowercase', fn: () => setText(text.toLowerCase()) },
              { label: 'Title Case', fn: () => setText(text.replace(/\b\w/g, (c) => c.toUpperCase())) },
              { label: 'Remove Extra Spaces', fn: () => setText(text.replace(/\s+/g, ' ').trim()) },
              { label: 'Remove Line Breaks', fn: () => setText(text.replace(/\n/g, ' ')) },
              { label: 'Reverse Text', fn: () => setText(text.split('').reverse().join('')) },
            ].map((tool) => (
              <button key={tool.label} onClick={tool.fn} disabled={!text} style={S.toolBtn}>
                {tool.label}
              </button>
            ))}
          </div>
        </div>

        {/* Copy */}
        {text && (
          <button
            onClick={() => navigator.clipboard.writeText(text)}
            style={{ ...S.btn, background: '#059669' }}
          >
            📋 Copy Text to Clipboard
          </button>
        )}
      </div>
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
  sub: { color: '#94a3b8', fontSize: '0.9rem', margin: 0 },
  container: { maxWidth: 760, margin: '36px auto', padding: '0 20px 60px' },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
    gap: 14, marginBottom: 18,
  },
  statCard: {
    background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12,
    padding: '18px 16px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  statVal: { fontFamily: 'Georgia, serif', fontSize: '2rem', fontWeight: 700, marginBottom: 4 },
  statLabel: { fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: {
    background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14,
    padding: 26, marginBottom: 18, boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
  },
  label: { fontWeight: 600, fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, margin: 0 },
  textarea: {
    width: '100%', background: '#f8fafc', border: '1.5px solid #e2e8f0',
    borderRadius: 10, padding: '14px', fontSize: '0.95rem', color: '#0f172a',
    resize: 'vertical', fontFamily: 'inherit', outline: 'none', lineHeight: 1.6,
  },
  clearBtn: {
    background: '#fee2e2', color: '#dc2626', border: 'none',
    borderRadius: 6, padding: '4px 12px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
  },
  toolBtn: {
    background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0',
    borderRadius: 8, padding: '8px 14px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
  },
  btn: {
    background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10,
    padding: '14px 24px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', width: '100%',
  },
};