const P = (id: number, w = 800, h = 500) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&dpr=1`;

export const images = {
  // ── Homepage ──────────────────────────────────────────────────
  heroBg:      "/assets/env/env-1.jpeg",
  heroPerson:  "/assets/env/building-2.jpeg",
  aboutPhoto:  "/assets/env/env-4.jpg",
  ctaPhoto:    "/assets/env/tim.JPG",

  // ── Green header (used on all non-homepage page headers) ─────
  greenHeader: "/assets/green.webp",

  // ── Services ─────────────────────────────────────────────────
  serviceQScan: "/assets/latihan/quantum.webp",
  serviceDivya: "/assets/latihan/reiki.JPG",
  serviceSehat: "/assets/latihan/meditasi.JPG",
  service7Hari: "/assets/latihan/yoga.jpg",

  // ── Founders ─────────────────────────────────────────────────
  anandKrishna: "/assets/founder/guruji.webp",
  maArchana:    "/assets/founder/ma.jpg",

  // ── Facility / Pages ─────────────────────────────────────────
  tentangFacility: "/assets/env/building.jpg",
  anandAshram:     "/assets/anand-ashram.webp",

  // ── Doctors (Dewan Pengawas) ──────────────────────────────────
  doctors: {
    danny:  "/assets/doctor/dokter-danny.jpg",
    made:   "/assets/doctor/dokter-made.jpg",
    lili:   "/assets/doctor/dokter-lili.jpg",
    jeumpa: "/assets/doctor/dokter-jeumpa.webp",
  },

  // ── Terapis ───────────────────────────────────────────────────
  terapis: {
    michael:  "/assets/terapis/terapis-michael.webp",
    tanti:    "/assets/terapis/terapis-tanti.jpg",
    liny:     "/assets/terapis/terapis-liny.jpg",
    dewi:     "/assets/terapis/terapis-dewi.jpg",
    ismoyo:   "/assets/terapis/terapis-ismoyo.jpg",
    wito:     "/assets/terapis/terapis-wito.jpg",
    muslihah: "/assets/terapis/terapis-muslihah.jpg",
  },

  // ── Logo ──────────────────────────────────────────────────────
  logoColored:    "/assets/logo/logo-colored.png",
  logoWhite:      "/assets/logo/logo-white.png",
  logoRecColored: "/assets/logo/logo-rec-colored.png",
  logoRecWhite:   "/assets/logo/logo-rec-white.png",

  // ── Articles (Pexels — swappable) ────────────────────────────
  articles: {
    "diabetes-meningkat-pesat-di-dunia-indonesia-masuk-dalam-daftar-teratas-penderita":
      P(6942070),
    "memahami-enzim-pencernaan-pentingnya-dan-cara-menjaganya":
      P(20689436),
    "diabetes-dan-pengaruhnya-pada-penglihatan-memahami-risiko-dan-pencegahan":
      P(11423202),
    "terungkap-gaya-hidup-tak-sehat-picu-tingginya-kasus-diabetes-di-yogyakarta":
      P(6942016),
    "obesitas-ancaman-kesehatan-global-yang-terus-meningkat":
      P(6633815),
    "mengatasi-konstipasi-gejala-penyebab-dan-solusinya":
      P(20689437),
    "ultraprocessed-food-dan-diabetes-ancaman-tersembunyi-bagi-kesehatan":
      P(11743787),
    "cuci-darah-usia-muda-fenomena-yang-mengkhawatirkan-dan-cara-mengatasinya":
      P(7088493),
    "sisi-negatif-positif-dari-prediabetes":
      P(11337257),
    "meditasi-dapat-membantu-mengatasi-insomnia":
      P(8410726),
    "mengatasi-insomnia-dengan-yoga":
      P(8410719),
    "gaya-hidup-berperan-dalam-penularan-diabetes":
      P(7031709),
    "pengobatan-holistik-apakah-hanya-tentang-herbal-makanan-sehat":
      P(20689446),
  } as Record<string, string>,
};
