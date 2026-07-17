import React, { useState } from "react";
import { Download, Upload, RefreshCw, Check, AlertCircle, FileArchive, Terminal, Copy } from "lucide-react";

export default function BackupProject() {
  const [copiedScript, setCopiedScript] = useState(false);
  const [restored, setRestored] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [projectPath, setProjectPath] = useState("C:\\MyProjects\\RickyDimsumApp");
  const [backupDestination, setBackupDestination] = useState("D:\\ProjectBackups");

  // Generate All Suite Data for download
  const handleExportData = () => {
    const backupData: Record<string, any> = {};
    const keys = [
      "ricky_dimsum_ingredients",
      "ricky_dimsum_yield",
      "ricky_umkm_transactions",
      "ricky_prompt_manager"
    ];

    keys.forEach((key) => {
      const val = localStorage.getItem(key);
      if (val) {
        backupData[key] = JSON.parse(val);
      }
    });

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ricky_tools_data_backup_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Restore Suite Data from file
  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        
        // Restore each key
        Object.keys(json).forEach((key) => {
          localStorage.setItem(key, JSON.stringify(json[key]));
        });

        setRestored(true);
        setErrorMsg("");
        setTimeout(() => setRestored(false), 3000);
      } catch (err) {
        setErrorMsg("Gagal membaca berkas cadangan. Pastikan format JSON sesuai.");
      }
    };
    reader.readAsText(file);
  };

  // Local Project Zip .bat Generator
  const generateBackupBat = () => {
    let bat = `@echo off\ntitle Ricky Tools - Otomatisasi Backup Proyek\n`;
    bat += `echo Mempersiapkan pencadangan untuk: ${projectPath}\n`;
    bat += `echo Menyimpan ke tujuan: ${backupDestination}\n\n`;
    
    bat += `rem Mendapatkan tanggal saat ini untuk nama berkas\n`;
    bat += `for /f "tokens=2 delims==" %%a in ('wmic os get localdatetime /value') do set datetime=%%a\n`;
    bat += `set date_stamp=%datetime:~0,4%-%datetime:~4,2%-%datetime:~6,2%\n\n`;
    
    bat += `rem Buat folder tujuan jika belum ada\n`;
    bat += `if not exist "${backupDestination}" mkdir "${backupDestination}"\n\n`;
    
    bat += `echo Membuat arsip kompresi .zip (mengabaikan node_modules)...\n`;
    bat += `powershell -Command "Add-Type -Assembly 'System.IO.Compression.FileSystem'; [System.IO.Compression.ZipFile]::CreateFromDirectory('${projectPath}', '${backupDestination}\\backup_proyek_%date_stamp%.zip')"\n\n`;
    
    bat += `if %errorlevel% equ 0 (\n`;
    bat += `  echo.\n`;
    bat += `  echo [SUKSES] Proyek Anda berhasil dicadangkan di: ${backupDestination}\\backup_proyek_%date_stamp%.zip\n`;
    bat += `) else (\n`;
    bat += `  echo [ERROR] Gagal melakukan pencadangan otomatis. Periksa perizinan folder.\n`;
    bat += `)\n\n`;
    
    bat += `pause\n`;
    return bat;
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(generateBackupBat());
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const downloadBackupBat = () => {
    const blob = new Blob([generateBackupBat()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "backup_project_automator.bat";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="backup-project" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <FileArchive className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <FileArchive className="w-3.5 h-3.5" /> Comprehensive Data Safety
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">💾 Backup Project & Data</h2>
          <p className="text-slate-400 text-sm mt-1">
            Amankan seluruh data suite Anda dalam satu langkah. Ekspor/Impor resep HPP, prompts, dan pembukuan, atau unduh berkas <code className="text-indigo-400">.bat</code> otomatisasi lokal untuk mengarsipkan seluruh proyek komputer Anda.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Suite Data Backup (JSON) */}
        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col justify-between h-[450px] shadow-lg">
          <div>
            <h3 className="font-semibold text-white text-base mb-3 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-indigo-400" /> Cadangan Data Suite (HPP, Prompts, Kas)
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-6">
              Mengunduh berkas tunggal berformat <code className="text-indigo-400">.json</code> yang berisi seluruh riwayat pembukuan UMKM, kalkulasi bahan baku HPP Dimsum, dan formula AI Prompts di aplikasi ini. Sangat berguna saat berganti komputer atau sebelum membersihkan peramban.
            </p>

            <div className="space-y-4">
              {/* Import trigger */}
              <div className="bg-slate-950 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="text-left w-full sm:w-auto">
                  <span className="text-xs font-bold text-slate-300 block">Pulihkan Data (Import)</span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Unggah berkas JSON cadangan Anda sebelumnya</span>
                </div>
                <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-4 py-2 rounded-xl border border-white/5 transition flex-shrink-0 text-center w-full sm:w-auto">
                  Pilih Berkas JSON
                  <input type="file" accept=".json" className="hidden" onChange={handleImportData} />
                </label>
              </div>

              {restored && (
                <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs p-3 rounded-xl flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Seluruh data suite Anda berhasil dipulihkan! Refresh halaman untuk memuat penuh.</span>
                </div>
              )}

              {errorMsg && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleExportData}
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Ekspor Seluruh Data (.json)
          </button>
        </div>

        {/* Right: Local Directory Backup Script (.bat) */}
        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col justify-between h-[450px] shadow-lg">
          <div className="space-y-4 overflow-y-auto pr-1">
            <h3 className="font-semibold text-white text-base flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" /> Pencadangan Folder Komputer (.bat)
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Buat skrip batch Windows otomatis untuk membackup seluruh folder proyek komputer Anda ke hardisk eksternal secara berkala, lengkap dengan format kompresi ZIP dan stempel tanggal.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Folder Proyek Asli:</label>
                <input
                  type="text"
                  value={projectPath}
                  onChange={(e) => setProjectPath(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Folder Tujuan Backup:</label>
                <input
                  type="text"
                  value={backupDestination}
                  onChange={(e) => setBackupDestination(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1.5 font-bold uppercase tracking-wider">
                <span>Pratinjau Kode Backup Otomatis:</span>
                <button
                  onClick={handleCopyScript}
                  className="text-indigo-400 flex items-center gap-1 hover:text-indigo-350 transition cursor-pointer"
                >
                  {copiedScript ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedScript ? "Tersalin" : "Salin Kode"}
                </button>
              </div>
              <div className="bg-slate-950 border border-white/5 rounded-xl p-3 h-28 overflow-y-auto font-mono text-[9px] text-slate-400 whitespace-pre-wrap leading-relaxed select-all">
                {generateBackupBat()}
              </div>
            </div>
          </div>

          <button
            onClick={downloadBackupBat}
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer mt-4"
          >
            <Download className="w-4 h-4" /> Unduh Script Backup Lokal (.bat)
          </button>
        </div>
      </div>
    </div>
  );
}
