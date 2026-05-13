import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { articles } from "../lib/articles";

const prisma = new PrismaClient();

function contentArrayToHtml(content: string[]): string {
  const lines: string[] = [];
  let inList = false;

  for (const line of content) {
    if (line.startsWith("## ")) {
      if (inList) { lines.push("</ul>"); inList = false; }
      lines.push(`<h2>${line.slice(3)}</h2>`);
    } else if (line.startsWith("### ")) {
      if (inList) { lines.push("</ul>"); inList = false; }
      lines.push(`<h3>${line.slice(4)}</h3>`);
    } else if (line.startsWith("- ")) {
      if (!inList) { lines.push("<ul>"); inList = true; }
      lines.push(`<li>${line.slice(2)}</li>`);
    } else {
      if (inList) { lines.push("</ul>"); inList = false; }
      lines.push(`<p>${line}</p>`);
    }
  }

  if (inList) lines.push("</ul>");
  return lines.join("\n");
}

async function main() {
  console.log("Seeding database...");

  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", password: hashedPassword, name: "Administrator", role: "ADMIN" },
  });
  console.log(`✓ User admin (id: ${admin.id})`);

  // Collect all unique category names from source data
  const allCategoryNames = [...new Set(articles.flatMap((a) => a.categories))];
  for (const name of allCategoryNames) {
    await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  }
  console.log(`✓ ${allCategoryNames.length} kategori`);

  // Seed articles with full content from lib/articles.ts
  for (const article of articles) {
    const categories = await prisma.category.findMany({
      where: { name: { in: article.categories } },
    });

    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        content: contentArrayToHtml(article.content),
        status: "PUBLISHED",
        authorId: admin.id,
        categories: { connect: categories.map((c) => ({ id: c.id })) },
        publishedAt: new Date(article.dateISO),
        createdAt: new Date(article.dateISO),
      },
    });
    console.log(`✓ ${article.title.slice(0, 55)}...`);
  }

  // ── Invoice seed data ────────────────────────────────────
  // Default payment detail
  const existingPD = await prisma.paymentDetail.findFirst();
  if (!existingPD) {
    await prisma.paymentDetail.create({
      data: {
        bankName: "BCA",
        accountNumber: "5050096370",
        accountName: "Siti Rohmah",
        isDefault: true,
      },
    });
    console.log("✓ PaymentDetail (BCA default)");
  }

  // Default invoice products
  const productCount = await prisma.invoiceProduct.count();
  if (productCount === 0) {
    await prisma.invoiceProduct.createMany({
      data: [
        { name: "Sehat Dalam Sekejap", description: "Program kesehatan cepat dan efektif", price: 300000, category: "Konsultasi" },
        { name: "Quantum Scan", description: "Pemeriksaan kesehatan dengan teknologi quantum", price: 180000, category: "Pemeriksaan" },
        { name: "Program 7 Hari Menuju Sehat Raga & Jiwa", description: "Program holistik 7 hari untuk kesehatan optimal", price: 6300000, category: "Program" },
        { name: "Divya Sparsh", description: "Terapi sentuhan energi penyembuhan", price: 250000, category: "Terapi" },
        { name: "Terapi Holistik", description: "Terapi kesehatan secara menyeluruh", price: 350000, category: "Terapi" },
        { name: "Konsultasi Kesehatan", description: "Konsultasi langsung dengan ahli kesehatan", price: 250000, category: "Konsultasi" },
      ],
    });
    console.log("✓ InvoiceProduct (6 produk)");
  }

  // ── Site Settings ────────────────────────────────────────
  const defaultSettings = [
    { key: "notification_emails", value: "jordanshankara@gmail.com,rshsatubumi@gmail.com" },
    { key: "whatsapp_cs", value: "62816677225" },
    { key: "bank_name", value: "BCA" },
    { key: "bank_account_number", value: "5050096370" },
    { key: "bank_account_name", value: "SITI ROHMAH" },
  ]
  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    })
  }
  console.log("✓ SiteSetting (5 default keys)")

  console.log("\nSeeding selesai!");
  console.log("Login: username=admin, password=admin123");
  console.log("⚠️  Ganti password setelah login pertama!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
