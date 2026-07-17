import React, { useState } from "react";
import {
  FolderOpen,
  Calculator,
  Wallet,
  Sparkles,
  Film,
  Globe,
  Image as ImageIcon,
  FileText,
  QrCode,
  BarChart3,
  FileArchive,
  Menu,
  ChevronRight,
  Monitor,
  Heart,
  TrendingUp,
  Cpu
} from "lucide-react";

// Import modular components
import FileOrganizer from "./components/FileOrganizer";
import HPPDimsum from "./components/HPPDimsum";
import PembukuanUMKM from "./components/PembukuanUMKM";
import AIContentGenerator from "./components/AIContentGenerator";
import PromptManager from "./components/PromptManager";
import GitHubDeploy from "./components/GitHubDeploy";
import ImageConverter from "./components/ImageConverter";
import PDFTools from "./components/PDFTools";
import QRGenerator from "./components/QRGenerator";
import LaporanPenjualan from "./components/LaporanPenjualan";
import BackupProject from "./components/BackupProject";

type MenuKey =
  | "organizer"
  | "hpp"
  | "pembukuan"
  | "ai"
  | "prompt"
  | "github"
  | "image"
  | "pdf"
  | "qr"
  | "laporan"
  | "backup";

interface MenuItem {
  key: MenuKey;
  label: string;
  icon: React.ReactNode;
  category: "Operasional" | "AI & Kreatif" | "Developer" | "Data & Utilitas";
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>("laporan");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // 11 tools list categorized beautifully
  const menuItems: MenuItem[] = [
    {
      key: "laporan",
      label: "Laporan Penjualan",
      icon: <BarChart3 className="w-4 h-4" />,
      category: "Operasional",
    },
    {
      key: "hpp",
      label: "HPP Dimsum",
      icon: <Calculator className="w-4 h-4" />,
      category: "Operasional",
    },
    {
      key: "pembukuan",
      label: "Pembukuan UMKM",
      icon: <Wallet className="w-4 h-4" />,
      category: "Operasional",
    },
    {
      key: "ai",
      label: "AI Content Generator",
      icon: <Sparkles className="w-4 h-4" />,
      category: "AI & Kreatif",
    },
    {
      key: "prompt",
      label: "Prompt Manager",
      icon: <Film className="w-4 h-4" />,
      category: "AI & Kreatif",
    },
    {
      key: "qr",
      label: "QR Generator",
      icon: <QrCode className="w-4 h-4" />,
      category: "AI & Kreatif",
    },
    {
      key: "organizer",
      label: "File Organizer",
      icon: <FolderOpen className="w-4 h-4" />,
      category: "Developer",
    },
    {
      key: "github",
      label: "GitHub Deploy",
      icon: <Globe className="w-4 h-4" />,
      category: "Developer",
    },
    {
      key: "image",
      label: "Image Converter",
      icon: <ImageIcon className="w-4 h-4" />,
      category: "Data & Utilitas",
    },
    {
      key: "pdf",
      label: "PDF Tools",
      icon: <FileText className="w-4 h-4" />,
      category: "Data & Utilitas",
    },
    {
      key: "backup",
      label: "Backup Project",
      icon: <FileArchive className="w-4 h-4" />,
      category: "Data & Utilitas",
    },
  ];

  const renderActiveComponent = () => {
    switch (activeMenu) {
      case "organizer":
        return <FileOrganizer />;
      case "hpp":
        return <HPPDimsum />;
      case "pembukuan":
        return <PembukuanUMKM />;
      case "ai":
        return <AIContentGenerator />;
      case "prompt":
        return <PromptManager />;
      case "github":
        return <GitHubDeploy />;
      case "image":
        return <ImageConverter />;
      case "pdf":
        return <PDFTools />;
      case "qr":
        return <QRGenerator />;
      case "laporan":
        return <LaporanPenjualan />;
      case "backup":
        return <BackupProject />;
      default:
        return <LaporanPenjualan />;
    }
  };

