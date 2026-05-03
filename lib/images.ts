const P = (id: number, w = 1260, h = 750) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&dpr=1`;

export const images = {
  // ── Homepage ──────────────────────────────────────────────────
  heroBg:       P(6294476, 1920, 1080), // lush green nature/forest
  heroPerson:   P(6931856, 800,  900),  // woman wellness holistic
  aboutPhoto:   P(4716817, 800,  600),  // wellness center interior
  ctaPhoto:     P(11036673, 800, 600),  // wellness therapy session

  // ── Services ─────────────────────────────────────────────────
  serviceQScan: P(7089024,  800, 500),  // medical scanning technology
  serviceDivya: P(5240734,  800, 500),  // healing hands / reiki
  serviceSehat: P(6958165,  800, 500),  // healthy active woman
  service7Hari: P(5573584,  1260, 750), // nature wellness retreat

  // ── People / Portraits ───────────────────────────────────────
  anandKrishna: P(7113506,  600, 800),  // spiritual man portrait
  maArchana:    P(6766558,  600, 800),  // woman healer / ayurveda

  // ── Story / Pages ────────────────────────────────────────────
  sembuhHeader:    P(4340795,  1260, 600), // mountain / spiritual journey
  tentangFacility: P(34761566, 1260, 600), // wellness center exterior

  // ── Articles (one per slug) ──────────────────────────────────
  articles: {
    "diabetes-meningkat-pesat-di-dunia-indonesia-masuk-dalam-daftar-teratas-penderita":
      P(6942070, 800, 500), // diabetes / health
    "memahami-enzim-pencernaan-pentingnya-dan-cara-menjaganya":
      P(20689436, 800, 500), // herbs / digestion
    "diabetes-dan-pengaruhnya-pada-penglihatan-memahami-risiko-dan-pencegahan":
      P(11423202, 800, 500), // diabetes / eyes
    "terungkap-gaya-hidup-tak-sehat-picu-tingginya-kasus-diabetes-di-yogyakarta":
      P(6942016, 800, 500), // unhealthy food / lifestyle
    "obesitas-ancaman-kesehatan-global-yang-terus-meningkat":
      P(6633815, 800, 500), // healthy active lifestyle
    "mengatasi-konstipasi-gejala-penyebab-dan-solusinya":
      P(20689437, 800, 500), // herbs / natural remedies
    "ultraprocessed-food-dan-diabetes-ancaman-tersembunyi-bagi-kesehatan":
      P(11743787, 800, 500), // processed food / health
    "cuci-darah-usia-muda-fenomena-yang-mengkhawatirkan-dan-cara-mengatasinya":
      P(7088493, 800, 500), // medical / health checkup
    "sisi-negatif-positif-dari-prediabetes":
      P(11337257, 800, 500), // blood sugar / diabetes
    "meditasi-dapat-membantu-mengatasi-insomnia":
      P(8410726, 800, 500), // meditation / sleep
    "mengatasi-insomnia-dengan-yoga":
      P(8410719, 800, 500), // yoga / rest
    "gaya-hidup-berperan-dalam-penularan-diabetes":
      P(7031709, 800, 500), // lifestyle / healthy habits
    "pengobatan-holistik-apakah-hanya-tentang-herbal-makanan-sehat":
      P(20689446, 800, 500), // holistic herbs / natural medicine
  } as Record<string, string>,
};
