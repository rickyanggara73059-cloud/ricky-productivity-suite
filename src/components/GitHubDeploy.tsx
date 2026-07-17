import React, { useState } from "react";
import { Globe, Terminal, Copy, Check, Download, Info, CheckCircle2, AlertTriangle, GitBranch } from "lucide-react";
import { DeploymentConfig } from "../types";

export default function GitHubDeploy() {
  const [config, setConfig] = useState<DeploymentConfig>({
    repoUrl: "https://github.com/ricky/my-dimsum-app.git",
    branch: "main",
    remoteName: "origin",
    buildCommand: "npm run build",
    nodeVersion: "22",
    envVars: [
      { key: "PORT", value: "3000" },
      { key: "NODE_ENV", value: "production" }
    ]
  });

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"git" | "deploy">("git");

  // State to simulate progress
  const [stepChecked, setStepChecked] = useState<Record<string, boolean>>({});

  const toggleCheck = (stepId: string) => {
    setStepChecked((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const updateConfig = (key: keyof DeploymentConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const addEnvVar = () => {
    setConfig((prev) => ({
      ...prev,
      envVars: [...prev.envVars, { key: "", value: "" }]
    }));
  };

  const removeEnvVar = (idx: number) => {
    setConfig((prev) => ({
      ...prev,
      envVars: prev.envVars.filter((_, i) => i !== idx)
    }));
  };

  const updateEnvVar = (idx: number, field: "key" | "value", val: string) => {
    setConfig((prev) => {
      const copy = [...prev.envVars];
      copy[idx] = { ...copy[idx], [field]: val };
      return { ...prev, envVars: copy };
    });
  };

  const getRepoName = () => {
    try {
      const parts = config.repoUrl.replace(".git", "").split("/");
      return parts[parts.length - 1] || "project";
    } catch {
      return "project";
    }
  };

  // Generate Deployment .bat script
  const generateDeployBat = () => {
    let script = `@echo off\ntitle Ricky Tools - Otomatisasi GitHub Deploy\necho Memulai proses unggah Git untuk proyek: ${getRepoName()}\n\n`;
    script += `rem Cek status git\n`;
    script += `git status >nul 2>&1\n`;
    script += `if %errorlevel% neq 0 (\n`;
    script += `  echo Menginisialisasi Git lokal...\n`;
    script += `  git init\n`;
    script += `  git checkout -b ${config.branch}\n`;
    script += `)\n\n`;
    
    script += `echo Menambahkan perubahan berkas...\n`;
    script += `git add .\n\n`;
    
    script += `set /p commit_msg="Masukkan pesan commit (default: 'update project'): "\n`;
    script += `if "%commit_msg%"=="" set commit_msg="update project"\n`;
    script += `git commit -m "%commit_msg%"\n\n`;

    script += `rem Daftarkan remote\n`;
    script += `git remote remove ${config.remoteName} >nul 2>&1\n`;
    script += `git remote add ${config.remoteName} ${config.repoUrl}\n\n`;

    script += `echo Melakukan push ke GitHub (%branch%)...\n`;
    script += `git push -u ${config.remoteName} ${config.branch}\n\n`;
    script += `echo Selesai! Berkas berhasil didorong ke GitHub.\npause\n`;
    return script;
  };

  const downloadBat = () => {
    const blob = new Blob([generateDeployBat()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "git_deploy_helper.bat";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Deployment Steps array
  const gitSteps = [
    {
      id: "git-init",
      title: "Inisialisasi Git Lokal",
      desc: "Jalankan perintah ini di dalam folder proyek utama komputer Anda.",
      cmd: "git init"
    },
    {
      id: "git-branch",
      title: "Buat Branch Utama",
      desc: `Mengatur nama branch utama default ke '${config.branch}'.`,
      cmd: `git checkout -b ${config.branch}`
    },
    {
      id: "git-add",
      title: "Tambahkan Seluruh Berkas",
      desc: "Menyiapkan seluruh berkas proyek Anda untuk disimpan.",
      cmd: "git add ."
    },
    {
      id: "git-commit",
      title: "Commit Perubahan Pertama",
      desc: "Menyimpan status proyek lokal dengan pesan komentar.",
      cmd: 'git commit -m "Inisialisasi Proyek Ricky Tools"'
    },
    {
      id: "git-remote",
      title: "Sambungkan ke Repositori GitHub",
      desc: "Menghubungkan repositori lokal Anda dengan akun GitHub online.",
      cmd: `git remote add ${config.remoteName} ${config.repoUrl}`
    },
    {
      id: "git-push",
      title: "Kirim / Push ke GitHub",
      desc: "Mengunggah semua kode aman Anda ke Cloud GitHub.",
      cmd: `git push -u ${config.remoteName} ${config.branch}`
    }
  ];

  const buildSteps = [
    {
      id: "build-test",
      title: "Uji Kompilasi Lokal",
      desc: "Pastikan kode Anda bebas dari kesalahan sintaksis sebelum deploy.",
      cmd: config.buildCommand
    },
    {
      id: "build-docker",
      title: "Bangun Docker Image (Opsional)",
      desc: "Mengemas seluruh aplikasi Express + Vite ke dalam container Docker.",
      cmd: `docker build -t gcr.io/${getRepoName()}/app:latest .`
    }
  ];

  const stepsToRender = activeTab === "git" ? gitSteps : buildSteps;

  return (
    <div id="github-deploy" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Globe className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Globe className="w-3.5 h-3.5" /> Automate Git Workflows
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">🌐 GitHub Deploy</h2>
          <p className="text-slate-400 text-sm mt-1">
            Panduan runtutan Git interaktif dan generator otomatis perintah rilis aplikasi. Konfigurasikan detail repositori Anda, lalu unduh berkas <code className="text-indigo-400">.bat</code> pintasan unggah cepat.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Configuration Panel */}
        <div className="lg:col-span-4 bg-[#1e2128] border border-white/10 rounded-2xl p-6 h-fit space-y-4 shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-2 flex items-center gap-2">
            <Terminal className="w-4.5 h-4.5 text-indigo-400" /> Pengaturan Deployment
          </h3>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">GitHub Repository URL:</label>
            <input
              type="text"
              value={config.repoUrl}
              onChange={(e) => updateConfig("repoUrl", e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Branch Utama:</label>
              <input
                type="text"
                value={config.branch}
                onChange={(e) => updateConfig("branch", e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Nama Remote:</label>
              <input
                type="text"
                value={config.remoteName}
                onChange={(e) => updateConfig("remoteName", e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Build Command:</label>
            <input
              type="text"
              value={config.buildCommand}
              onChange={(e) => updateConfig("buildCommand", e.target.value)}
              className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
            />
          </div>

          <button
            onClick={downloadBat}
            className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Unduh Script Deploy (.bat)
          </button>
        </div>

        {/* Right: Steps and commands */}
        <div className="lg:col-span-8 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] shadow-lg">
          {/* Navigation tabs */}
          <div className="flex border-b border-white/5 pb-3 mb-4 justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("git")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition border cursor-pointer ${
                  activeTab === "git"
                    ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                1. Langkah Git Pushing
              </button>
              <button
                onClick={() => setActiveTab("deploy")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition border cursor-pointer ${
                  activeTab === "deploy"
                    ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                2. Verifikasi & Build
              </button>
            </div>

            <span className="text-[10px] bg-slate-950 border border-white/5 text-indigo-400 px-2 py-1 rounded font-mono flex items-center gap-1">
              <GitBranch className="w-3 h-3" /> Branch: {config.branch}
            </span>
          </div>

          {/* Steps List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar">
            {stepsToRender.map((step, idx) => (
              <div
                key={step.id}
                className={`p-4 rounded-2xl border transition flex items-start gap-4 ${
                  stepChecked[step.id]
                    ? "bg-indigo-500/5 border-indigo-500/20"
                    : "bg-slate-950/60 border-white/5"
                }`}
              >
                {/* Step check checkbox */}
                <button
                  onClick={() => toggleCheck(step.id)}
                  className="mt-1.5 focus:outline-none cursor-pointer"
                >
                  <CheckCircle2
                    className={`w-5 h-5 transition ${
                      stepChecked[step.id] ? "text-indigo-400 fill-indigo-500/10" : "text-slate-700 hover:text-slate-550"
                    }`}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className={`text-sm font-semibold ${stepChecked[step.id] ? "text-indigo-400 line-through opacity-70" : "text-slate-100"}`}>
                      {idx + 1}. {step.title}
                    </h4>
                    <button
                      onClick={() => handleCopy(step.cmd, idx)}
                      className="bg-[#16181d] hover:bg-slate-800 border border-white/5 rounded-lg p-1 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                      title="Salin Perintah"
                    >
                      {copiedIndex === idx ? (
                        <Check className="w-3.5 h-3.5 text-indigo-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">
                    {step.desc}
                  </p>
                  
                  {/* Command block */}
                  <div className="bg-slate-950 rounded-xl border border-white/5 p-3 flex items-center justify-between font-mono text-xs text-slate-300">
                    <span className="truncate pr-4 select-all">{step.cmd}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-slate-950 border border-white/5 rounded-xl flex items-center gap-3">
            <Info className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <p className="text-[10px] text-slate-400 leading-relaxed">
              <strong>Tips Keamanan:</strong> Jangan pernah mengunggah berkas kredensial sensitif (seperti file <code className="text-amber-400">.env</code> berisi password database atau API key) ke repositori publik GitHub Anda. Tambahkan file tersebut ke daftar <code className="text-indigo-400">.gitignore</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
