import React, { useState, useEffect } from "react";
import { BarChart3, PieChart, TrendingUp, DollarSign, Calendar, RefreshCw, AlertCircle, ShoppingBag } from "lucide-react";
import { Transaction } from "../types";

export default function LaporanPenjualan() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [recipeCost, setRecipeCost] = useState<number>(0);

  useEffect(() => {
    // Read ledger transactions
    const txLocal = localStorage.getItem("ricky_umkm_transactions");
    if (txLocal) {
      setTransactions(JSON.parse(txLocal));
    }

    // Read dimsum ingredients to compute recipe total cost for comparison
    const ingredientsLocal = localStorage.getItem("ricky_dimsum_ingredients");
    if (ingredientsLocal) {
      const parsed = JSON.parse(ingredientsLocal);
      const cost = parsed.reduce((sum: number, item: any) => sum + (item.totalCost || 0), 0);
      setRecipeCost(cost);
    }
  }, []);

  // Compute metrics
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpense;
  const marginPercent = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

  // Format currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Group transactions for simple reports (By Category)
  const incomeCategories: Record<string, number> = {};
  const expenseCategories: Record<string, number> = {};

  transactions.forEach((tx) => {
    if (tx.type === "income") {
      incomeCategories[tx.category] = (incomeCategories[tx.category] || 0) + tx.amount;
    } else {
      expenseCategories[tx.category] = (expenseCategories[tx.category] || 0) + tx.amount;
    }
  });

  const expenseLabels = Object.keys(expenseCategories);
  const expenseValues = Object.values(expenseCategories);
  const maxExpense = Math.max(...expenseValues, 1);

  return (
    <div id="laporan-penjualan" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <BarChart3 className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <BarChart3 className="w-3.5 h-3.5" /> Business Health Dashboard
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">📊 Laporan Penjualan & Grafik</h2>
          <p className="text-slate-400 text-sm mt-1">
            Visualisasi keuangan bisnis terpadu yang memadukan buku jurnal kas harian dan kalkulasi aset. Ambil keputusan taktis berdasarkan keuntungan bersih dan laju margin laba saat ini.
          </p>
        </div>
      </div>

      {/* Grid: Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Pendapatan</span>
          <span className="text-xl font-extrabold font-mono text-indigo-400 mt-1 block">
            {formatIDR(totalIncome)}
          </span>
          <div className="mt-2.5 flex items-center gap-1.5 text-slate-500 text-[10px]">
            <TrendingUp className="w-3 h-3 text-indigo-400" />
            <span>Dari seluruh transaksi penjualan</span>
          </div>
        </div>

        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Belanja Operasional</span>
          <span className="text-xl font-extrabold font-mono text-rose-450 mt-1 block">
            {formatIDR(totalExpense)}
          </span>
          <div className="mt-2.5 flex items-center gap-1.5 text-slate-500 text-[10px]">
            <span className="text-rose-450">●</span>
            <span>Bahan baku, gas, gaji, dan promosi</span>
          </div>
        </div>

        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Keuntungan Bersih (Laba)</span>
          <span className={`text-xl font-extrabold font-mono mt-1 block ${netProfit >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {formatIDR(netProfit)}
          </span>
          <div className="mt-2.5 flex items-center gap-1.5 text-slate-500 text-[10px]">
            <span>Net cash setelah dikurangi belanja</span>
          </div>
        </div>

        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Rasio Marjin Laba</span>
          <span className={`text-xl font-extrabold font-mono mt-1 block ${marginPercent >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {marginPercent.toFixed(1)}%
          </span>
          <div className="mt-2.5 flex items-center gap-1.5 text-slate-500 text-[10px]">
            <span>Nilai profitabilitas terhadap omset</span>
          </div>
        </div>
      </div>

      {/* Main visual SVG Graphs Bento Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Beautiful Handcrafted Expense Category Bar Chart */}
        <div className="lg:col-span-7 bg-[#1e2128] border border-white/10 rounded-2xl p-6 shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-6 flex items-center gap-2">
            <BarChart3 className="w-4.5 h-4.5 text-indigo-400" /> Distribusi Pengeluaran Belanja (Bar Chart)
          </h3>

          <div className="space-y-4">
            {expenseLabels.length === 0 ? (
              <div className="h-56 flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/5 rounded-xl">
                <PieChart className="w-10 h-10 text-slate-600 mb-2" />
                <p className="text-slate-400 text-xs font-semibold">Belum ada rincian pengeluaran untuk divisualisasikan</p>
                <p className="text-slate-500 text-[10px] mt-1">Tambahkan pengeluaran di Pembukuan UMKM.</p>
              </div>
            ) : (
              expenseLabels.map((label, idx) => {
                const val = expenseValues[idx];
                const pct = (val / maxExpense) * 100;
                return (
                  <div key={label} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">{label}</span>
                      <span className="font-mono text-slate-400">{formatIDR(val)}</span>
                    </div>
                    {/* Handcrafted animated progress bar */}
                    <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-400 rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Quick Insights and Recipe Assets */}
        <div className="lg:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4.5 h-4.5 text-indigo-400" /> Analisis Formula & Aset Resep
            </h3>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-950 border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Modal Resep Aktif (HPP Dimsum):</span>
                  <span className="font-mono font-bold text-indigo-400">{formatIDR(recipeCost)}</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Ini adalah perkiraan pengeluaran bahan baku dasar untuk sekali produksi dimsum sesuai resep aktif Anda.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <span className="text-indigo-450 font-bold mt-0.5">✓</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    <strong>Arus Kas Sehat:</strong> {netProfit >= 0 ? "Keuangan Anda dalam kondisi surplus (hijau). Pertahankan marjin laba dan minimalisir sisa bahan baku terbuang." : "Keuangan dalam kondisi minus (merah). Periksa kembali biaya overhead atau naikkan harga jual."}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-indigo-450 font-bold mt-0.5">✓</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    <strong>Saran Pemasaran:</strong> Alokasikan sekitar 5% - 10% pendapatan kas bersih Anda untuk pemasaran medsos terarah agar pesanan dimsum UMKM meningkat berkali lipat.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 mt-6 flex items-center gap-2 text-[10px] text-slate-500">
            <AlertCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
            <span>Laporan ini diperbarui secara dinamis mengikuti pengisian jurnal kas dan kalkulator HPP.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
