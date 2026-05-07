"use client";

import { useRef, useState, DragEvent } from "react";
import Image from "next/image";

interface Props {
  value: string; // current image URL
  onChange: (url: string) => void;
}

interface ProcessedInfo {
  originalSize: number;
  finalSize: number;
  width: number;
  height: number;
}

const MAX_WIDTH = 1280;
const WEBP_QUALITY = 0.85;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

async function processImage(file: File): Promise<{ blob: Blob; info: ProcessedInfo }> {
  const originalSize = file.size;

  const bitmap = await createImageBitmap(file);
  let { width, height } = bitmap;

  if (width > MAX_WIDTH) {
    height = Math.round((height * MAX_WIDTH) / width);
    width = MAX_WIDTH;
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Canvas toBlob failed"))),
      "image/webp",
      WEBP_QUALITY
    )
  );

  return { blob, info: { originalSize, finalSize: blob.size, width, height } };
}

export default function ImageUploader({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [info, setInfo] = useState<ProcessedInfo | null>(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar.");
      return;
    }
    setError("");
    setUploading(true);

    try {
      const { blob, info } = await processImage(file);
      setInfo(info);

      const fd = new FormData();
      fd.append("file", new File([blob], "cover.webp", { type: "image/webp" }));

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Upload gagal."); return; }
      onChange(data.url);
    } catch {
      setError("Gagal memproses gambar.");
    } finally {
      setUploading(false);
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function handleRemove() {
    onChange("");
    setInfo(null);
    setError("");
  }

  const compressed = info ? info.originalSize > info.finalSize : false;

  return (
    <div>
      {value ? (
        <div className="space-y-2">
          {/* Preview */}
          <div className="relative rounded-lg overflow-hidden aspect-video bg-gray-100">
            <Image src={value} alt="Cover" fill className="object-cover" />
          </div>

          {/* Size info */}
          {info && (
            <div className="text-xs text-gray-400 space-y-0.5">
              <p>{info.width} × {info.height}px</p>
              {compressed && (
                <p className="text-green-600">
                  {formatBytes(info.originalSize)} → <span className="font-medium">{formatBytes(info.finalSize)}</span>
                </p>
              )}
            </div>
          )}

          {/* Change / Remove */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="flex-1 text-xs px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 transition"
            >
              Ganti Gambar
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-1.5 text-gray-400 hover:text-red-500 border border-gray-300 rounded-lg transition"
              title="Hapus gambar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        /* Drop zone */
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`relative cursor-pointer rounded-lg border-2 border-dashed transition aspect-video flex flex-col items-center justify-center gap-2 ${
            dragOver
              ? "border-[#2d6a4f] bg-green-50"
              : "border-gray-300 hover:border-gray-400 bg-gray-50"
          }`}
        >
          {uploading ? (
            <>
              <div className="w-6 h-6 border-2 border-[#2d6a4f] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-gray-500">Memproses...</p>
            </>
          ) : (
            <>
              <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-xs text-gray-400 text-center px-2">
                Klik atau drag gambar ke sini<br />
                <span className="text-gray-300">JPG, PNG, WebP — otomatis dikompresi ke WebP</span>
              </p>
            </>
          )}
        </div>
      )}

      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleInputChange}
      />
    </div>
  );
}
