import React, { useState, useRef } from "react";
import { Image, Upload, Settings, Download, RefreshCw, Check, AlertCircle, FileImage } from "lucide-react";

export default function ImageConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [imageSize, setImageSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [originalFileSize, setOriginalFileSize] = useState<number>(0);

  // Conversion Settings
  const [targetFormat, setTargetFormat] = useState<"png" | "jpeg" | "webp">("jpeg");
  const [quality, setQuality] = useState<number>(0.85);
  const [targetWidth, setTargetWidth] = useState<number>(0);
  const [targetHeight, setTargetHeight] = useState<number>(0);
  const [maintainAspectRatio, setMaintainAspectRatio] = useState<boolean>(true);

  // Processing States
  const [processing, setProcessing] = useState<boolean>(false);
  const [convertedUrl, setConvertedUrl] = useState<string>("");
  const [convertedSize, setConvertedSize] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    initFile(file);
  };

  const initFile = (file: File) => {
    setSelectedFile(file);
    setOriginalFileSize(file.size);
    setConvertedUrl("");
    setConvertedSize(0);
    setErrorMsg("");

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    // Read image dimensions
    const img = new window.Image();
    img.onload = () => {
      setImageSize({ width: img.width, height: img.height });
      setTargetWidth(img.width);
      setTargetHeight(img.height);
    };
    img.src = url;
  };

  // Adjust aspect ratio if checked
  const handleWidthChange = (val: number) => {
    setTargetWidth(val);
    if (maintainAspectRatio && imageSize.width > 0) {
      const ratio = imageSize.height / imageSize.width;
      setTargetHeight(Math.round(val * ratio));
    }
  };

  const handleHeightChange = (val: number) => {
    setTargetHeight(val);
    if (maintainAspectRatio && imageSize.height > 0) {
      const ratio = imageSize.width / imageSize.height;
      setTargetWidth(Math.round(val * ratio));
    }
  };

  const handleConvert = () => {
    if (!selectedFile || !previewUrl) {
      setErrorMsg("Pilih gambar terlebih dahulu.");
      return;
    }

    setProcessing(true);
    setErrorMsg("");

    const img = new window.Image();
    img.onload = () => {
      try {
        const canvas = canvasRef.current;
        if (!canvas) {
          setErrorMsg("Gagal menginisialisasi canvas pemrosesan.");
          setProcessing(false);
          return;
        }

        // Set dimensions
        canvas.width = targetWidth || img.width;
        canvas.height = targetHeight || img.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          setErrorMsg("Gagal mengaktifkan konteks 2D canvas.");
          setProcessing(false);
          return;
        }

        // Draw image with new dimensions
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert format
        let mimeType = "image/jpeg";
        if (targetFormat === "png") mimeType = "image/png";
        else if (targetFormat === "webp") mimeType = "image/webp";

        // Get Data URL
        const dataUrl = canvas.toDataURL(mimeType, quality);
        setConvertedUrl(dataUrl);

        // Calculate approximate size
        const head = `data:${mimeType};base64,`;
        const sizeInBytes = Math.round((dataUrl.length - head.length) * 3 / 4);
        setConvertedSize(sizeInBytes);
      } catch (err: any) {
        console.error(err);
        setErrorMsg("Kesalahan saat mengonversi berkas: " + err.message);
      } finally {
        setProcessing(false);
      }
    };
    img.onerror = () => {
      setErrorMsg("Gagal membaca gambar asli.");
      setProcessing(false);
    };
    img.src = previewUrl;
  };

  const handleDownload = () => {
    if (!convertedUrl) return;
    const a = document.createElement("a");
    a.href = convertedUrl;
    
    const origName = selectedFile?.name.split(".").slice(0, -1).join(".") || "converted_img";
    a.download = `${origName}_ricky_tools.${targetFormat}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div id="image-converter" className="space-y-6">
      {/* Banner */}
      <div className="bg-[#16181d] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10">
          <Image className="w-64 h-64 text-indigo-500" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold mb-3">
            <Image className="w-3.5 h-3.5" /> High-Speed Client Processor
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">🖼️ Image Converter</h2>
          <p className="text-slate-400 text-sm mt-1">
            Konversi, kompres, dan ubah ukuran gambar secara instan langsung di peramban Anda. Format yang didukung: PNG, JPEG, dan WEBP dengan jaminan privasi penuh (gambar tidak diunggah ke server mana pun).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Upload & Preview */}
        <div className="lg:col-span-7 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] shadow-lg">
          <h3 className="font-semibold text-white text-sm mb-4 flex items-center gap-2">
            <Upload className="w-4.5 h-4.5 text-indigo-400" /> Unggah & Pratinjau Gambar
          </h3>

          <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-xl p-4 bg-slate-950/40 relative overflow-hidden">
            {previewUrl ? (
              <div className="w-full h-full flex flex-col justify-between items-center">
                <div className="flex-1 flex items-center justify-center max-h-[300px]">
                  <img
                    src={previewUrl}
                    alt="Pratinjau"
                    className="max-w-full max-h-[260px] object-contain rounded-lg border border-white/5 shadow-md"
                  />
                </div>

                <div className="w-full bg-slate-950 border border-white/5 rounded-xl p-3 flex justify-between items-center text-xs text-slate-400">
                  <div className="truncate pr-4">
                    <span className="font-semibold text-slate-300 block truncate">{selectedFile?.name}</span>
                    <span className="text-[10px] mt-0.5 block font-mono text-slate-500">
                      Dimensi: {imageSize.width} x {imageSize.height} px • Ukuran: {formatSize(originalFileSize)}
                    </span>
                  </div>
                  <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-2.5 py-1.5 rounded-lg border border-white/5 transition flex-shrink-0">
                    Ganti
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  </label>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center text-center p-6 h-full w-full">
                <FileImage className="w-12 h-12 text-slate-600 mb-3" />
                <span className="text-slate-300 text-sm font-semibold">Tarik gambar Anda kemari</span>
                <span className="text-slate-500 text-xs mt-1">atau klik untuk memilih berkas dari komputer</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              </label>
            )}
          </div>
        </div>

        {/* Right Side: Converter Controls */}
        <div className="lg:col-span-5 bg-[#1e2128] border border-white/10 rounded-2xl p-6 flex flex-col h-[520px] justify-between shadow-lg">
          <div className="space-y-4 overflow-y-auto pr-1">
            <h3 className="font-semibold text-white text-sm flex items-center gap-2 pb-3 border-b border-white/5">
              <Settings className="w-4.5 h-4.5 text-indigo-400" /> Pengaturan Konversi
            </h3>

            {/* Target Format */}
            <div>
              <label className="block text-slate-400 text-xs mb-1.5 font-medium">Format Output Target:</label>
              <div className="grid grid-cols-3 gap-2">
                {(["jpeg", "png", "webp"] as const).map((format) => (
                  <button
                    key={format}
                    type="button"
                    onClick={() => setTargetFormat(format)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold uppercase transition cursor-pointer ${
                      targetFormat === format
                        ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-400"
                        : "bg-slate-950 border-white/5 text-slate-400 hover:border-white/10"
                    }`}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Slider (for jpeg and webp) */}
            {targetFormat !== "png" && (
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">Kualitas Kompresi:</span>
                  <span className="font-mono text-indigo-400 font-semibold">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={quality}
                  onChange={(e) => setQuality(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            )}

            {/* Resizing */}
            <div className="space-y-2">
              <span className="block text-slate-400 text-xs font-medium">Dimensi (Pixel):</span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Lebar (Width):</label>
                  <input
                    type="number"
                    value={targetWidth || ""}
                    onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                    disabled={!selectedFile}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">Tinggi (Height):</label>
                  <input
                    type="number"
                    value={targetHeight || ""}
                    onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                    disabled={!selectedFile}
                    className="w-full bg-slate-950 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={maintainAspectRatio}
                  onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                  disabled={!selectedFile}
                  className="rounded border-white/10 bg-slate-950 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-900 w-3.5 h-3.5 cursor-pointer"
                />
                <span className="text-[11px] text-slate-400 font-medium">Pertahankan Rasio Gambar (Aspect Ratio)</span>
              </label>
            </div>

            {/* Hidden canvas for operations */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Error Message */}
            {errorMsg && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs p-3 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Action Zone */}
          <div className="pt-4 border-t border-white/5">
            {convertedUrl ? (
              <div className="space-y-3">
                <div className="bg-slate-950 border border-white/5 rounded-xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Hasil Konversi</span>
                    <span className="text-xs font-semibold text-slate-200 block mt-0.5 font-mono">{targetFormat.toUpperCase()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Ukuran Baru</span>
                    <span className="text-xs font-bold font-mono text-indigo-455 block mt-0.5">{formatSize(convertedSize)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={handleConvert}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" /> Ulangi
                  </button>
                  <button
                    onClick={handleDownload}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-600/10 cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> Unduh Gambar
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConvert}
                disabled={!selectedFile || processing}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer text-white shadow-lg shadow-indigo-600/10"
              >
                {processing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Sedang Memproses...
                  </>
                ) : (
                  <>
                    <Settings className="w-4 h-4" /> Konversi & Optimalkan
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
