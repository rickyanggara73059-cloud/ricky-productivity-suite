import React, { useState, useEffect } from "react";
import { Plus, Trash2, Calculator, Save, AlertCircle, Percent, DollarSign, ListPlus, Edit3, Package, Droplets, Utensils } from "lucide-react";
import { Ingredient, DimsumRecipe } from "../types";

const DEFAULT_INGREDIENTS: Ingredient[] = [
  { id: "1", name: "Daging Ayam Fillet", quantity: 500, unit: "gram", pricePerUnit: 48, totalCost: 24000, category: "bahan" },
  { id: "2", name: "Udang Kupas Bersih", quantity: 200, unit: "gram", pricePerUnit: 90, totalCost: 18000, category: "bahan" },
  { id: "3", name: "Kulit Pangsit/Dimsum", quantity: 40, unit: "lembar", pricePerUnit: 250, totalCost: 10000, category: "bahan" },
  { id: "4", name: "Tepung Tapioka/Sagu", quantity: 80, unit: "gram", pricePerUnit: 15, totalCost: 1200, category: "bahan" },
  { id: "5", name: "Minyak Wijen & Bumbu", quantity: 1, unit: "paket", pricePerUnit: 5000, totalCost: 5000, category: "bahan" },
  { id: "6", name: "Saus Sambal Cair", quantity: 1, unit: "botol", pricePerUnit: 8000, totalCost: 8000, category: "saos" },
  { id: "7", name: "Box Mika Kemasan (isi 10)", quantity: 4, unit: "pcs", pricePerUnit: 1500, totalCost: 6000, category: "kemasan" },
  { id: "8", name: "Kantong Plastik", quantity: 4, unit: "pcs", pricePerUnit: 300, totalCost: 1200, category: "kemasan" },
];

const RECIPE_PRESETS = [
  {
    name: "Dimsum Ayam Udang (Saus Standard)",
    yieldCount: 40,
    ingredients: DEFAULT_INGREDIENTS
  },
  {
    name: "Dimsum Saos Mentai (Spesial)",
    yieldCount: 40,
    ingredients: [
      { id: "1", name: "Daging Ayam Fillet", quantity: 500, unit: "gram", pricePerUnit: 48, totalCost: 24000, category: "bahan" },
      { id: "2", name: "Udang Kupas Bersih", quantity: 200, unit: "gram", pricePerUnit: 90, totalCost: 18000, category: "bahan" },
      { id: "3", name: "Kulit Pangsit/Dimsum", quantity: 40, unit: "lembar", pricePerUnit: 250, totalCost: 10000, category: "bahan" },
      { id: "4", name: "Tepung Tapioka/Sagu", quantity: 80, unit: "gram", pricePerUnit: 15, totalCost: 1200, category: "bahan" },
      { id: "5", name: "Minyak Wijen & Bumbu", quantity: 1, unit: "paket", pricePerUnit: 5000, totalCost: 5000, category: "bahan" },
      { id: "m1", name: "Mayones Premium (Mentai)", quantity: 200, unit: "gram", pricePerUnit: 40, totalCost: 8000, category: "saos" },
      { id: "m2", name: "Saus Sambal Pedas (Mentai)", quantity: 50, unit: "gram", pricePerUnit: 25, totalCost: 1250, category: "saos" },
      { id: "m3", name: "Tobiko (Telur Ikan Terbang)", quantity: 20, unit: "gram", pricePerUnit: 450, totalCost: 9000, category: "saos" },
      { id: "m4", name: "Nori Bubuk / Garnish", quantity: 1, unit: "paket", pricePerUnit: 3000, totalCost: 3000, category: "saos" },
      { id: "m5", name: "Alumunium Foil Box", quantity: 8, unit: "pcs", pricePerUnit: 1200, totalCost: 9600, category: "kemasan" },
      { id: "m6", name: "Sumpit Kayu", quantity: 8, unit: "pasang", pricePerUnit: 200, totalCost: 1600, category: "kemasan" },
    ]
  },
  {
    name: "Saja Saos Mentai (Hanya Saus)",
    yieldCount: 40,
    ingredients: [
      { id: "m1", name: "Mayones Premium", quantity: 200, unit: "gram", pricePerUnit: 40, totalCost: 8000, category: "saos" },
      { id: "m2", name: "Saus Sambal Pedas", quantity: 50, unit: "gram", pricePerUnit: 25, totalCost: 1250, category: "saos" },
      { id: "m3", name: "Tobiko (Telur Ikan)", quantity: 20, unit: "gram", pricePerUnit: 450, totalCost: 9000, category: "saos" },
      { id: "m4", name: "Susu Kental Manis", quantity: 15, unit: "gram", pricePerUnit: 40, totalCost: 600, category: "saos" },
      { id: "m5", name: "Nori Bubuk / Garnish", quantity: 1, unit: "paket", pricePerUnit: 3000, totalCost: 3000, category: "saos" },
    ]
  }
];

