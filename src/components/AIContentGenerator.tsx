import React, { useState } from "react";
import { Megaphone, Send, Copy, RefreshCw, FileText, Sparkles, Check, AlertCircle } from "lucide-react";

export default function AIContentGenerator() {
  const [contentType, setContentType] = useState("Media Sosial (Instagram/FB)");
  const [productName, setProductName] = useState("");
  const [tone, setTone] = useState("Persuasif & Menarik");
  const [description, setDescription] = useState("");
  const [promptExtra, setPromptExtra] = useState("");

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedText, setGeneratedText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setErrorMsg("");
    setGeneratedText("");

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contentType,
          productName,
          tone,
          description,
          promptExtra,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setGeneratedText(data.content || "Gagal menghasilkan konten.");
      } else {
        setErrorMsg(data.error || "Gagal menghubungi server kecerdasan buatan.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Koneksi gagal. Silakan periksa koneksi server Anda.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedText) return;
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="ai-generator" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Sparkles className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Ricky AI Content Generator
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">📢 AI Content Generator</h2>
          <p className="text-slate-400 text-sm mt-1">
            Buat konten pemasaran digital (caption Instagram, FB ads, artikel, atau brosur penawaran) secara instan. Ricky AI ditenagai oleh model Gemini untuk mendongkrak penjualan bisnis Anda.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form Column */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 space-y-4 shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-2 flex items-center gap-2">
            <Megaphone className="w-4.5 h-4.5 text-indigo-400" /> Konfigurasi Konten
          </h3>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Tipe Konten:</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="Media Sosial (Instagram/FB)">Media Sosial (Instagram/Facebook Caption)</option>
              <option value="Deskripsi Produk Toko Online">Deskripsi Produk (Tokopedia/Shopee)</option>
              <option value="Teks Iklan Promosi (Google/Meta Ads)">Teks Iklan Promosi (Short Copywriting)</option>
              <option value="Email Penawaran & Katering">Email Penawaran B2B (Katering/B2B)</option>
              <option value="Ide Konten & Artikel Blog">Kerangka Ide Konten & Artikel Blog</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Nama Produk / Jasa:</label>
            <input
              type="text"
              placeholder="Contoh: Dimsum Udang Premium Ricky"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Gaya Penulisan (Tone):</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="Persuasif & Menarik">Persuasif & Menarik (Hard Selling)</option>
              <option value="Profesional & Informatif">Profesional, Sopan & Informatif (Katering/Corporate)</option>
              <option value="Santai & Gaul (Anak Muda)">Santai, Gaul & Lucu (Soft Selling Medsos)</option>
              <option value="Estetik & Penuh Emosi">Estetik & Mengunggah Selera (Food Storytelling)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Deskripsi Produk & Keunggulan:</label>
            <textarea
              required
              rows={4}
              placeholder="Jelaskan produk Anda, misalnya: Bahan baku udang segar utuh, kulit tipis gurih, saus cabai pedas manis asam segar, free ongkir, dll..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Catatan/Instruksi Tambahan (Opsional):</label>
            <input
              type="text"
              placeholder="Contoh: Tambahkan info diskon 20%, batasi 150 kata"
              value={promptExtra}
              onChange={(e) => setPromptExtra(e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer text-white shadow-lg shadow-indigo-600/10"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Sedang Berpikir...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> Hasilkan Konten Kreatif
              </>
            )}
          </button>
        </form>

        {/* Right Output Column */}
        <div className="lg:col-span-7 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[525px] shadow-lg">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              <h3 className="font-semibold text-white text-sm">Hasil Salinan (Copywriting)</h3>
            </div>
            {generatedText && (
              <button
                onClick={handleCopy}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-1.5 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-indigo-400" /> Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Salin Teks
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-950 rounded-xl border border-white/5 p-5 font-sans text-slate-300 text-sm leading-relaxed custom-scrollbar selection:bg-indigo-500/20">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin mb-4" />
                <p className="text-slate-300 font-medium">Ricky AI sedang meramu kata-kata indah...</p>
                <p className="text-slate-500 text-xs mt-1.5 max-w-sm leading-normal">
                  Model AI sedang memformulasikan copywriting persuasif terbaik berdasarkan masukan deskripsi Anda. Harap tunggu sebentar.
                </p>
              </div>
            ) : errorMsg ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-rose-400">
                <AlertCircle className="w-10 h-10 mb-2 text-rose-500" />
                <p className="text-sm font-semibold">{errorMsg}</p>
                <p className="text-slate-500 text-xs mt-1 max-w-xs leading-normal">
                  Pastikan server Express berjalan lancar dan API Key sudah dikonfigurasi di secrets panel.
                </p>
              </div>
            ) : generatedText ? (
              <div className="whitespace-pre-wrap font-sans text-sm tracking-wide leading-relaxed text-slate-200">
                {generatedText}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <Sparkles className="w-12 h-12 text-slate-600 mb-2" />
                <p className="text-slate-400 text-sm font-medium">Konten Siap Dibuat</p>
                <p className="text-slate-500 text-xs mt-1 max-w-xs leading-normal">
                  Isi formulir parameter di kolom kiri, lalu klik tombol hasilkan untuk memicu kreativitas AI.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
