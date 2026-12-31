/* =====================================================================
   SEMUA ISI WEBSITE ADA DI SINI. Ganti teks, project, dan kontak di file ini.
   Teks dua bahasa ditulis { en: "...", id: "..." }.
   ===================================================================== */
window.SITE = {
  name: "Kai",

  email: "danzbubble@gmail.com",
  discord: "https://discord.com/users/472736180929036298",
  github: "https://github.com/Danzkaii",

  // Isi ID dari formspree.io supaya form langsung terkirim ke email.
  // Kalau kosong, form membuka aplikasi email pengunjung.
  formspreeId: "",

  roles: {
    en: ["Full-stack developer", "Bot developer", "Roblox map developer"],
    id: ["Full-stack developer", "Pembuat bot", "Developer map Roblox"],
  },

  bio: {
    en: "I build online stores, bots, and Roblox maps. Most of it starts as a late-night idea and ends as something people actually use.",
    id: "Gue bikin toko online, bot, dan map Roblox. Kebanyakan berawal dari ide tengah malam, lalu jadi sesuatu yang beneran dipakai orang.",
  },

  // Kalimat besar di atas bulan merah, menyala kata per kata saat di-scroll
  statement: {
    en: "I'm a developer from Indonesia. I build the page you see, the server behind it, and the bot that pings you when an order comes in.",
    id: "Gue developer dari Indonesia. Gue bikin halaman yang lo lihat, server di belakangnya, dan bot yang ngabarin pas ada order masuk.",
  },
  statementNote: {
    en: "I vibe-code. AI helps me write faster, while I decide what gets built, how it should feel, and when it's ready.",
    id: "Gue vibecoding. AI bantu gue nulis lebih cepat, tapi gue yang nentuin apa yang dibikin, rasanya harus gimana, dan kapan siap rilis.",
  },

  // Urut dari paling lama. Bulan membesar dari sabit sampai purnama.
  journey: [
    {
      date: { en: "2024", id: "2024" },
      title: { en: "First pages", id: "Halaman pertama" },
      text: {
        en: "Small HTML pages on GitHub Pages. Nothing fancy, but seeing them go live was enough to keep me going.",
        id: "Halaman HTML kecil di GitHub Pages. Biasa aja, tapi lihat hasilnya online udah cukup bikin gue lanjut terus.",
      },
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      date: { en: "2025", id: "2025" },
      title: { en: "Backends and bots", id: "Backend dan bot" },
      text: {
        en: "Started on the parts nobody sees: a top-up backend, webhook servers for payments, and bots to handle the repetitive work.",
        id: "Mulai ngulik bagian yang nggak kelihatan: backend top up, server webhook pembayaran, dan bot buat kerjaan yang berulang.",
      },
      tags: ["Node.js", "Webhooks", "Bots"],
    },
    {
      date: { en: "Mid 2026", id: "Pertengahan 2026" },
      title: { en: "Into Roblox", id: "Masuk ke Roblox" },
      text: {
        en: "After Party, Latar Senja, and TWBF Party: hangout maps for up to 100 players, with synced music and a sky you can change.",
        id: "After Party, Latar Senja, dan TWBF Party: map nongkrong sampai 100 pemain, dengan musik yang sinkron dan langit yang bisa diganti.",
      },
      tags: ["Roblox Studio", "Luau"],
    },
    {
      date: { en: "Late 2026", id: "Akhir 2026" },
      title: { en: "Bigger maps, live events", id: "Map lebih besar, event rutin" },
      text: {
        en: "Territory One, Nagoya Street Club, and Ajeng Holic opened one after another, with free VIP, titles, and music running around the clock.",
        id: "Territory One, Nagoya Street Club, dan Ajeng Holic buka berurutan, lengkap dengan VIP gratis, title, dan musik nonstop.",
      },
      tags: ["Roblox Studio", "Luau", "Blender"],
    },
  ],

  stack: [
    {
      title: { en: "Front end", id: "Front end" },
      text: { en: "What people see and tap.", id: "Yang dilihat dan disentuh orang." },
      items: [["html5", "HTML"], ["css", "CSS"], ["javascript", "JavaScript"], ["typescript", "TypeScript"], ["react", "React"], ["nextdotjs", "Next.js"], ["tailwindcss", "Tailwind"]],
    },
    {
      title: { en: "Back end and bots", id: "Back end dan bot" },
      text: { en: "Orders, payments, and automation.", id: "Order, pembayaran, dan otomatisasi." },
      items: [["nodedotjs", "Node.js"], ["express", "Express"], ["mysql", "MySQL"], ["discord", "Discord bots"], ["whatsapp", "WhatsApp bots"]],
    },
    {
      title: { en: "Roblox and tools", id: "Roblox dan tools" },
      text: { en: "Maps, scripts, and my daily setup.", id: "Map, script, dan alat harian gue." },
      items: [["robloxstudio", "Roblox Studio"], ["luau", "Luau"], ["blender", "Blender"], ["git", "Git"], ["claude", "Claude"]],
    },
  ],

  websites: [
    {
      name: "Xeirablox", url: "https://xeirablox.com", img: "assets/img/xeirablox.webp",
      text: { en: "Top-up store for Robux and popular mobile games, with order tracking, promos, and a price calculator.", id: "Toko top up Robux dan game mobile populer, lengkap dengan cek transaksi, promo, dan kalkulator harga." },
    },
    {
      name: "BILSTORE", url: "https://bilstore.tech", img: "assets/img/bilstore.webp",
      text: { en: "Game top-ups, phone credit, and vouchers paid by QRIS. Orders are processed automatically, 24 hours a day.", id: "Top up game, pulsa, dan voucher via QRIS. Pesanan diproses otomatis 24 jam." },
    },
    {
      name: "UYINSTOR", url: "https://uyinstor.com", img: "assets/img/uyinstor.webp",
      text: { en: "Premium app accounts and game top-ups, with instant delivery and a loyalty card.", id: "Akun aplikasi premium dan top up game, dengan pengiriman instan dan kartu loyalti." },
    },
    {
      name: "ANAYA Tools", url: "https://anayatools.biz.id", img: "assets/img/anayatools.webp",
      text: { en: "A panel for Roblox creators to convert audio, upload assets, and copy animations in batches.", id: "Panel buat kreator Roblox untuk konversi audio, upload aset, dan copy animasi sekaligus banyak." },
    },
    {
      name: "Cathrine Store", url: "https://pay-cathrineblox.site.je", img: "assets/img/pay-cathrineblox.webp",
      text: { en: "A playful profile-style page for a Robux seller, with its own music, theme, and Discord link.", id: "Halaman bergaya profil yang playful untuk penjual Robux, lengkap dengan musik, tema, dan link Discord." },
    },
  ],

  // Angka kunjungan diambil dari Roblox pada 31 Desember 2026
  maps: [
    { name: "Ajeng Holic", visits: "13.8K", img: "assets/img/ajeng.webp", url: "https://www.roblox.com/games/104810581059171", text: { en: "Neon stage hangout for music lovers.", id: "Tempat nongkrong dengan panggung neon buat pencinta musik." } },
    { name: "TWBF Party", visits: "8.8K", img: "assets/img/twbf.webp", url: "https://www.roblox.com/games/81523168648555", text: { en: "24/7 party map with day, dusk, and night skies.", id: "Map party 24/7 dengan langit siang, sore, dan malam." } },
    { name: "Territory One", visits: "7.6K", img: "assets/img/territory.webp", url: "https://www.roblox.com/games/88348938958607", text: { en: "A festive social space with events and daily rewards.", id: "Tempat kumpul yang meriah dengan event dan hadiah harian." } },
    { name: "Latar Senja", visits: "5.9K", img: "assets/img/senja.webp", url: "https://www.roblox.com/games/81595423388180", text: { en: "Pick the weather, pick the genre, stay a while.", id: "Pilih cuacanya, pilih genrenya, lalu betah lama-lama." } },
    { name: "Nagoya Street Club", visits: "5.8K", img: "assets/img/nagoya.webp", url: "https://www.roblox.com/games/124165663611725", text: { en: "Blue-lit city club that never closes.", id: "Klub kota bernuansa biru yang nggak pernah tutup." } },
    { name: "After Party", visits: "5.8K", img: "assets/img/afterparty.webp", url: "https://www.roblox.com/games/81922341881280", text: { en: "Dark, glossy social club for up to 100 players.", id: "Klub gelap dan mengilap untuk sampai 100 pemain." } },
  ],

  // Alamat server AI (lihat folder ai/). Kalau kosong, chat memakai jawaban siap pakai di bawah.
  aiUrl: "https://kai-ai.marseliapramana.workers.dev",

  // Jawaban cadangan kalau AI tidak tersedia. "keys" = kata yang dicari di pertanyaan pengunjung.
  chat: [
    { keys: ["harga", "biaya", "price", "cost", "rate", "budget", "bayar"], ask: { en: "How much does it cost?", id: "Harganya berapa?" }, answer: { en: "It depends on the size of the project. Send Kai a short description by email or Discord to get a quote.", id: "Tergantung ukuran projectnya. Kirim gambaran singkat ke Kai lewat email atau Discord, nanti dikasih estimasi." } },
    { keys: ["project", "proyek", "projek", "portfolio", "portofolio", "work", "karya", "website", "web", "toko"], ask: { en: "What has Kai built?", id: "Kai udah bikin apa aja?" }, answer: { en: "Five live websites, including Xeirablox, BILSTORE, and ANAYA Tools, plus six Roblox maps. They're all in the Projects section.", id: "Lima website yang sudah online, termasuk Xeirablox, BILSTORE, dan ANAYA Tools, plus enam map Roblox. Semuanya ada di bagian Project." } },
    { keys: ["roblox", "map", "game", "studio", "luau"], ask: { en: "Tell me about the Roblox maps", id: "Ceritain map Robloxnya dong" }, answer: { en: "Mostly music and hangout maps for up to 100 players. Together they passed 47,000 visits by December 2026.", id: "Kebanyakan map musik dan nongkrong untuk sampai 100 pemain. Totalnya lewat 47 ribu kunjungan per Desember 2026." } },
    { keys: ["skill", "stack", "tech", "teknologi", "bahasa", "bot", "discord bot"], ask: { en: "What tools does Kai use?", id: "Kai pakai tools apa?" }, answer: { en: "JavaScript and TypeScript for the web, Node.js for servers and bots, and Luau with Roblox Studio for maps. AI is part of the daily workflow.", id: "JavaScript dan TypeScript buat web, Node.js buat server dan bot, serta Luau dengan Roblox Studio buat map. AI juga jadi bagian dari kerja sehari-hari." } },
    { keys: ["kontak", "contact", "email", "discord", "hubungi", "hire", "order", "pesan", "jasa"], ask: { en: "How do I contact Kai?", id: "Cara hubungi Kai?" }, answer: { en: "Email danzbubble@gmail.com or use the Discord link in the Contact section.", id: "Email ke danzbubble@gmail.com atau pakai link Discord di bagian Kontak." } },
    { keys: ["siapa", "who", "kai", "kamu", "you"], ask: null, answer: { en: "I'm a small helper on Kai's site with prepared answers. Kai is a full-stack, bot, and Roblox developer from Indonesia.", id: "Gue asisten kecil di web Kai dengan jawaban yang sudah disiapkan. Kai itu developer full-stack, bot, dan Roblox dari Indonesia." } },
  ],

  // Teks tombol dan judul
  ui: {
    en: {
      loading: "Loading", navHome: "Home", navAbout: "About", navJourney: "Journey", navProjects: "Projects", navContact: "Contact",
      hi: "Hi, I'm Kai", explore: "See my work", talk: "Contact me", aboutTitle: "About me", journeyTitle: "From crescent to full",
      stackTitle: "What I build with", projectsTitle: "Stores and tools people use every day", websites: "Websites", maps: "Roblox maps", mapsTitle: "Six maps in orbit", scroll: "Scroll", rights: "Portrait art by", copy: "Copy email", copied: "Copied", find: "Find me",
      mapsNote: "Visit counts from Roblox, December 2026.", visit: "Visit site", play: "Play on Roblox", visits: "visits",
      contactTitle: "Got something in mind?", contactText: "Tell me what you want to build. A rough idea is enough to start.",
      fName: "Name", fEmail: "Email", fMsg: "Message", phName: "Your name", phEmail: "you@example.com", phMsg: "I want to build...",
      send: "Send message", sending: "Sending...", sent: "Message sent. Thanks, I'll reply by email.",
      opened: "Your email app should be open with the message ready. If it isn't, write to danzbubble@gmail.com.",
      failed: "The message wasn't sent. Try again, or write to danzbubble@gmail.com.",
      chatTitle: "Ask about Kai", chatSub: "Prepared answers", chatSubAi: "AI assistant, can make mistakes", chatTyping: "Typing", chatSlow: "That was quick! Give me a minute, then ask again.", chatDown: "The AI is taking a break right now. Kai can help directly at danzbubble@gmail.com.", chatHello: "Hi! Ask me about Kai's projects, tools, or how to get in touch.",
      chatPh: "Type a question", chatSend: "Send", chatMiss: "I don't have an answer for that one. Kai can help directly at danzbubble@gmail.com.",
      chatOpen: "Open chat", close: "Close", menu: "Menu", top: "Back to top", langLabel: "Ganti ke Bahasa Indonesia",
    },
    id: {
      loading: "Memuat", navHome: "Beranda", navAbout: "Tentang", navJourney: "Perjalanan", navProjects: "Project", navContact: "Kontak",
      hi: "Hai, gue Kai", explore: "Lihat karya", talk: "Hubungi gue", aboutTitle: "Tentang gue", journeyTitle: "Dari sabit ke purnama",
      stackTitle: "Alat yang gue pakai", projectsTitle: "Toko dan tools yang dipakai tiap hari", websites: "Website", maps: "Map Roblox", mapsTitle: "Enam map di orbit", scroll: "Scroll", rights: "Gambar siluet oleh", copy: "Salin email", copied: "Tersalin", find: "Cari gue",
      mapsNote: "Jumlah kunjungan dari Roblox, Desember 2026.", visit: "Buka website", play: "Main di Roblox", visits: "kunjungan",
      contactTitle: "Ada ide yang mau dibikin?", contactText: "Ceritain apa yang mau lo bangun. Ide kasar juga cukup buat mulai.",
      fName: "Nama", fEmail: "Email", fMsg: "Pesan", phName: "Nama lo", phEmail: "nama@contoh.com", phMsg: "Gue mau bikin...",
      send: "Kirim pesan", sending: "Mengirim...", sent: "Pesan terkirim. Makasih, nanti gue balas lewat email.",
      opened: "Aplikasi email lo harusnya sudah terbuka dengan pesan siap kirim. Kalau belum, tulis ke danzbubble@gmail.com.",
      failed: "Pesan belum terkirim. Coba lagi, atau tulis ke danzbubble@gmail.com.",
      chatTitle: "Tanya soal Kai", chatSub: "Jawaban siap pakai", chatSubAi: "Asisten AI, bisa aja salah", chatTyping: "Lagi ngetik", chatSlow: "Cepet banget nanyanya! Tunggu semenit, terus tanya lagi ya.", chatDown: "AI-nya lagi istirahat. Langsung tanya Kai di danzbubble@gmail.com ya.", chatHello: "Halo! Tanya aja soal project Kai, tools yang dipakai, atau cara menghubunginya.",
      chatPh: "Tulis pertanyaan", chatSend: "Kirim", chatMiss: "Gue belum punya jawaban buat itu. Langsung tanya Kai di danzbubble@gmail.com ya.",
      chatOpen: "Buka chat", close: "Tutup", menu: "Menu", top: "Kembali ke atas", langLabel: "Switch to English",
    },
  },
};
