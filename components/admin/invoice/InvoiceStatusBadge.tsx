"use client"

interface Props {
  status: "LUNAS" | "BELUM_LUNAS"
  size?: "sm" | "md" | "lg"
}

export default function InvoiceStatusBadge({ status, size = "md" }: Props) {
  const isLunas = status === "LUNAS"
  const sizeClass =
    size === "sm" ? "text-xs px-2 py-0.5" :
    size === "lg" ? "text-base px-4 py-1.5 font-semibold" :
    "text-sm px-3 py-1"

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full ${sizeClass} ${
        isLunas
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isLunas ? "bg-green-500" : "bg-amber-500"}`} />
      {isLunas ? "Lunas" : "Belum Lunas"}
    </span>
  )
}