export default function HPPDimsum({ onSaveRecipe }: { onSaveRecipe?: (recipe: DimsumRecipe) => void }) {
  const [ingredients, setIngredients] = useState<Ingredient[]>(() => {
    const local = localStorage.getItem("ricky_dimsum_ingredients");
    if (local) {
      try {
        const parsed = JSON.parse(local) as Ingredient[];
        return parsed.map(item => {
          if (!item.category) {
            const nameLower = item.name.toLowerCase();
            if (nameLower.includes("mika") || nameLower.includes("kemasan") || nameLower.includes("plastik") || nameLower.includes("box") || nameLower.includes("foil") || nameLower.includes("pouch") || nameLower.includes("pack") || nameLower.includes("sumpit")) {
              return { ...item, category: "kemasan" as const };
            } else if (nameLower.includes("saus") || nameLower.includes("saos") || nameLower.includes("sambal") || nameLower.includes("mayo") || nameLower.includes("tobiko") || nameLower.includes("nori") || nameLower.includes("mentai") || nameLower.includes("topping") || nameLower.includes("manis")) {
              return { ...item, category: "saos" as const };
            } else {
              return { ...item, category: "bahan" as const };
            }
          }
          return item;
        });
      } catch (e) {
        return DEFAULT_INGREDIENTS;
      }
    }
    return DEFAULT_INGREDIENTS;
  });

  const [yieldCount, setYieldCount] = useState<number>(() => {
    const val = localStorage.getItem("ricky_dimsum_yield");
    return val ? parseInt(val) : 40;
  });

  const [overheadGas, setOverheadGas] = useState<number>(3000);
  const [overheadLabor, setOverheadLabor] = useState<number>(10000);
  const [overheadPackaging, setOverheadPackaging] = useState<number>(0); // set to 0 by default, because packaging is now custom-added in category

  const [markupPercent, setMarkupPercent] = useState<number>(60);
  const [activeTab, setActiveTab] = useState<"bahan" | "kemasan" | "saos">("bahan");

  // Ingredient Form State
  const [newItemName, setNewItemName] = useState("");
  const [newItemQty, setNewItemQty] = useState<number>(0);
  const [newItemUnit, setNewItemUnit] = useState("gram");
  const [newItemPrice, setNewItemPrice] = useState<number>(0);

  useEffect(() => {
    localStorage.setItem("ricky_dimsum_ingredients", JSON.stringify(ingredients));
  }, [ingredients]);

  useEffect(() => {
    localStorage.setItem("ricky_dimsum_yield", yieldCount.toString());
  }, [yieldCount]);

  const addIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || newItemQty <= 0 || newItemPrice <= 0) return;

    // Price per unit is computed
    const totalCost = newItemQty * newItemPrice;

    const newIng: Ingredient = {
      id: Math.random().toString(),
      name: newItemName,
      quantity: newItemQty,
      unit: newItemUnit,
      pricePerUnit: newItemPrice,
      totalCost: totalCost,
      category: activeTab,
    };

    setIngredients((prev) => [...prev, newIng]);
    setNewItemName("");
    setNewItemQty(0);
    setNewItemPrice(0);
  };

  const deleteIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  // Financial calculations
  const costBahan = ingredients.filter(item => item.category === "bahan" || !item.category).reduce((sum, item) => sum + item.totalCost, 0);
  const costKemasan = ingredients.filter(item => item.category === "kemasan").reduce((sum, item) => sum + item.totalCost, 0);
  const costSaos = ingredients.filter(item => item.category === "saos").reduce((sum, item) => sum + item.totalCost, 0);

  const rawMaterialCost = costBahan + costKemasan + costSaos;
  const totalOverhead = overheadGas + overheadLabor + (overheadPackaging * yieldCount);
  const totalCost = rawMaterialCost + totalOverhead;
  const hppPerPiece = yieldCount > 0 ? totalCost / yieldCount : 0;

  // Breakdown per item category
  const hppBahanPerPiece = yieldCount > 0 ? costBahan / yieldCount : 0;
  const hppKemasanPerPiece = yieldCount > 0 ? costKemasan / yieldCount : 0;
  const hppSaosPerPiece = yieldCount > 0 ? costSaos / yieldCount : 0;
  const hppOverheadPerPiece = yieldCount > 0 ? totalOverhead / yieldCount : 0;
  
  // Suggested retail price
  const profitPerPiece = hppPerPiece * (markupPercent / 100);
  const suggestedPrice = hppPerPiece + profitPerPiece;

  // Format currency to IDR
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleSaveToSuite = () => {
    if (onSaveRecipe) {
      const recipe: DimsumRecipe = {
        id: Math.random().toString(),
        recipeName: "Dimsum Spesial",
        ingredients,
        yieldCount,
        overheadGas,
        overheadLabor,
        overheadPackaging,
        markupPercent,
      };
      onSaveRecipe(recipe);
      alert("HPP Resep Dimsum berhasil disimpan ke Laporan Penjualan!");
    } else {
      alert("Resep tersimpan di memori Suite!");
    }
  };

  const filteredIngredients = ingredients.filter((item) => {
    if (activeTab === "bahan") return item.category === "bahan" || !item.category;
    return item.category === activeTab;
  });

  return (
    <div id="hpp-dimsum" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Calculator className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5" /> Kalkulasi HPP Akurat
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">🧾 HPP Dimsum</h2>
          <p className="text-slate-400 text-sm mt-1">
            Hitung harga pokok penjualan (HPP) usaha kuliner dimsum Anda secara profesional. Input harga bahan baku, tambahkan beban biaya operasional, dan tentukan marjin laba terbaik.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left column: Ingredients & Overhead Inputs */}
        <div className="xl:col-span-8 space-y-6">
          {/* Section: Ingredients */}
          <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <h3 className="font-semibold text-white text-base flex items-center gap-2">
                <ListPlus className="w-5 h-5 text-indigo-400" /> Pembagian Daftar HPP
              </h3>
              
              {/* Reset All Button */}
              <button
                type="button"
                onClick={() => {
                  if (confirm("Apakah Anda yakin ingin mengosongkan seluruh data HPP untuk input manual baru?")) {
                    setIngredients([]);
                  }
                }}
                className="text-xs text-rose-400 hover:text-rose-300 border border-rose-500/10 hover:border-rose-500/30 bg-rose-500/5 px-2.5 py-1 rounded-lg transition cursor-pointer"
              >
                Kosongkan Semua Bahan
              </button>
            </div>

            {/* Presets load bar */}
            <div className="bg-slate-950/40 border border-white/5 rounded-xl p-3 mb-6 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-3">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-300 block">Muat Preset Resep:</span>
                <span className="text-[10px] text-slate-500 mt-0.5 block">Pilih template resep dimsum atau saus spesial</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {RECIPE_PRESETS.map((preset, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      if (confirm(`Apakah Anda ingin memuat preset "${preset.name}"? Ini akan mengganti seluruh bahan baku aktif saat ini.`)) {
                        setIngredients(preset.ingredients);
                        setYieldCount(preset.yieldCount);
                      }
                    }}
                    className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Category Tabs */}
            <div className="flex flex-wrap border-b border-white/5 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab("bahan")}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                  activeTab === "bahan"
                    ? "border-indigo-500 text-white"
                    : "border-transparent text-slate-450 hover:text-slate-200"
                }`}
              >
                <Utensils className="w-4 h-4" />
                1. HPP Bahan Baku ({ingredients.filter(item => item.category === "bahan" || !item.category).length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("kemasan")}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                  activeTab === "kemasan"
                    ? "border-indigo-500 text-white"
                    : "border-transparent text-slate-450 hover:text-slate-200"
                }`}
              >
                <Package className="w-4 h-4" />
                2. HPP Kemasan ({ingredients.filter(item => item.category === "kemasan").length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("saos")}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition cursor-pointer ${
                  activeTab === "saos"
                    ? "border-indigo-500 text-white"
                    : "border-transparent text-slate-450 hover:text-slate-200"
                }`}
              >
                <Droplets className="w-4 h-4" />
                3. HPP Saos ({ingredients.filter(item => item.category === "saos").length})
              </button>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm text-slate-300">
                <thead>
                  <tr className="border-b border-white/5 text-slate-400 text-xs font-medium uppercase">
                    <th className="py-3 px-2">Nama Komponen</th>
                    <th className="py-3 px-2 text-right">Jumlah</th>
                    <th className="py-3 px-2">Satuan</th>
                    <th className="py-3 px-2 text-right">Harga Satuan (Rp)</th>
                    <th className="py-3 px-2 text-right">Total (Rp)</th>
                    <th className="py-3 px-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredIngredients.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition">
                      <td className="py-3 px-2 font-medium text-slate-100">{item.name}</td>
                      <td className="py-3 px-2 text-right font-mono">{item.quantity}</td>
                      <td className="py-3 px-2 text-slate-400 text-xs">{item.unit}</td>
                      <td className="py-3 px-2 text-right font-mono">{formatIDR(item.pricePerUnit)}</td>
                      <td className="py-3 px-2 text-right font-mono font-medium text-indigo-400">
                        {formatIDR(item.totalCost)}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <button
                          onClick={() => deleteIngredient(item.id)}
                          className="p-1 hover:text-rose-450 text-slate-500 rounded transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredIngredients.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500 text-xs leading-relaxed">
                        Belum ada item di kategori ini.<br />
                        Silakan masukkan rincian di formulir bawah ini.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Form Add Ingredient */}
            <div className="mt-6 pt-6 border-t border-white/5">
              <span className="block text-xs font-bold text-slate-300 mb-3">
                ➕ Tambah Item Baru ke Kategori {
                  activeTab === "bahan" ? "1. HPP Bahan Baku" :
                  activeTab === "kemasan" ? "2. HPP Kemasan" :
                  "3. HPP Saos"
                }:
              </span>
              <form onSubmit={addIngredient} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    required
                    placeholder={
                      activeTab === "bahan" ? "Contoh: Daging Ayam, Tepung Sagu..." :
                      activeTab === "kemasan" ? "Contoh: Box Mika, Sumpit, Plastik..." :
                      "Contoh: Mayones, Saus Cabe, Tobiko..."
                    }
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-200 animate-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="number"
                    required
                    min="0.1"
                    step="any"
                    placeholder="Qty"
                    value={newItemQty || ""}
                    onChange={(e) => setNewItemQty(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-right focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-200"
                  />
                </div>
                <div className="sm:col-span-2">
                  <select
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-450"
                  >
                    <option value="gram">gram</option>
                    <option value="kg">kg</option>
                    <option value="lembar">lembar</option>
                    <option value="butir">butir</option>
                    <option value="ml">ml</option>
                    <option value="pcs">pcs</option>
                    <option value="paket">paket</option>
                    <option value="pasang">pasang</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Harga per unit (Rp)"
                    value={newItemPrice || ""}
                    onChange={(e) => setNewItemPrice(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs text-right focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-200"
                  />
                </div>
                <div className="sm:col-span-1">
                  <button
                    type="submit"
                    className="w-full h-full bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl flex items-center justify-center transition shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Section: Operational & Parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
                <Percent className="w-4.5 h-4.5 text-indigo-400" /> Biaya Operasional / Resep
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Overhead Gas / Kukusan (Rp):</label>
                  <input
                    type="number"
                    value={overheadGas}
                    onChange={(e) => setOverheadGas(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Tenaga Kerja Pembuatan (Rp):</label>
                  <input
                    type="number"
                    value={overheadLabor}
                    onChange={(e) => setOverheadLabor(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
                <Save className="w-4.5 h-4.5 text-indigo-400" /> Hasil & Target Profit
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Hasil Produksi Dimsum (pcs):</label>
                  <input
                    type="number"
                    value={yieldCount}
                    onChange={(e) => setYieldCount(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Target Marjin Laba (%):</label>
                  <input
                    type="number"
                    value={markupPercent}
                    onChange={(e) => setMarkupPercent(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Results & Saving */}
        <div className="xl:col-span-4 space-y-6">
          <div className="bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col justify-between h-full min-h-[420px] shadow-lg">
            <div>
              <h3 className="font-bold text-white text-sm tracking-wide uppercase mb-6 pb-3 border-b border-white/5 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-indigo-400" /> Ringkasan Keuangan HPP
              </h3>

              <div className="space-y-4">
                {/* 3 HPP Division breakdown */}
                <div className="space-y-2.5 p-3 bg-slate-950/40 rounded-xl border border-white/5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-emerald-400" /> 1. HPP Bahan Baku
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-slate-200 block font-medium">{formatIDR(costBahan)}</span>
                      <span className="font-mono text-[10px] text-emerald-400 block">{formatIDR(hppBahanPerPiece)} / pcs</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2.5 border-t border-white/5">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-indigo-400" /> 2. HPP Kemasan
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-slate-200 block font-medium">{formatIDR(costKemasan)}</span>
                      <span className="font-mono text-[10px] text-indigo-400 block">{formatIDR(hppKemasanPerPiece)} / pcs</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2.5 border-t border-white/5">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-amber-400" /> 3. HPP Saos & Topping
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-slate-200 block font-medium">{formatIDR(costSaos)}</span>
                      <span className="font-mono text-[10px] text-amber-400 block">{formatIDR(hppSaosPerPiece)} / pcs</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2.5 border-t border-white/5">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      ⚡ Overhead Operasional
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-slate-200 block font-medium">{formatIDR(totalOverhead)}</span>
                      <span className="font-mono text-[10px] text-indigo-400 block">{formatIDR(hppOverheadPerPiece)} / pcs</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs pt-2 border-t border-white/5">
                  <span className="text-slate-400">Total Keseluruhan Modal</span>
                  <span className="font-mono font-bold text-slate-200">{formatIDR(totalCost)}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Porsi Hasil Produksi</span>
                  <span className="font-mono font-semibold text-indigo-400">{yieldCount} Pcs</span>
                </div>

                {/* Main Results Card */}
                <div className="bg-slate-950/80 border border-white/5 rounded-xl p-4 mt-6 space-y-4">
                  <div>
                    <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1">
                      Total HPP per Buah Dimsum
                    </span>
                    <span className="text-2xl font-bold font-mono text-indigo-400">
                      {formatIDR(hppPerPiece)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1">
                      Harga Jual yang Disarankan (+{markupPercent}%)
                    </span>
                    <span className="text-2xl font-bold font-mono text-amber-400">
                      {formatIDR(suggestedPrice)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/5 flex justify-between text-[11px]">
                    <span className="text-slate-400">Potensi Keuntungan/pcs:</span>
                    <span className="font-mono font-medium text-indigo-400">+{formatIDR(profitPerPiece)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 mt-6">
              <button
                onClick={handleSaveToSuite}
                className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/15 cursor-pointer"
              >
                <Save className="w-4.5 h-4.5" />
                Simpan Resep & Ekspor HPP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
