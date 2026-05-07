// @react-pdf/renderer — server-safe (no "use client")
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Font,
} from "@react-pdf/renderer"
import { calcSubtotal, calcTotal, formatRupiah } from "@/lib/invoice"
import type { InvoicePreviewData } from "./InvoicePreview"

Font.registerHyphenationCallback((word) => [word])

const GREEN = "#16a34a"
const GRAY = "#6b7280"
const LIGHT_GRAY = "#f3f4f6"
const DARK = "#111827"

const s = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 10, color: DARK, backgroundColor: "#fff" },
  // ── Header ─────────────────────────────────────────────
  header: {
    backgroundColor: "#15803d",
    paddingHorizontal: 36,
    paddingVertical: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  logo: { width: 130, height: 34 },
  addrLine: { fontSize: 8, color: "#bbf7d0", marginTop: 3 },
  invLabel: { fontSize: 7, color: "#bbf7d0", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 },
  invNumber: { fontFamily: "Helvetica-Bold", fontSize: 13, color: "#fff" },
  // ── Body ───────────────────────────────────────────────
  body: { paddingHorizontal: 36, paddingTop: 24, paddingBottom: 60 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  infoLabel: { fontSize: 7, color: GRAY, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 3 },
  infoValue: { fontFamily: "Helvetica-Bold", fontSize: 11, color: DARK },
  // ── Table ──────────────────────────────────────────────
  tHead: { flexDirection: "row", borderBottomWidth: 2, borderBottomColor: "#e5e7eb", paddingBottom: 5, marginBottom: 2 },
  tRow: { flexDirection: "row", paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: LIGHT_GRAY },
  tRowAlt: { backgroundColor: "#f9fafb" },
  thText: { fontFamily: "Helvetica-Bold", fontSize: 7, color: GRAY, textTransform: "uppercase" },
  tCell: { fontSize: 9 },
  cNo:    { width: "5%" },
  cDesc:  { width: "42%" },
  cQty:   { width: "8%",  textAlign: "center" },
  cPrice: { width: "18%", textAlign: "right" },
  cDisc:  { width: "12%", textAlign: "center" },
  cSub:   { width: "15%", textAlign: "right" },
  // ── Total + Status ─────────────────────────────────────
  totalBlock: { flexDirection: "row", justifyContent: "flex-end", marginTop: 14 },
  totalBox: {
    backgroundColor: "#f0fdf4", borderRadius: 6,
    paddingHorizontal: 20, paddingVertical: 12, alignItems: "flex-end", minWidth: 200,
  },
  totalLabel: { fontSize: 7, color: GRAY, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 },
  totalValue: { fontFamily: "Helvetica-Bold", fontSize: 18, color: GREEN, marginBottom: 8 },
  badgeLunas:     { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: "#16a34a" },
  badgeBelumLunas:{ paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: "#f59e0b" },
  badgeText:      { fontFamily: "Helvetica-Bold", fontSize: 9, color: "#fff" },
  // ── Payment ────────────────────────────────────────────
  payBox: {
    marginTop: 16, padding: 14,
    backgroundColor: "#f0fdf4", borderRadius: 6, borderWidth: 1, borderColor: "#dcfce7",
  },
  payLabel: { fontFamily: "Helvetica-Bold", fontSize: 7, color: GRAY, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 },
  payRow: { flexDirection: "row", marginBottom: 4 },
  payKey: { fontSize: 9, color: GRAY, width: 90 },
  payVal: { fontFamily: "Helvetica-Bold", fontSize: 9, color: DARK },
  // ── Notes ──────────────────────────────────────────────
  notesBox: { marginTop: 12, padding: 14, backgroundColor: LIGHT_GRAY, borderRadius: 6 },
  notesLabel: { fontFamily: "Helvetica-Bold", fontSize: 7, color: GRAY, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 },
  notesText: { fontSize: 9, color: GRAY, lineHeight: 1.5 },
  // ── Footer ─────────────────────────────────────────────
  footer: {
    position: "absolute", bottom: 20, left: 36, right: 36,
    textAlign: "center", fontSize: 7, color: "#d1d5db",
    borderTopWidth: 1, borderTopColor: "#e5e7eb", paddingTop: 8,
  },
})

function fmtDate(iso: string) {
  const d = new Date(iso)
  const months = ["Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"]
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
}

interface Props {
  invoice: InvoicePreviewData
  logoUrl: string
}

