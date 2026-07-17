import React, { useState, useEffect } from "react";
import { Film, Search, Copy, Check, Plus, Trash2, Tag, Info, BookOpen } from "lucide-react";
import { SavedPrompt } from "../types";

const PRESET_PROMPTS: SavedPrompt[] = [
  {
    id: "p1",
    category: "Marketing",
    title: "Formula Copywriting AIDA untuk Produk Makanan",
    content: "Tulis copywriting promosi untuk produk makanan [Nama Produk] dengan formula AIDA (Attention, Interest, Desire, Action). Target audiensnya adalah [Audiens, misal: ibu rumah tangga sibuk/anak kost]. Tekankan keunggulan produk seperti [Keunggulan, misal: praktis, sehat, gurih, pedas nikmat]. Buat nadanya bersemangat, menggugah selera, dan persuasif.",
  },
  {
    id: "p2",
    category: "Business",
    title: "Analisis SWOT Sederhana Bisnis UMKM",
    content: "Buatkan analisis SWOT mendalam (Strengths, Weaknesses, Opportunities, Threats) untuk usaha UMKM [Jenis Usaha, misal: warung dimsum rumahan/kopi kekinian]. Berikan saran strategis konkret untuk meminimalkan kelemahan dan memanfaatkan peluang pasar saat ini di Indonesia.",
  },
  {
    id: "p3",
    category: "Writing",
    title: "Penyusun Naskah Video Instagram Reels / TikTok",
    content: "Buatkan naskah video TikTok berdurasi 30 detik untuk mempromosikan [Nama Produk/Jasa]. Sertakan petunjuk visual (on-screen action), teks yang muncul di layar, dan naskah pengisi suara (voiceover) yang catchy. Mulai dengan kail (hook) yang menarik perhatian dalam 3 detik pertama.",
  },
  {
    id: "p4",
    category: "Coding",
    title: "Generator Skrip Bash / PowerShell Otomatis",
    content: "Buatkan skrip [Pilih: Windows Batch .bat atau PowerShell .ps1] yang melakukan otomatisasi tugas berikut secara aman: [Tulis Tugas, misal: memindahkan seluruh berkas berukuran besar di atas 50MB ke folder eksternal/melakukan sinkronisasi folder harian]. Sertakan komentar penjelasan yang komprehensif.",
  },
  {
    id: "p5",
    category: "Business",
    title: "Rancangan Strategi Harga Promo Grand Opening",
    content: "Bantu saya menyusun skema penawaran harga menarik untuk pembukaan perdana (grand opening) bisnis [Nama Usaha] saya. Saya ingin skema bundel produk dengan taktik psikologi harga (seperti charm pricing atau buy 1 get 1) yang bisa meningkatkan antusiasme warga lokal.",
  }
];

export default function PromptManager() {
  const [prompts, setPrompts] = useState<SavedPrompt[]>(() => {
    const local = localStorage.getItem("ricky_prompt_manager");
    return local ? JSON.parse(local) : PRESET_PROMPTS;
  });

  // Search/Filter state
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<SavedPrompt["category"]>("Marketing");

  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("ricky_prompt_manager", JSON.stringify(prompts));
  }, [prompts]);

  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPrompt: SavedPrompt = {
      id: Math.random().toString(),
      category,
      title,
      content,
      isCustom: true,
    };

    setPrompts((prev) => [newPrompt, ...prev]);
    setTitle("");
    setContent("");
  };

  const handleDelete = (id: string) => {
    setPrompts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtering
  const filteredPrompts = prompts.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                          p.content.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div id="prompt-manager" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Film className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Film className="w-3.5 h-3.5" /> Koleksi Prompt Terbaik
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">🎬 Prompt Manager</h2>
          <p className="text-slate-400 text-sm mt-1">
            Simpan, kelola, dan salin berkas cetak biru perintah (prompt) kecerdasan buatan Anda. Gunakan template siap pakai yang disukai pebisnis digital, atau tambahkan formula rahasia Anda sendiri.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Add Prompt */}
        <div className="lg:col-span-4 bg-[#1e2128] border border-white/10 rounded-2xl p-6 h-fit shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
            <Plus className="w-4.5 h-4.5 text-indigo-400" /> Formula Prompt Baru
          </h3>

          <form onSubmit={handleAddPrompt} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Judul Template:</label>
              <input
                type="text"
                required
                placeholder="Contoh: Deskripsi Toko Cabang Baru"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Kategori:</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="Marketing">Marketing (Promosi)</option>
                <option value="Business">Business (Manajemen)</option>
                <option value="Writing">Writing (Kepenulisan)</option>
                <option value="Coding">Coding (Skrip/Otomatisasi)</option>
                <option value="Umum">Umum</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1.5 flex justify-between">
                <span>Isi Perintah (Prompt Template):</span>
                <span className="text-[10px] text-slate-500 font-normal">Gunakan [Variabel] untuk parameter</span>
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tulis instruksi lengkap Anda di sini..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-indigo-600/10"
            >
              <Plus className="w-4 h-4" /> Tambah Template
            </button>
          </form>
        </div>

        {/* Right Search and Prompts List */}
        <div className="lg:col-span-8 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[560px] shadow-lg">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-4 pb-4 border-b border-white/5">
            <div className="relative w-full sm:w-64">
              <span className="absolute left-3 top-2.5 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Cari prompt..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="flex w-full sm:w-auto items-center gap-2">
              <span className="text-slate-500 text-xs">
                Filter:
              </span>
              <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {["all", "Marketing", "Business", "Writing", "Coding", "Umum"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold transition border cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                        : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                    }`}
                  >
                    {cat === "all" ? "Semua" : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {filteredPrompts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/5 rounded-xl">
                <BookOpen className="w-12 h-12 text-slate-600 mb-2" />
                <p className="text-slate-400 text-sm font-medium">Tidak ada prompt yang cocok</p>
                <p className="text-slate-500 text-xs mt-1">Coba sesuaikan kata kunci pencarian atau bersihkan filter.</p>
              </div>
            ) : (
              filteredPrompts.map((p) => (
                <div
                  key={p.id}
                  className="bg-slate-950 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/30 transition flex flex-col justify-between group relative"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-[#16181d] border border-white/5 text-slate-300 px-2 py-0.5 rounded text-[10px] font-mono font-medium flex items-center gap-1">
                          <Tag className="w-2.5 h-2.5 text-indigo-400" />
                          {p.category}
                        </span>
                        <h4 className="text-slate-200 text-sm font-semibold group-hover:text-indigo-400 transition">
                          {p.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopy(p.content, p.id)}
                          className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-lg border border-white/5 flex items-center gap-1 transition cursor-pointer"
                        >
                          {copiedId === p.id ? (
                            <>
                              <Check className="w-3 h-3 text-indigo-400" /> Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Salin
                            </>
                          )}
                        </button>
                        {p.isCustom && (
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-1 text-slate-500 hover:text-rose-455 transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-slate-400 text-xs font-mono leading-relaxed bg-[#16181d]/40 p-3.5 border border-white/5 rounded-xl whitespace-pre-wrap select-all">
                      {p.content}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-500">
                    <Info className="w-3 h-3 text-indigo-400" />
                    <span>Klik 'Salin' lalu ganti teks di dalam tanda kurung siku <code className="text-slate-400">[seperti ini]</code> sesuai kebutuhan Anda.</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
