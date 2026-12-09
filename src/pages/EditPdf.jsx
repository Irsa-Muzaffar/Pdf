import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function EditPDF() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("idle");
  const inputRef = useRef();

  const handleFile = (f) => { if (f && f.type === "application/pdf") { setFile(f); setStatus("ready"); } };
  const handleDrop = (e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); };
  const formatSize = (b) => b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";

  const handleProcess = async () => {
    if (!file) return;
    setStatus("processing");
    await new Promise((r) => setTimeout(r, 1800));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "edited_" + file.name;
    a.click();
    setStatus("done");
  };

  return (
    <div style={S.page}>
        
      <div style={S.hero}>
        <div style={S.iconBox}>✏️</div>
        <h1 style={S.title}>Edit a PDF</h1>
        <p style={S.desc}>PDF mein text aur annotations add karein — bilkul free</p>
      </div>

      <div style={S.container}>
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onClick={() => inputRef.current.click()}
          style={{ ...S.dropzone, borderColor: dragging ? "#3b82f6" : file ? "#3b82f660" : "#334155" }}
        >
          <input ref={inputRef} type="file" accept=".pdf" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />
          {file ? (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.2rem", marginBottom: 8 }}>📄</div>
              <p style={S.fileName}>{file.name}</p>
              <p style={S.fileSize}>{formatSize(file.size)}</p>
              <button onClick={(e) => { e.stopPropagation(); setFile(null); setStatus("idle"); }} style={S.removeBtn}>× Hatao</button>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 10, opacity: 0.4 }}>☁️</div>
              <p style={S.dropText}>PDF yahan drag karein ya click karein</p>
              <p style={S.dropSub}>Sirf .pdf files</p>
            </div>
          )}
        </div>

        <div style={S.optCard}>
          <p style={S.optLabel}>Annotation Tools</p>
          <div style={{ display: "flex", gap: 10 }}>
            {["📝 Text Add", "🖊 Highlight", "🟥 Rectangle", "🧹 Erase"].map((t) => (
              <button key={t} style={S.optBtn}>{t}</button>
            ))}
          </div>
        </div>

        {status === "done" && <p style={S.doneNote}>✅ File download ho rahi hai!</p>}

        <button onClick={handleProcess} disabled={!file || status === "processing"} style={{ ...S.actionBtn, opacity: !file ? 0.5 : 1, cursor: !file ? "not-allowed" : "pointer" }}>
          {status === "processing" ? "⏳ Processing..." : "✏️ Edit PDF Shuru Karein"}
        </button>

        <button onClick={() => navigate("/")} style={S.backBtn}>← Wapas Dashboard</button>
      </div>
    </div>
  );
}

const S = {
  page: { minHeight: "100vh", background: "#0f172a", fontFamily: "'Inter', sans-serif", color: "#f8fafc" },
//   nav: { background: "#1e293b", borderBottom: "1px solid #334155", padding: "0 32px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" },
//   navLeft: { display: "flex", alignItems: "center", gap: 10 },
//   navIcon: { width: 34, height: 34, background: "#3b82f6", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.9rem" },
//   navBrand: { fontWeight: 700, fontSize: "1rem" },
//   navLinks: { display: "flex", alignItems: "center", gap: 8 },
//   navLink: { background: "none", border: "none", color: "#94a3b8", fontSize: "0.9rem", cursor: "pointer", padding: "6px 12px" },
//   navLinkActive: { background: "#3b82f6", border: "none", color: "#fff", fontSize: "0.9rem", cursor: "pointer", padding: "6px 14px", borderRadius: 8, fontWeight: 600 },
//   tryBtn: { background: "#3b82f6", border: "none", color: "#fff", fontSize: "0.9rem", cursor: "pointer", padding: "8px 18px", borderRadius: 8, fontWeight: 600, marginLeft: 8 },
  hero: { textAlign: "center", padding: "52px 24px 32px" },
  iconBox: { fontSize: "2.5rem", marginBottom: 16 },
  title: { fontSize: "2rem", fontWeight: 800, margin: "0 0 10px", color: "#f1f5f9" },
  desc: { color: "#94a3b8", fontSize: "1rem", margin: 0 },
  container: { maxWidth: 560, margin: "0 auto", padding: "0 24px 80px" },
  dropzone: { border: "2px dashed", borderRadius: 16, padding: "48px 32px", cursor: "pointer", transition: "all 0.2s", marginBottom: 14, background: "#1e293b", textAlign: "center" },
  dropText: { color: "#e2e8f0", fontSize: "0.95rem", margin: "0 0 6px", fontWeight: 500 },
  dropSub: { color: "#475569", fontSize: "0.8rem", margin: 0 },
  fileName: { color: "#f1f5f9", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 4px", wordBreak: "break-all" },
  fileSize: { color: "#64748b", fontSize: "0.82rem", margin: "0 0 10px" },
  removeBtn: { background: "rgba(239,68,68,0.15)", border: "none", color: "#f87171", borderRadius: 6, padding: "5px 14px", fontSize: "0.8rem", cursor: "pointer" },
  optCard: { background: "#1e293b", border: "1px solid #334155", borderRadius: 12, padding: 18, marginBottom: 14 },
  optLabel: { color: "#64748b", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 12px" },
  optBtn: { background: "#0f172a", border: "1px solid #334155", color: "#cbd5e1", borderRadius: 8, padding: "8px 14px", fontSize: "0.82rem", cursor: "pointer", fontFamily: "inherit" },
  doneNote: { color: "#4ade80", fontSize: "0.88rem", textAlign: "center", margin: "0 0 12px" },
  actionBtn: { width: "100%", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 12, padding: "15px 24px", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", marginBottom: 12 },
  backBtn: { width: "100%", background: "none", border: "1px solid #334155", color: "#64748b", borderRadius: 12, padding: "12px 24px", fontSize: "0.88rem", cursor: "pointer" },
};