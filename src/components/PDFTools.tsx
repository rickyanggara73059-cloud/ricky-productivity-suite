import React, { useState, useEffect } from "react";
import { File, Printer, RefreshCw, Plus, Trash2, Import, FileText, ChevronRight } from "lucide-react";

interface PDFItem {
  name: string;
  price: number;
  qty: number;
}

export default function PDFTools() {
  const [docType, setDocType] = useState<"invoice" | "pricelist" | "receipt">("invoice");
  
  // Doc general states
  const [customerName, setCustomerName] = useState("Ahmad Fauzi");
  const [docNumber, setDocNumber] = useState("INV/2026/007");
  const [docDate, setDocDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [businessName, setBusinessName] = useState("Dimsum Premium Ricky");
  const [businessAddress, setBusinessAddress] = useState("Jl. Mawar Raya No. 45, Jakarta Selatan");
  
  // Table Items
  const [items, setItems] = useState<PDFItem[]>([
    { name: "Dimsum Udang Premium", price: 2500, qty: 100 },
    { name: "Dimsum Ayam Fillet Sosis", price: 2000, qty: 150 },
    { name: "Saus Sambal Asam Manis (Paket)", price: 5000, qty: 2 },
  ]);

  // Form states to add item
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState(0);
  const [itemQty, setItemQty] = useState(1);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || itemPrice <= 0 || itemQty <= 0) return;
    setItems((prev) => [...prev, { name: itemName, price: itemPrice, qty: itemQty }]);
    setItemName("");
    setItemPrice(0);
    setItemQty(1);
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.1; // 10% tax representation
  const grandTotal = subtotal + tax;

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Import data from HPP/Pembukuan
  const handleImportHPP = () => {
    const localHPP = localStorage.getItem("ricky_dimsum_ingredients");
    if (localHPP) {
      const parsed = JSON.parse(localHPP);
      const imported: PDFItem[] = parsed.map((ing: any) => ({
        name: ing.name,
        price: Math.round(ing.pricePerUnit),
        qty: ing.quantity,
      }));
      setItems(imported);
      setDocType("pricelist");
      setCustomerName("Inventaris Resep Internal");
      setDocNumber("RECIPE-DIMS-01");
    } else {
      alert("Tidak ada resep Dimsum tersimpan untuk diimpor!");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="pdf-tools" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden print:hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <File className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <File className="w-3.5 h-3.5" /> Print-Ready Document Creator
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">📄 PDF Tools (Invoice & Receipt)</h2>
          <p className="text-slate-400 text-sm mt-1">
            Susun faktur katering, kwitansi pembayaran UMKM, atau daftar harga menu dimsum siap cetak. Gunakan tombol 'Cetak Dokumen' untuk langsung mengunduh format PDF berkualitas tinggi melalui driver printer sistem Anda.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 print:block">
        {/* Left Form: Doc Configuration */}
        <div className="xl:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 space-y-5 print:hidden h-fit shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white text-sm flex items-center gap-2">
              <FileText className="w-4.5 h-4.5 text-indigo-400" /> Konfigurasi Dokumen
            </h3>
            <button
              onClick={handleImportHPP}
              className="text-[10px] bg-slate-950 border border-white/5 hover:bg-slate-850 text-indigo-400 font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer"
            >
              <Import className="w-3 h-3" /> Impor Resep HPP
            </button>
          </div>

          {/* Doc Type Selector */}
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Tipe Dokumen:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setDocType("invoice")}
                className={`py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
                  docType === "invoice"
                    ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                    : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                Faktur / Invoice
              </button>
              <button
                onClick={() => setDocType("receipt")}
                className={`py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
                  docType === "receipt"
                    ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                    : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                Kwitansi Toko
              </button>
              <button
                onClick={() => setDocType("pricelist")}
                className={`py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
                  docType === "pricelist"
                    ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                    : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                Daftar Harga Menu
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Nama Toko/Bisnis:</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Nomor Dokumen:</label>
                <input
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-xs mb-1">Alamat Bisnis:</label>
              <input
                type="text"
                value={businessAddress}
                onChange={(e) => setBusinessAddress(e.target.value)}
                className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 text-xs mb-1">
                  {docType === "pricelist" ? "Kategori Menu:" : "Nama Pelanggan:"}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Tanggal Terbit:</label>
                <input
                  type="date"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Add Item Form */}
          <div className="pt-4 border-t border-white/5">
            <span className="block text-white text-xs font-semibold mb-2.5">Tambah Rincian Item:</span>
            <form onSubmit={addItem} className="grid grid-cols-12 gap-2">
              <div className="col-span-6">
                <input
                  type="text"
                  required
                  placeholder="Nama item..."
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="col-span-3">
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="Harga"
                  value={itemPrice || ""}
                  onChange={(e) => setItemPrice(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-2.5 py-1.5 text-xs text-right font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="col-span-2">
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="Qty"
                  value={itemQty || ""}
                  onChange={(e) => setItemQty(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl px-2.5 py-1.5 text-xs text-right font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div className="col-span-1">
                <button
                  type="submit"
                  className="w-full h-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl flex items-center justify-center transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          <div className="pt-2">
            <button
              onClick={handlePrint}
              className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Cetak Dokumen / Simpan PDF
            </button>
          </div>
        </div>

        {/* Right Preview Zone */}
        <div className="xl:col-span-7 bg-white text-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-100 max-w-[800px] mx-auto print:shadow-none print:border-none print:p-0 print:m-0 print:max-w-full print:w-full flex flex-col justify-between h-[650px] overflow-y-auto">
          <div>
            {/* Template Header */}
            <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-6">
              <div>
                <h1 className="text-xl font-extrabold text-indigo-600 tracking-tight uppercase">
                  {businessName}
                </h1>
                <p className="text-[11px] text-slate-500 font-medium mt-1">{businessAddress}</p>
              </div>

              <div className="text-right">
                <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-sans">
                  {docType === "invoice" ? "Invoice" : docType === "receipt" ? "Receipt" : "Daftar Menu"}
                </span>
                <p className="text-xs font-mono font-bold text-slate-800 mt-2.5">{docNumber}</p>
              </div>
            </div>

            {/* General Info */}
            <div className="grid grid-cols-2 gap-4 text-xs text-slate-600 mb-6 font-sans">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Diterbitkan Untuk:</span>
                <span className="font-bold text-slate-800 block mt-1">{customerName}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tanggal Dokumen:</span>
                <span className="font-mono font-bold text-slate-800 block mt-1">{docDate}</span>
              </div>
            </div>

            {/* Item Table */}
            <table className="w-full text-left text-xs mb-8 font-sans">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  <th className="pb-2.5">Deskripsi Item</th>
                  <th className="pb-2.5 text-right">Harga Satuan</th>
                  <th className="pb-2.5 text-right">Kuantitas</th>
                  <th className="pb-2.5 text-right">Jumlah</th>
                  <th className="pb-2.5 print:hidden"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-slate-400 font-medium">
                      Belum ada rincian item belanja.
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-3 font-semibold text-slate-800">{item.name}</td>
                      <td className="py-3 text-right font-mono">{formatIDR(item.price)}</td>
                      <td className="py-3 text-right font-mono">{item.qty}</td>
                      <td className="py-3 text-right font-mono font-bold text-slate-800">
                        {formatIDR(item.price * item.qty)}
                      </td>
                      <td className="py-3 text-right print:hidden">
                        <button
                          onClick={() => removeItem(idx)}
                          className="p-1 text-slate-300 hover:text-rose-500 rounded transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Totals & Footer */}
          <div className="font-sans">
            <div className="border-t border-slate-200 pt-5 flex justify-end">
              <div className="w-64 space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Layanan/Pajak (10%)</span>
                  <span className="font-mono">{formatIDR(tax)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2.5 text-sm font-extrabold text-slate-800">
                  <span>Grand Total</span>
                  <span className="font-mono text-indigo-600">{formatIDR(grandTotal)}</span>
                </div>
              </div>
            </div>

            {/* Custom print CSS block */}
            <style dangerouslySetInnerHTML={{ __html: `
              @media print {
                body {
                  background: white !important;
                  color: black !important;
                }
                #root {
                  display: block !important;
                }
                /* Hide everything except the print zone */
                body > *:not(#root) {
                  display: none !important;
                }
                #root > *:not(#pdf-tools) {
                  display: none !important;
                }
                #pdf-tools > div:first-child {
                  display: none !important;
                }
                #pdf-tools .print\\:hidden {
                  display: none !important;
                }
                #pdf-tools .print\\:block {
                  display: block !important;
                  max-width: 100% !important;
                  width: 100% !important;
                  border: none !important;
                  box-shadow: none !important;
                  padding: 0 !important;
                  margin: 0 !important;
                }
              }
            ` }} />

            <div className="mt-8 border-t border-slate-100 pt-6 flex justify-between items-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
              <span>Terima kasih atas kerja samanya</span>
              <span>Dikelola melalui Ricky Tools Suite</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
