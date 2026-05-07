"use client";

import { useEffect, useRef, useState } from "react";

interface Category {
  id: number;
  name: string;
}

interface Props {
  selected: Category[];
  onChange: (categories: Category[]) => void;
}

export default function CategoryPicker({ selected, onChange }: Props) {
  const [all, setAll] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/admin/kategori")
      .then((r) => r.json())
      .then(setAll);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setShowCreate(false);
        setNewName("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedIds = new Set(selected.map((c) => c.id));

  function toggle(cat: Category) {
    if (selectedIds.has(cat.id)) {
      onChange(selected.filter((c) => c.id !== cat.id));
    } else {
      onChange([...selected, cat]);
    }
  }

  function remove(id: number) {
    onChange(selected.filter((c) => c.id !== id));
  }

  async function handleCreate() {
    const name = newName.trim();
    if (!name) return;
    setCreating(true);
    const res = await fetch("/api/admin/kategori", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const cat: Category = await res.json();
    setAll((prev) => [...prev.filter((c) => c.id !== cat.id), cat].sort((a, b) => a.name.localeCompare(b.name)));
    if (!selectedIds.has(cat.id)) onChange([...selected, cat]);
    setNewName("");
    setShowCreate(false);
    setCreating(false);
  }

  const unselected = all.filter((c) => !selectedIds.has(c.id));

  return (
    <div ref={ref} className="relative">
      {/* Selected tags */}
      <div className="flex flex-wrap gap-1.5 mb-2">
        {selected.map((cat) => (
          <span
            key={cat.id}
            className="inline-flex items-center gap-1 text-xs bg-[#2d6a4f]/10 text-[#2d6a4f] font-medium px-2.5 py-1 rounded-full"
          >
            {cat.name}
            <button
              type="button"
              onClick={() => remove(cat.id)}
              className="hover:text-red-500 transition leading-none"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-500 hover:border-gray-400 transition bg-white"
      >
        <span>{selected.length === 0 ? "Pilih kategori..." : `${selected.length} dipilih`}</span>
        <svg className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {/* Existing categories */}
          <div className="max-h-48 overflow-y-auto">
            {all.length === 0 && (
              <p className="px-4 py-3 text-xs text-gray-400">Belum ada kategori.</p>
            )}
            {all.map((cat) => {
              const checked = selectedIds.has(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggle(cat)}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition"
                >
                  <span className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition ${checked ? "bg-[#2d6a4f] border-[#2d6a4f]" : "border-gray-300"}`}>
                    {checked && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className={checked ? "font-medium text-gray-900" : "text-gray-700"}>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Add new */}
          <div className="border-t border-gray-100 p-2">
            {!showCreate ? (
              <button
                type="button"
                onClick={() => setShowCreate(true)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#2d6a4f] font-medium hover:bg-green-50 rounded-lg transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Tambah kategori baru
              </button>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleCreate(); } }}
                  placeholder="Nama kategori..."
                  className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={handleCreate}
                  disabled={creating || !newName.trim()}
                  className="px-3 py-1.5 bg-[#2d6a4f] text-white text-sm rounded-lg hover:bg-[#245a42] transition disabled:opacity-50"
                >
                  {creating ? "..." : "Tambah"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
