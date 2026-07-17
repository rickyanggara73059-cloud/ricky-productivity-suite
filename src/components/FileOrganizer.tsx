import React, { useState } from "react";
import { FolderOpen, File, Download, FileText, Image, Video, FilePlus, RefreshCw, Terminal } from "lucide-react";
import { MockFile } from "../types";

export default function FileOrganizer() {
  const [files, setFiles] = useState<MockFile[]>([
    { id: "1", name: "laporan_keuangan_mei.xlsx", size: 1250000, type: "xlsx", category: "Documents" },
    { id: "2", name: "foto_produk_siomay_hd.png", size: 2400000, type: "png", category: "Images" },
    { id: "3", name: "resep_rahasia_dimsum.docx", size: 45000, type: "docx", category: "Documents" },
    { id: "4", name: "brosur_penawaran_katering.pdf", size: 3400000, type: "pdf", category: "PDFs" },
    { id: "5", name: "video_tutorial_bikin_kulit.mp4", size: 45000000, type: "mp4", category: "Audio/Video" },
    { id: "6", name: "catatan_revisi.txt", size: 1200, type: "txt", category: "Documents" },
  ]);

  const [inputFolderName, setInputFolderName] = useState("C:\\RickyProject\\Downloads");
  const [organizeMethod, setOrganizeMethod] = useState<"ext" | "date">("ext");

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getIcon = (category: string) => {
    switch (category) {
      case "Images":
        return <Image className="w-5 h-5 text-sky-400" />;
      case "Documents":
        return <FileText className="w-5 h-5 text-amber-400" />;
      case "PDFs":
        return <File className="w-5 h-5 text-rose-500" />;
      case "Audio/Video":
        return <Video className="w-5 h-5 text-indigo-400" />;
      default:
        return <File className="w-5 h-5 text-gray-400" />;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const uploadedFiles: MockFile[] = [];
    for (let i = 0; i < e.target.files.length; i++) {
      const f = e.target.files[i];
      const ext = f.name.split(".").pop()?.toLowerCase() || "";
      let cat: MockFile["category"] = "Others";
      if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)) cat = "Images";
      else if (["doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt"].includes(ext)) cat = "Documents";
      else if (ext === "pdf") cat = "PDFs";
      else if (["mp4", "mkv", "avi", "mp3", "wav"].includes(ext)) cat = "Audio/Video";

      uploadedFiles.push({
        id: Math.random().toString(),
        name: f.name,
        size: f.size,
        type: ext,
        category: cat,
      });
    }
    setFiles((prev) => [...uploadedFiles, ...prev]);
  };

  const clearFiles = () => {
    setFiles([]);
  };

  // Generate .bat script to download
  const generateBatScript = () => {
    const header = `@echo off\ntitle Ricky Tools - File Organizer Script\necho Menjalankan File Organizer Otomatis di: ${inputFolderName}\ncd /d "${inputFolderName}"\n\n`;
    
    let commands = "";
    if (organizeMethod === "ext") {
      commands += `rem Membuat folder kategori\n`;
      commands += `if not exist "Gambar" mkdir "Gambar"\n`;
      commands += `if not exist "Dokumen" mkdir "Dokumen"\n`;
      commands += `if not exist "PDF" mkdir "PDF"\n`;
      commands += `if not exist "Media" mkdir "Media"\n\n`;

      commands += `rem Memindahkan file Gambar\n`;
      commands += `for %%f in (*.jpg *.jpeg *.png *.gif *.webp *.svg) do move "%%f" "Gambar\\"\n\n`;

      commands += `rem Memindahkan file Dokumen\n`;
      commands += `for %%f in (*.doc *.docx *.xls *.xlsx *.ppt *.pptx *.txt *.csv) do move "%%f" "Dokumen\\"\n\n`;

      commands += `rem Memindahkan file PDF\n`;
      commands += `for %%f in (*.pdf) do move "%%f" "PDF\\"\n\n`;

      commands += `rem Memindahkan file Video dan Audio\n`;
      commands += `for %%f in (*.mp4 *.mkv *.avi *.mp3 *.wav *.flac) do move "%%f" "Media\\"\n\n`;
    } else {
      // By Date
      commands += `rem Membuat folder berdasarkan tahun-bulan file dimodifikasi\n`;
      commands += `for %%f in (*.*) do (\n`;
      commands += `  if not "%%~f"=="organizer.bat" (\n`;
      commands += `    for /f "tokens=1-3 delims=/ " %%a in ("%%~tf") do (\n`;
      commands += `      if not exist "%%c-%%a" mkdir "%%c-%%a"\n`;
      commands += `      move "%%f" "%%c-%%a\\"\n`;
      commands += `    )\n`;
      commands += `  )\n`;
      commands += `)\n`;
    }

    const footer = `echo Selesai! Berkas Anda telah dirapikan oleh Ricky Tools.\npause\n`;
    return header + commands + footer;
  };

  const downloadBat = () => {
    const content = generateBatScript();
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "organizer_ricky_tools.bat";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="file-organizer" className="space-y-6">
      {/* Banner / Header */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <FolderOpen className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <FolderOpen className="w-3.5 h-3.5" /> Automate Local Folders
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">📂 File Organizer</h2>
          <p className="text-slate-400 text-sm mt-1">
            Gunakan antarmuka seret-taruh interaktif untuk menguji pengorganisasian berkas, atau unduh berkas otomatisasi <code className="text-indigo-400">.bat</code> untuk merapikan folder asli komputer Anda hanya dengan satu klik!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Simulation */}
        <div className="lg:col-span-7 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-indigo-400 animate-spin-slow" />
              <h3 className="font-semibold text-white text-sm">Simulasi Browser Sandbox</h3>
            </div>
            <div className="flex gap-2">
              <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-1.5 transition">
                <FilePlus className="w-3.5 h-3.5" />
                Unggah File Uji
                <input type="file" multiple className="hidden" onChange={handleFileUpload} />
              </label>
              <button onClick={clearFiles} className="bg-slate-800/40 hover:bg-rose-955/40 hover:text-rose-400 text-slate-400 text-xs px-3 py-1.5 rounded-lg border border-white/5 transition cursor-pointer">
                Reset
              </button>
            </div>
          </div>

          {/* List of simulated files */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 custom-scrollbar">
            {files.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/5 rounded-xl">
                <FolderOpen className="w-12 h-12 text-slate-600 mb-2" />
                <p className="text-slate-400 text-sm font-medium">Belum ada file di folder sandbox</p>
                <p className="text-slate-500 text-xs mt-1">Gunakan tombol 'Unggah File Uji' di atas untuk mencoba.</p>
              </div>
            ) : (
              files.map((file) => (
                <div key={file.id} className="bg-slate-950 border border-white/5 rounded-xl p-3 flex items-center justify-between hover:border-indigo-500/30 transition group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#16181d] rounded-lg border border-white/5">
                      {getIcon(file.category)}
                    </div>
                    <div>
                      <h4 className="text-slate-200 text-sm font-medium truncate max-w-[200px] md:max-w-[280px]">
                        {file.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                        <span>{formatSize(file.size)}</span>
                        <span>•</span>
                        <span className="bg-[#16181d] border border-white/5 px-1.5 py-0.5 rounded text-[10px] text-slate-400 font-mono">
                          {file.category}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: .bat Script Generator */}
        <div className="lg:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <h3 className="font-semibold text-white text-sm">Generator Script Windows (.bat)</h3>
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <div>
              <label className="block text-slate-400 text-xs font-medium mb-1.5">
                Target Folder Komputer Anda:
              </label>
              <input
                type="text"
                value={inputFolderName}
                onChange={(e) => setInputFolderName(e.target.value)}
                placeholder="Contoh: C:\Users\Username\Downloads"
                className="w-full bg-slate-950 text-slate-200 text-sm border border-white/5 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Tentukan folder lokal yang ingin Anda rapikan (misal folder Downloads Anda).
              </p>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-medium mb-1.5">
                Metode Pengelompokan:
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setOrganizeMethod("ext")}
                  className={`px-4 py-3 rounded-xl border text-xs font-medium transition flex flex-col gap-1 text-left cursor-pointer ${
                    organizeMethod === "ext"
                      ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                      : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                  }`}
                >
                  <span className="font-semibold">Berdasarkan Jenis File</span>
                  <span className="text-[10px] opacity-80 leading-normal">Rapi ke folder Gambar, PDF, Dokumen, Media</span>
                </button>
                <button
                  onClick={() => setOrganizeMethod("date")}
                  className={`px-4 py-3 rounded-xl border text-xs font-medium transition flex flex-col gap-1 text-left cursor-pointer ${
                    organizeMethod === "date"
                      ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                      : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                  }`}
                >
                  <span className="font-semibold">Berdasarkan Tanggal</span>
                  <span className="text-[10px] opacity-80 leading-normal">Rapi ke folder tahun-bulan (misal: 2026-07)</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-medium mb-1.5">
                Pratinjau Kode Batch:
              </label>
              <div className="bg-slate-950 rounded-xl border border-white/5 p-3 h-36 overflow-y-auto font-mono text-[10px] text-slate-400 leading-relaxed custom-scrollbar whitespace-pre-wrap select-all">
                {generateBatScript()}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 mt-auto">
            <button
              onClick={downloadBat}
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Unduh Script (.bat)
            </button>
            <p className="text-[10px] text-center text-slate-500 mt-2">
              Cukup letakkan file .bat yang terunduh di folder tujuan lalu klik ganda untuk menjalankannya.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