export default function InvoicePDF({ invoice, logoUrl }: Props) {
  const total = calcTotal(invoice.items)
  const isLunas = invoice.paymentStatus === "LUNAS"

  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* ── Header ── */}
        <View style={s.header}>
          <View>
            <Image src={logoUrl} style={s.logo} />
            <Text style={s.addrLine}>Jl. Bukit Pelangi KM 2, Gn. Geulis, Sukaraja, Bogor</Text>
            <Text style={s.addrLine}>WA: 0816-677-225  •  rshsatubumi@gmail.com</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={s.invLabel}>Invoice</Text>
            <Text style={s.invNumber}>{invoice.invoiceNumber}</Text>
          </View>
        </View>

        {/* ── Body ── */}
        <View style={s.body}>

          {/* Info */}
          <View style={s.infoRow}>
            <View>
              <Text style={s.infoLabel}>Tagihan Kepada</Text>
              <Text style={s.infoValue}>{invoice.clientName}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={s.infoLabel}>Tanggal Invoice</Text>
              <Text style={s.infoValue}>{fmtDate(invoice.invoiceDate)}</Text>
            </View>
          </View>

          {/* Table header */}
          <View style={s.tHead}>
            <Text style={[s.thText, s.cNo]}>#</Text>
            <Text style={[s.thText, s.cDesc]}>Deskripsi</Text>
            <Text style={[s.thText, s.cQty]}>Qty</Text>
            <Text style={[s.thText, s.cPrice]}>Harga</Text>
            <Text style={[s.thText, s.cDisc]}>Diskon</Text>
            <Text style={[s.thText, s.cSub]}>Subtotal</Text>
          </View>

          {/* Rows */}
          {invoice.items.map((item, i) => {
            const sub = calcSubtotal(item.quantity, item.price, item.discount)
            return (
              <View key={item.id} style={[s.tRow, i % 2 === 1 ? s.tRowAlt : {}]}>
                <Text style={[s.tCell, s.cNo,    { color: GRAY }]}>{i + 1}</Text>
                <Text style={[s.tCell, s.cDesc]}>{item.description}</Text>
                <Text style={[s.tCell, s.cQty,   { color: GRAY }]}>{item.quantity}</Text>
                <Text style={[s.tCell, s.cPrice,  { color: GRAY }]}>{formatRupiah(item.price)}</Text>
                <Text style={[s.tCell, s.cDisc,   { color: GRAY }]}>
                  {item.discount > 0 ? `${item.discount}%` : "—"}
                </Text>
                <Text style={[s.tCell, s.cSub, { fontFamily: "Helvetica-Bold" }]}>
                  {formatRupiah(sub)}
                </Text>
              </View>
            )
          })}

          {/* Total + Status */}
          <View style={s.totalBlock}>
            <View style={s.totalBox}>
              <Text style={s.totalLabel}>Total Tagihan</Text>
              <Text style={s.totalValue}>{formatRupiah(total)}</Text>
              <View style={isLunas ? s.badgeLunas : s.badgeBelumLunas}>
                <Text style={s.badgeText}>{isLunas ? "LUNAS" : "BELUM LUNAS"}</Text>
              </View>
            </View>
          </View>

          {/* Payment info */}
          {invoice.paymentDetail && (
            <View style={s.payBox}>
              <Text style={s.payLabel}>Informasi Pembayaran</Text>
              <View style={s.payRow}>
                <Text style={s.payKey}>Bank</Text>
                <Text style={s.payVal}>{invoice.paymentDetail.bankName}</Text>
              </View>
              <View style={s.payRow}>
                <Text style={s.payKey}>No. Rekening</Text>
                <Text style={s.payVal}>{invoice.paymentDetail.accountNumber}</Text>
              </View>
              <View style={s.payRow}>
                <Text style={s.payKey}>Atas Nama</Text>
                <Text style={s.payVal}>{invoice.paymentDetail.accountName}</Text>
              </View>
            </View>
          )}

          {/* Notes */}
          {invoice.notes && (
            <View style={s.notesBox}>
              <Text style={s.notesLabel}>Catatan</Text>
              <Text style={s.notesText}>{invoice.notes}</Text>
            </View>
          )}
        </View>

        {/* ── Footer ── */}
        <Text style={s.footer}>
          Terima kasih atas kepercayaan Anda  •  Rumah Sehat Holistik Satu Bumi  •  rshsatubumi@gmail.com
        </Text>

      </Page>
    </Document>
  )
}
