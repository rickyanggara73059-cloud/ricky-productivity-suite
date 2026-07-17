import React, { useState, useRef, useEffect } from "react";
import { QrCode, Download, Settings, RefreshCw, Palette, Type, ShieldCheck } from "lucide-react";

export default function QRGenerator() {
  const [text, setText] = useState("https://instagram.com/dimsum.ricky");
  const [fgColor, setFgColor] = useState("#4f46e5"); // Indigo 600
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState<number>(300);
  const [label, setLabel] = useState("Scan untuk Memesan");
  
  const [loading, setLoading] = useState(false);
  const [qrUrl, setQrUrl] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-generate QR URL when text or colors change
  useEffect(() => {
    // Strip '#' from hex colors for API
    const cleanFg = fgColor.replace("#", "");
    const cleanBg = bgColor.replace("#", "");
    
    // Using highly stable public qr server
    const apiUr = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&color=${cleanFg}&bgcolor=${cleanBg}&margin=10`;
    setQrUrl(apiUr);
  }, [text, fgColor, bgColor, size]);

  const handleDownload = () => {
    setLoading(true);
    
    // Draw on canvas to include the custom text label under the QR code!
    const canvas = canvasRef.current;
    if (!canvas) {
      setLoading(false);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setLoading(false);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous"; // Enable cross-origin download
    img.onload = () => {
      // Set canvas size (QR + Label padding at bottom)
      canvas.width = size;
      canvas.height = size + (label ? 50 : 0);

      // Fill background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw QR Code
      ctx.drawImage(img, 0, 0, size, size);

      // Draw Text Label if present
      if (label) {
        ctx.fillStyle = fgColor;
        ctx.font = "bold 14px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(label, size / 2, size + 25);
      }

      // Trigger download
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "ricky_tools_qr.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setLoading(false);
    };
    img.onerror = () => {
      alert("Gagal mengunduh gambar QR Code. Coba gunakan format standar.");
      setLoading(false);
    };
    img.src = qrUrl;
  };

  return (
    <div id="qr-generator" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <QrCode className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <QrCode className="w-3.5 h-3.5" /> High-Fidelity Custom QR
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">🔲 QR Generator</h2>
          <p className="text-slate-400 text-sm mt-1">
            Buat kode QR kustom beresolusi tinggi secara instan. Hubungkan ke tautan WhatsApp katering Anda, menu pesanan, profil Instagram, atau detail pembayaran warung fisik.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Configurator */}
        <div className="lg:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 space-y-4 shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-2 flex items-center gap-2">
            <Settings className="w-4.5 h-4.5 text-indigo-400" /> Atur Kode QR Anda
          </h3>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Teks / Tautan URL:</label>
            <input
              type="text"
              required
              placeholder="Masukkan url atau teks..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-indigo-400" /> Warna QR:
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-10 h-8 bg-transparent border-0 cursor-pointer"
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-2 py-1 text-[11px] text-slate-300 font-mono focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1.5 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-slate-500" /> Latar Belakang:
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-10 h-8 bg-transparent border-0 cursor-pointer"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-2 py-1 text-[11px] text-slate-300 font-mono focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5 flex items-center gap-1">
              <Type className="w-3.5 h-3.5 text-indigo-400" /> Label Teks Bawah (Opsional):
            </label>
            <input
              type="text"
              placeholder="Contoh: Hubungi Kami / Hubungi WhatsApp"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Ukuran Gambar (Resolusi):</label>
            <select
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
            >
              <option value="200">200 x 200 Pixel</option>
              <option value="300">300 x 300 Pixel (Sangat Jelas)</option>
              <option value="500">500 x 500 Pixel (Cetak Brosur)</option>
            </select>
          </div>
        </div>

        {/* Right Preview */}
        <div className="lg:col-span-7 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[480px] justify-between items-center shadow-lg">
          <h3 className="font-semibold text-white text-sm self-start mb-4">Pratinjau QR Code</h3>

          {/* Canvas hidden (used for compilation to support custom texts) */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Main Visual Frame */}
          <div className="bg-slate-950 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center shadow-inner min-h-[280px] max-w-[280px]">
            {qrUrl ? (
              <div className="space-y-4 flex flex-col items-center">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <img
                    src={qrUrl}
                    alt="Pratinjau QR Code"
                    className="w-44 h-44 object-contain"
                  />
                </div>
                {label && (
                  <span className="text-xs font-bold font-sans tracking-wide" style={{ color: fgColor }}>
                    {label}
                  </span>
                )}
              </div>
            ) : (
              <div className="h-44 w-44 flex flex-col items-center justify-center text-center">
                <RefreshCw className="w-8 h-8 text-slate-600 animate-spin" />
              </div>
            )}
          </div>

          {/* Action Download */}
          <div className="w-full pt-4 border-t border-white/5 mt-4">
            <button
              onClick={handleDownload}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Sedang Mengolah...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Unduh QR Code (PNG)
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
