"use client"

interface Props {
  status: "LUNAS" | "BELUM_LUNAS" | "DIBATALKAN"
  size?: "sm" | "md" | "lg"
}

export default function InvoiceStatusBadge({ status, size = "md" }: Props) {
  const sizeClass =
    size === "sm" ? "text-xs px-2 py-0.5" :
    size === "lg" ? "text-base px-4 py-1.5 font-semibold" :
    "text-sm px-3 py-1"

  const colorClass =
    status === "LUNAS"      ? "bg-green-100 text-green-700" :
    status === "DIBATALKAN" ? "bg-gray-100 text-gray-500" :
                              "bg-amber-100 text-amber-700"
  const dotClass =
    status === "LUNAS"      ? "bg-green-500" :
    status === "DIBATALKAN" ? "bg-gray-400" :
                              "bg-amber-500"
  const label =
    status === "LUNAS"      ? "Lunas" :
    status === "DIBATALKAN" ? "Dibatalkan" :
                              "Belum Lunas"

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full ${sizeClass} ${colorClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
      {label}
    </span>
  )
}