  // Group menus by category
  const categories = ["Operasional", "AI & Kreatif", "Developer", "Data & Utilitas"] as const;

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 flex font-sans select-none antialiased">
      {/* Sidebar Navigation */}
      <aside
        id="app-sidebar"
        className={`bg-[#16181d] border-r border-white/5 flex flex-col justify-between transition-all duration-300 relative z-30 print:hidden ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div>
          {/* Header Branding */}
          <div className="h-16 border-b border-white/5 px-5 flex items-center justify-between">
            {sidebarOpen ? (
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-indigo-600/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                  <Cpu className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h1 className="font-extrabold text-sm text-slate-100 tracking-wide uppercase">
                    Ricky Tools
                  </h1>
                  <span className="text-[9px] text-indigo-400 font-bold block mt-0.5 tracking-wider uppercase font-mono">
                    Productivity Suite
                  </span>
                </div>
              </div>
            ) : (
              <div className="mx-auto p-1.5 bg-indigo-600/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                <Cpu className="w-5 h-5" />
              </div>
            )}

            {/* Toggle Arrow */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-400 hover:text-white p-1 rounded-lg border border-transparent hover:border-white/10 transition hidden sm:block"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

          {/* Menus Categories & Items */}
          <div className="py-4 px-3 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)] custom-scrollbar">
            {categories.map((cat) => (
              <div key={cat} className="space-y-1.5">
                {sidebarOpen && (
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest block px-3">
                    {cat}
                  </span>
                )}
                <div className="space-y-0.5">
                  {menuItems
                    .filter((item) => item.category === cat)
                    .map((item) => {
                      const isActive = activeMenu === item.key;
                      return (
                        <button
                          key={item.key}
                          id={`menu-item-${item.key}`}
                          onClick={() => setActiveMenu(item.key)}
                          className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition group cursor-pointer ${
                            isActive
                              ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
                              : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
                          }`}
                        >
                          <div
                            className={`p-1.5 rounded-lg border transition ${
                              isActive
                                ? "bg-indigo-500/15 border-indigo-500/25 text-indigo-400"
                                : "bg-white/5 border-white/5 text-slate-500 group-hover:text-slate-400 group-hover:border-white/10"
                            }`}
                          >
                            {item.icon}
                          </div>
                          {sidebarOpen && (
                            <span className="truncate flex-1 text-left">{item.label}</span>
                          )}
                          {sidebarOpen && isActive && (
                            <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-white/5 text-center">
          {sidebarOpen ? (
            <div className="text-[10px] text-slate-500 leading-relaxed font-semibold">
              <span className="flex items-center justify-center gap-1">
                <span>Made with</span>
                <Heart className="w-3 h-3 text-indigo-500 fill-indigo-500 animate-pulse" />
                <span>for Ricky UMKM</span>
              </span>
              <p className="mt-1 font-mono text-[9px] text-slate-600">v1.2.0 • Local Host</p>
            </div>
          ) : (
            <div className="mx-auto text-[10px] text-slate-600 font-mono">v1.2</div>
          )}
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0f1115]">
        {/* Workspace Top Header Bar */}
        <header className="h-16 border-b border-white/5 px-6 sm:px-8 flex items-center justify-between bg-[#16181d] backdrop-blur-md relative z-20 print:hidden">
          <div className="flex items-center gap-2">
            <Monitor className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-mono text-slate-400 font-semibold uppercase">
              Ricky Workspace Hub
            </span>
            <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold px-1.5 py-0.5 rounded uppercase font-mono">
              Desktop Mode
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 bg-[#1e2128]/80 border border-white/5 rounded-xl px-3 py-1.5 font-mono">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
              <span>Status:</span>
              <span className="text-indigo-400 font-bold">100% Offline Secured</span>
            </div>
          </div>
        </header>

        {/* Scrollable Active View Screen */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar relative z-10 print:p-0 print:m-0 print:overflow-visible">
          <div className="max-w-6xl mx-auto print:max-w-full print:w-full">
            {renderActiveComponent()}
          </div>
        </main>
      </div>
    </div>
  );
}
