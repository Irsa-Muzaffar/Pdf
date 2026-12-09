import { useState, useEffect, useRef } from "react";

const TABS = [
  { id: "url", label: "URL / Link" },
  { id: "text", label: "Text" },
  { id: "wifi", label: "WiFi" },
  { id: "contact", label: "Contact" },
];

const SIZES = [128, 192, 256, 320, 512];

export default function QrGenerator() {
  const [activeTab, setActiveTab] = useState("url");
  const [urlVal, setUrlVal] = useState("");
  const [textVal, setTextVal] = useState("");
  const [wifi, setWifi] = useState({ ssid: "", pass: "", sec: "WPA" });
  const [contact, setContact] = useState({ name: "", phone: "", email: "", org: "" });
  const [size, setSize] = useState(256);
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");
  const qrBoxRef = useRef(null);
  const qrOutputRef = useRef(null);

  useEffect(() => {
    if (!window.QRCode) {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
      document.head.appendChild(script);
    }
  }, []);

  const getContent = () => {
    if (activeTab === "url") return urlVal.trim();
    if (activeTab === "text") return textVal.trim();
    if (activeTab === "wifi") {
      if (!wifi.ssid.trim()) return "";
      return `WIFI:T:${wifi.sec};S:${wifi.ssid};P:${wifi.pass};;`;
    }
    if (activeTab === "contact") {
      if (!contact.name.trim() && !contact.phone.trim()) return "";
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${contact.name}\nTEL:${contact.phone}\nEMAIL:${contact.email}\nORG:${contact.org}\nEND:VCARD`;
    }
    return "";
  };

  const generate = () => {
    const content = getContent();
    if (!content) {
      setError("Pehle content fill karein.");
      return;
    }
    setError("");

    const waitForQR = (tries = 0) => {
      if (window.QRCode) {
        const box = qrBoxRef.current;
        box.style.background = bg;
        box.innerHTML = "";
        new window.QRCode(box, {
          text: content,
          width: size,
          height: size,
          colorDark: fg,
          colorLight: bg,
          correctLevel: window.QRCode.CorrectLevel.H,
        });
        setGenerated(true);
        setTimeout(() => {
          qrOutputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);
      } else if (tries < 20) {
        setTimeout(() => waitForQR(tries + 1), 200);
      }
    };
    waitForQR();
  };

  const download = () => {
    const canvas = qrBoxRef.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    a.click();
  };

  return (
    <div style={S.page}>
      {/* Header */}
      <div style={S.header}>
        <h1 style={S.title}>
          QR Code <span style={{ color: "#a78bfa" }}>Generator</span>
        </h1>
        <p style={S.sub}>URL, Text, WiFi, Contact — sab kuch ek jagah</p>
      </div>

      <div style={S.container}>
        {/* Tab + Input Card */}
        <div style={S.card}>
          {/* Tabs */}
          <div style={S.tabs}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setGenerated(false); setError(""); }}
                style={{ ...S.tab, ...(activeTab === tab.id ? S.tabActive : {}) }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          {activeTab === "url" && (
            <div>
              <p style={S.label}>URL ya Link</p>
              <textarea
                value={urlVal}
                onChange={(e) => { setUrlVal(e.target.value); setGenerated(false); }}
                placeholder="https://example.com"
                style={S.textarea}
                rows={3}
              />
            </div>
          )}

          {activeTab === "text" && (
            <div>
              <p style={S.label}>Koi bhi Text</p>
              <textarea
                value={textVal}
                onChange={(e) => { setTextVal(e.target.value); setGenerated(false); }}
                placeholder="Apna message yahan likhein..."
                style={S.textarea}
                rows={3}
              />
            </div>
          )}

          {activeTab === "wifi" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <p style={S.label}>Network Name (SSID)</p>
                  <input
                    type="text"
                    value={wifi.ssid}
                    onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })}
                    placeholder="MyWiFi"
                    style={S.input}
                  />
                </div>
                <div>
                  <p style={S.label}>Password</p>
                  <input
                    type="password"
                    value={wifi.pass}
                    onChange={(e) => setWifi({ ...wifi, pass: e.target.value })}
                    placeholder="password123"
                    style={S.input}
                  />
                </div>
              </div>
              <div>
                <p style={S.label}>Security Type</p>
                <select
                  value={wifi.sec}
                  onChange={(e) => setWifi({ ...wifi, sec: e.target.value })}
                  style={S.select}
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None (Open)</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Naam", key: "name", placeholder: "Ali Ahmed" },
                { label: "Phone", key: "phone", placeholder: "+92 300 1234567" },
                { label: "Email", key: "email", placeholder: "ali@gmail.com" },
                { label: "Company", key: "org", placeholder: "ABC Pvt Ltd" },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <p style={S.label}>{label}</p>
                  <input
                    type="text"
                    value={contact[key]}
                    onChange={(e) => setContact({ ...contact, [key]: e.target.value })}
                    placeholder={placeholder}
                    style={S.input}
                  />
                </div>
              ))}
            </div>
          )}

          {error && <p style={S.error}>{error}</p>}
        </div>

        {/* Options Card */}
        <div style={S.card}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
            <div>
              <p style={S.label}>Size (px)</p>
              <select value={size} onChange={(e) => setSize(+e.target.value)} style={S.select}>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s} × {s}</option>
                ))}
              </select>
            </div>
            <div>
              <p style={S.label}>Foreground</p>
              <div style={S.colorRow}>
                <input
                  type="color"
                  value={fg}
                  onChange={(e) => setFg(e.target.value)}
                  style={S.colorPicker}
                />
                <span style={S.hexLabel}>{fg}</span>
              </div>
            </div>
            <div>
              <p style={S.label}>Background</p>
              <div style={S.colorRow}>
                <input
                  type="color"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  style={S.colorPicker}
                />
                <span style={S.hexLabel}>{bg}</span>
              </div>
            </div>
          </div>

          <button onClick={generate} style={S.genBtn}>
            QR Code Banao
          </button>
        </div>

        {/* Output Card */}
        {generated && (
          <div style={{ ...S.card, textAlign: "center" }} ref={qrOutputRef}>
            <p style={{ ...S.label, marginBottom: 20 }}>Aapka QR Code</p>
            <div
              ref={qrBoxRef}
              style={{
                display: "inline-block",
                padding: 16,
                background: bg,
                borderRadius: 12,
                border: "1px solid #e2e8f0",
              }}
            />
            <br />
            <button onClick={download} style={S.dlBtn}>
              PNG Download Karen
            </button>
          </div>
        )}

        {/* Hidden QR box — always in DOM for ref stability */}
        {!generated && (
          <div ref={qrBoxRef} style={{ display: "none" }} />
        )}
      </div>
    </div>
  );
}

const S = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  header: {
    background: "#0f172a",
    padding: "48px 24px 40px",
    textAlign: "center",
    borderBottom: "1px solid #1e293b",
  },
  title: {
    fontFamily: "Georgia, serif",
    fontSize: "2rem",
    color: "#f8fafc",
    margin: 0,
    marginBottom: 10,
  },
  sub: { color: "#94a3b8", fontSize: "0.9rem", margin: 0 },
  container: { maxWidth: 640, margin: "36px auto", padding: "0 20px 60px" },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 14,
    padding: 24,
    marginBottom: 16,
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  tabs: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 },
  tab: {
    padding: "7px 16px",
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    fontSize: "0.85rem",
    cursor: "pointer",
    background: "#f8fafc",
    color: "#64748b",
    fontWeight: 500,
  },
  tabActive: {
    background: "#0f172a",
    color: "#fff",
    border: "1px solid #0f172a",
  },
  label: {
    fontWeight: 600,
    fontSize: "0.78rem",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 0,
  },
  textarea: {
    width: "100%",
    background: "#f8fafc",
    border: "1.5px solid #e2e8f0",
    borderRadius: 10,
    padding: "12px 14px",
    fontSize: "0.95rem",
    color: "#0f172a",
    resize: "vertical",
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
  },
  input: {
    width: "100%",
    background: "#f8fafc",
    border: "1.5px solid #e2e8f0",
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: "0.9rem",
    color: "#0f172a",
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    background: "#f8fafc",
    border: "1.5px solid #e2e8f0",
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: "0.9rem",
    color: "#0f172a",
    outline: "none",
  },
  colorRow: { display: "flex", alignItems: "center", gap: 10 },
  colorPicker: {
    width: 40,
    height: 40,
    border: "1.5px solid #e2e8f0",
    borderRadius: 8,
    cursor: "pointer",
    padding: 2,
    background: "none",
  },
  hexLabel: { fontSize: "0.85rem", color: "#475569", fontFamily: "monospace" },
  genBtn: {
    background: "#7c3aed",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "13px 24px",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    width: "100%",
    letterSpacing: 0.3,
  },
  dlBtn: {
    marginTop: 18,
    background: "#059669",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "12px 28px",
    fontWeight: 700,
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  error: {
    color: "#dc2626",
    fontSize: "0.85rem",
    marginTop: 10,
    marginBottom: 0,
  },
};