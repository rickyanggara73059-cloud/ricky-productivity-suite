import React, { useState, useEffect } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, Wallet, Calendar, Tag, Filter, Search, Download, RotateCcw } from "lucide-react";
import { Transaction } from "../types";

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "1", type: "income", category: "Penjualan", amount: 450000, date: "2026-07-15", description: "Penjualan 15 porsi dimsum katering" },
  { id: "2", type: "expense", category: "Bahan Baku", amount: 120000, date: "2026-07-15", description: "Beli ayam fillet & udang segar" },
  { id: "3", type: "income", category: "Penjualan", amount: 320000, date: "2026-07-16", description: "Pesanan dimsum via aplikasi online" },
  { id: "4", type: "expense", category: "Operasional", amount: 50000, date: "2026-07-16", description: "Biaya gas elpiji 3kg" },
  { id: "5", type: "expense", category: "Marketing", amount: 75000, date: "2026-07-16", description: "Iklan medsos Instagram harian" },
];

export default function PembukuanUMKM() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const local = localStorage.getItem("ricky_umkm_transactions");
    return local ? JSON.parse(local) : INITIAL_TRANSACTIONS;
  });

  // Form State
  const [type, setType] = useState<"income" | "expense">("income");
  const [category, setCategory] = useState("Penjualan");
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>(() => new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Filter/Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    localStorage.setItem("ricky_umkm_transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Adjust categories automatically based on type selection
  useEffect(() => {
    if (type === "income") {
      setCategory("Penjualan");
    } else {
      setCategory("Bahan Baku");
    }
  }, [type]);

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0 || !description) return;

    const newTx: Transaction = {
      id: Math.random().toString(),
      type,
      category,
      amount,
      date,
      description,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setAmount(0);
    setDescription("");
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  // Calculations
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || tx.type === filterType;
    const matchesCategory = filterCategory === "all" || tx.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const exportCSV = () => {
    const headers = "ID,Tanggal,Tipe,Kategori,Jumlah,Keterangan\n";
    const rows = transactions
      .map((t) => `${t.id},${t.date},${t.type},${t.category},${t.amount},"${t.description.replace(/"/g, '""')}"`)
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pembukuan_umkm_ricky_tools.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="pembukuan-umkm" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Wallet className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Wallet className="w-3.5 h-3.5" /> Jurnal Kas UMKM
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">💰 Pembukuan UMKM</h2>
          <p className="text-slate-400 text-sm mt-1">
            Catat arus keuangan usaha Anda secara rapi. Pantau pemasukan harian, klasifikasikan pengeluaran belanja, dan kendalikan profitabilitas bisnis Anda kapan pun, di mana pun.
          </p>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Pemasukan</span>
            <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">
              {formatIDR(totalIncome)}
            </span>
          </div>
          <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Pengeluaran</span>
            <span className="text-xl font-bold font-mono text-rose-455 mt-1 block">
              {formatIDR(totalExpense)}
            </span>
          </div>
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Saldo Kas Bersih</span>
            <span className={`text-xl font-bold font-mono mt-1 block ${balance >= 0 ? "text-amber-400" : "text-rose-500"}`}>
              {formatIDR(balance)}
            </span>
          </div>
          <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Input Form */}
        <div className="lg:col-span-4 bg-[#1e2128] border border-white/10 rounded-2xl p-6 h-fit shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
            <Plus className="w-4.5 h-4.5 text-indigo-400" /> Transaksi Baru
          </h3>

          <form onSubmit={addTransaction} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Tipe Transaksi:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setType("income")}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    type === "income"
                      ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                      : "bg-slate-950 border-white/5 text-slate-400"
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" /> Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => setType("expense")}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    type === "expense"
                      ? "bg-rose-500/10 border-rose-500/40 text-rose-455"
                      : "bg-slate-950 border-white/5 text-slate-400"
                  }`}
                >
                  <TrendingDown className="w-3.5 h-3.5" /> Pengeluaran
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Tanggal:</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs mb-1.5">Kategori:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {type === "income" ? (
                    <>
                      <option value="Penjualan">Penjualan</option>
                      <option value="Investasi">Investasi</option>
                      <option value="Lainnya">Lainnya</option>
                    </>
                  ) : (
                    <>
                      <option value="Bahan Baku">Bahan Baku</option>
                      <option value="Operasional">Operasional</option>
                      <option value="Gaji Karyawan">Gaji Karyawan</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sewa Tempat">Sewa Tempat</option>
                      <option value="Lainnya">Lainnya</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Jumlah (Rp):</label>
              <input
                type="number"
                required
                min="1"
                placeholder="0"
                value={amount || ""}
                onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono text-right"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Keterangan:</label>
              <textarea
                required
                rows={3}
                placeholder="Detail pengeluaran/pemasukan..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md shadow-indigo-600/10"
            >
              <Plus className="w-4 h-4" /> Tambah Transaksi
            </button>
          </form>
        </div>

        {/* Right Side: Log & Search */}
        <div className="lg:col-span-8 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] shadow-lg">
          {/* Filter Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-4 pb-4 border-b border-white/5">
            <div className="relative w-full sm:w-64">
              <span className="absolute left-3 top-2.5 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Cari transaksi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="flex w-full sm:w-auto items-center gap-2">
              <span className="text-slate-500 text-xs hidden sm:inline">
                <Filter className="w-3.5 h-3.5" />
              </span>

              <select
                value={filterType}
                onChange={(e: any) => setFilterType(e.target.value)}
                className="bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
              >
                <option value="all">Semua Tipe</option>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>

              <button
                onClick={exportCSV}
                className="ml-auto sm:ml-0 bg-slate-850 hover:bg-slate-700 text-slate-200 rounded-xl px-3 py-1.5 text-xs border border-white/5 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>

              {showResetConfirm ? (
                <div className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 rounded-xl px-2.5 py-1.5 text-[11px]">
                  <span className="text-rose-400 font-semibold">Hapus semua?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setTransactions([]);
                      setShowResetConfirm(false);
                    }}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-2 py-0.5 rounded text-[10px] cursor-pointer"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-[10px] cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(true)}
                  className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl px-3 py-1.5 text-xs flex items-center gap-1.5 transition cursor-pointer"
                  title="Kosongkan semua transaksi untuk input manual"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Jurnal
                </button>
              )}
            </div>
          </div>

          {/* Transactions List */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 custom-scrollbar">
            {filteredTransactions.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-white/5 rounded-xl">
                <Wallet className="w-12 h-12 text-slate-600 mb-2" />
                <p className="text-slate-400 text-sm font-medium">Tidak ada data transaksi cocok</p>
                <p className="text-slate-500 text-xs mt-1">Gunakan form di sebelah kiri untuk menambah pencatatan.</p>
              </div>
            ) : (
              filteredTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-slate-950 border border-white/5 rounded-xl p-3 flex items-center justify-between hover:border-indigo-500/30 transition group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        tx.type === "income"
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                          : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                      }`}
                    >
                      {tx.type === "income" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-slate-200 text-xs font-medium leading-relaxed">
                        {tx.description}
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {tx.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 bg-slate-900 px-1.5 py-0.5 rounded border border-white/5 text-slate-400">
                          <Tag className="w-2.5 h-2.5 text-indigo-400" /> {tx.category}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-bold font-mono ${
                        tx.type === "income" ? "text-emerald-400" : "text-rose-455"
                      }`}
                    >
                      {tx.type === "income" ? "+" : "-"}
                      {formatIDR(tx.amount)}
                    </span>
                    <button
                      onClick={() => deleteTransaction(tx.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-455 text-slate-500 rounded transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
