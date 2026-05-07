"use client"

import { calcSubtotal, formatRupiah } from "@/lib/invoice"

export interface ItemRowData {
  id: number        // local temp id (not DB id)
  description: string
  quantity: number
  price: number
  discount: number
}

interface Props {
  item: ItemRowData
  index: number
  onChange: (index: number, field: keyof ItemRowData, value: string | number) => void
  onRemove: (index: number) => void
  products: { id: number; name: string; price: number }[]
}

export default function InvoiceItemRow({ item, index, onChange, onRemove, products }: Props) {
  const subtotal = calcSubtotal(item.quantity, item.price, item.discount)

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
      {/* No */}
      <td className="py-2 px-3 text-sm text-gray-500 w-8">{index + 1}</td>

      {/* Deskripsi */}
      <td className="py-2 px-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={item.description}
            onChange={(e) => onChange(index, "description", e.target.value)}
            placeholder="Deskripsi layanan..."
            className="flex-1 text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
          />
          {products.length > 0 && (
            <select
              onChange={(e) => {
                const p = products.find((pr) => pr.id === parseInt(e.target.value, 10))
                if (p) {
                  onChange(index, "description", p.name)
                  onChange(index, "price", p.price)
                }
                e.target.value = ""
              }}
              defaultValue=""
              className="text-xs border border-gray-200 rounded-lg px-1.5 py-1.5 text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 bg-white"
            >
              <option value="" disabled>Produk</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          )}
        </div>
      </td>

      {/* Qty */}
      <td className="py-2 px-2 w-20">
        <input
          type="number"
          min={1}
          value={item.quantity}
          onChange={(e) => onChange(index, "quantity", parseInt(e.target.value, 10) || 1)}
          className="w-full text-sm text-center border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
        />
      </td>

      {/* Harga */}
      <td className="py-2 px-2 w-36">
        <input
          type="number"
          min={0}
          step={1000}
          value={item.price}
          onChange={(e) => onChange(index, "price", parseFloat(e.target.value) || 0)}
          className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
        />
      </td>

      {/* Diskon % */}
      <td className="py-2 px-2 w-20">
        <div className="relative">
          <input
            type="number"
            min={0}
            max={100}
            step={5}
            value={item.discount}
            onChange={(e) => onChange(index, "discount", parseFloat(e.target.value) || 0)}
            className="w-full text-sm text-center border border-gray-200 rounded-lg px-2 py-1.5 pr-5 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">%</span>
        </div>
      </td>

      {/* Subtotal */}
      <td className="py-2 px-3 text-sm text-right font-medium text-gray-700 w-36">
        {formatRupiah(subtotal)}
      </td>

      {/* Hapus */}
      <td className="py-2 px-2 w-10">
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-gray-300 hover:text-red-500 transition-colors"
          title="Hapus baris"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </td>
    </tr>
  )
}
