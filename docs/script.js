(function () {
  "use strict";

  /* Mark JS as running so scroll-reveal hiding applies (no-JS keeps content visible) */
  document.documentElement.classList.add("js");

  /* Theme toggle — persisted, respects system preference on first visit */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var stored = null;
  try { stored = localStorage.getItem("sematin-theme"); } catch (e) { /* storage unavailable */ }
  var initial = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", initial);
  if (toggle) {
    toggle.setAttribute("aria-pressed", initial === "dark" ? "true" : "false");
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      toggle.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
      try { localStorage.setItem("sematin-theme", next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* Language toggle (EN default, ID available) — persisted */
  var I18N = {
    en: {
      "skip.link": "Skip to content",
      "brand.aria": "SematIn — back to top",
      "nav.aria": "Main navigation",
      "nav.features": "Features",
      "nav.how": "How it works",
      "nav.faq": "FAQ",
      "lang.aria": "Language",
      "theme.aria": "Switch dark or light theme",
      "header.install": "Install on Chrome",
      "hero.badge": "v2.1.4 — New: local image storage, auto-variable language & fixes",
      "hero.title": "<span class=\"reveal-line\">Save once,</span><span class=\"reveal-line\"><em class=\"accent-serif\">use</em> <span class=\"gradient-text\">over and over.</span></span>",
      "hero.sub": "SematIn is a Chrome extension to save a text template once, then fill it into WhatsApp, Threads, Facebook, and any text field — with variables, images, and attachments.",
      "hero.cta.primary": "Install on Chrome — Free",
      "hero.cta.secondary": "See how it works",
      "hero.stores": "Also available on <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox</a> and <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge</a>",
      "hero.trust": "Free  •  No account  •  Data stays local in your browser",
      "hero.preview.title": "SematIn popup preview — the real extension look",
      "mockup.label": "Template filled in WhatsApp",
      "mq.1": "Cover Letter", "mq.2": "Customer Reply", "mq.3": "Instagram Caption", "mq.4": "Job Posting",
      "mq.5": "Follow-up Email", "mq.6": "Thank You Note", "mq.7": "Order Confirmation", "mq.8": "Payment Reminder",
      "demo.kicker": "Try it now",
      "demo.title": "Fill a template without retyping",
      "demo.sub": "This is a simulation of how SematIn works. Fill in the variables, press the button, and see the template filled — just like in the real extension.",
      "demo.label.name": "Name",
      "demo.label.position": "Position applied for",
      "demo.label.date": "Date",
      "demo.submit": "Fill template →",
      "demo.note": "Variables <code>{{nama}}</code>, <code>{{posisi}}</code>, and <code>{{tanggal}}</code> are replaced automatically.",
      "demo.output.label": "Result — ready to paste anywhere",
      "demo.placeholder": "Press “Fill template” to see the result here.",
      "demo.copy": "Copy result",
      "demo.copied": "Copied ✓",
      "demo.template": "Hello {{nama}},\n\nThank you for reaching out. We have received your application for the {{posisi}} position on {{tanggal}}.\n\nWe will get back to you after the initial screening is complete.\n\nBest regards,\nRecruitment Team",
      "feat.kicker": "Features",
      "feat.title": "Everything you type often, one click away",
      "feat.sub": "More than just saving text. SematIn handles variables, images, attachments, and filling on every site you use daily.",
      "feat.img.uploading": "Uploading image…",
      "feat.img.title": "Insert images",
      "feat.img.body": "Images are stored inside the extension when inserted — as an image inside the text or as a file attachment. They work offline, with no image host or VPN needed. Large photos are compressed first (size & quality adjustable). Many files at once, with progress shown right where it happens. Images from the clipboard can be pasted straight into the editor.",
      "feat.img.tag": "New in v2.1.4",
      "feat.trakteer.title": "Support on Trakteer",
      "feat.trakteer.body": "Support SematIn development through Trakteer — the button in the popup footer opens the tip form right inside the extension, no new tab needed.",
      "feat.share.title": "Share via link",
      "feat.share.body": "Share one template or many at once via link — the recipient just imports from the URL, no file needed.",
      "feat.compare.title": "Compare versions",
      "feat.compare.body": "Pick any two versions of a template from its history and see the differences line by line — additions in green, deletions in red.",
      "feat.context.title": "Right-click, instantly filled",
      "feat.context.body": "Right-click in any text field, pick a template from the SematIn menu, and the text fills in directly. If it has variables, the fill form opens first.",
      "feat.url.title": "Import from URL",
      "feat.url.body": "Paste a link to a template JSON file in the Backup dialog — from GitHub raw, gist, or Catbox — and the template imports without downloading anything first.",
      "feat.library.title": "Image library",
      "feat.library.body": "Every image ever uploaded from your templates lives in one place. Upload straight to the library, then reuse it as an image or a file, without uploading again.",
      "feat.vars.title": "Automatic variables",
      "feat.vars.body": "<code>{{nama}}</code>, today's date in any format, even an auto-incrementing number — all filled in by themselves every time a template is used.",
      "feat.include.title": "Template include",
      "feat.include.body": "Use a template inside another template with <code>{{include:Name}}</code> — up to 10 levels, cycles detected automatically. Variables and images from the included template are filled too.",
      "feat.archive.title": "Archive, search, & export",
      "feat.archive.body": "Archive old templates, find anything in seconds, and export-import JSON backups without losing images, archives, or usage counts.",
      "feat.order.title": "Arrange it your way",
      "feat.order.body": "Drag template cards to order them yourself — in the All tab or per category — and give each category a color so it's easy to tell apart. Category tabs can be dragged to reorder too, or hidden when not in use.",
      "feat.themes.title": "Display themes",
      "feat.themes.body": "Seven display themes — including Liquid Glass with an aurora background and adjustable glass intensity. Accent colors follow the theme, or pick your own.",
      "feat.changelog.title": "What's new in every version",
      "feat.changelog.body": "Every update, SematIn shows what's new — and the full history of every version is always available from the About tab.",
      "feat.floatbtn.title": "Floating button",
      "feat.floatbtn.body": "A Liquid Glass button appears beside any text field on any website — click it, pick a template, and it fills right in. Turn it on or off in Settings → Appearance.",
      "feat.editor.title": "Full editor",
      "feat.editor.body": "Write templates with bold, italic, underline, lists, tables, dividers, and alignment — plus text color and highlight. Tables support keyboard navigation: arrows move between cells, Shift+arrow or Shift+click selects a range.",
      "feat.selection.title": "Add from selection",
      "feat.selection.body": "Select text on any web page, right-click, choose Add to SematIn — formatting comes along. The editor draft stays even if the popup closes.",
      "feat.everywhere.title": "Fill anywhere",
      "feat.everywhere.body": "Templates fill into WhatsApp, Threads, Facebook, Instagram, LinkedIn, Gmail, and Google Docs — formatting adapts to each editor.",
      "feat.excel.title": "Bulk fill from Excel",
      "feat.excel.body": "Import .xlsx/.xls data into a template — each row fills the next variables, with per-file progress and neatly formatted dates.",
      "feat.backup.title": "Backup & restore",
      "feat.backup.body": "Export-import templates as JSON, scheduled automatic backups every day, week, or month, and restore from the latest backup. Deleted templates go to Trash first for 30 days.",
      "feat.display.title": "Looks the way you like",
      "feat.display.body": "Dark or light mode — can follow the system — open as a popup or in the sidebar, and pick any accent color: the header logo changes color with it. Settings are now tabbed, tidy, and easy to find. There's also a compact list mode so more templates fit on screen.",
      "more.title": "And much more",
      "more.1": "Favorites & duplicates", "more.2": "Template preview", "more.3": "Word count",
      "more.4": "Version history", "more.5": "Check for updates", "more.6": "Variable autocomplete",
      "more.7": "Empty variable reminders", "more.8": "Categories", "more.9": "+ much more",
      "steps.kicker": "How it works",
      "steps.title": "Three steps, done",
      "step1.title": "Save once",
      "step1.body": "Write a template in the SematIn popup, add variables like <code>{{nama}}</code>, and insert images if needed.",
      "step2.title": "Pick a template",
      "step2.body": "Open the popup and press “Use”, or right-click in a text field and pick from the SematIn menu.",
      "step3.title": "Filled automatically",
      "step3.body": "Text and images paste into the target field — WhatsApp, Threads, Facebook, or any site. Variables are already filled.",
      "plat.kicker": "Compatibility",
      "plat.title": "Works wherever you type",
      "plat.sub": "One extension for every text field you use daily.",
      "plat.note": "Runs on Chrome and Microsoft Edge (Chromium, Manifest V3).",
      "faq.kicker": "FAQ",
      "faq.title": "Frequently asked questions",
      "faq.q1": "Is SematIn free?",
      "faq.a1": "Yes, it's free. No account, no subscription, and no limit on the number of templates. Install it from your browser's extension store and start using it right away.",
      "faq.q2": "How do I install it?",
      "faq.a2": "Install it from the <a href=\"https://chromewebstore.google.com/detail/sematin/pgfnmflipfpjnklkinbfegdafeipcloc\" target=\"_blank\" rel=\"noopener\">Chrome Web Store</a> (or <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox Add-ons</a> / <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge Add-ons</a>), click “Add to Chrome”, and SematIn is ready — no Developer mode needed.",
      "faq.q3": "Is my data safe?",
      "faq.a3": "Templates are stored locally in the browser (chrome.storage.local) and are not sent anywhere. Images are only uploaded to Catbox when you insert them, and the link is saved with the template.",
      "faq.q4": "Does it work on Microsoft Edge?",
      "faq.a4": "Yes. SematIn is available on <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge Add-ons</a> — install it straight from the store, no Load unpacked needed.",
      "faq.q5": "Can I use it on my phone?",
      "faq.a5": "Not yet. SematIn is a desktop Chrome extension, so it runs in Chrome or Edge on a computer.",
      "faq.q6": "Where can I request a feature or report a bug?",
      "faq.a6": "Through Issues in the GitHub repository <a href=\"https://github.com/aidilaryanto/SematIn\" target=\"_blank\" rel=\"noopener\">aidilaryanto/SematIn</a>.",
      "cta.title": "Stop typing the same thing.",
      "cta.sub": "Save once, use many times — start with your first template today.",
      "cta.button": "Install SematIn — Free",
      "cta.stores": "Also available on <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox</a> and <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge</a>",
      "cta.note": "v2.1.4 • Chrome, Firefox & Edge • No account",
      "footer.tagline": "Save once, use many times.",
      "footer.nav.aria": "Footer links",
      "footer.download": "Download",
      "footer.report": "Report a bug",
      "footer.copy": "© 2026 SematIn. Made for people who keep typing the same thing.",
      "meta.title": "SematIn — Save once, use many times",
      "meta.desc": "SematIn is a Chrome extension to save a text template once, then fill it into WhatsApp, Threads, Facebook, and any text field — with variables, images, and attachments. Free, no account.",
      "meta.og.desc": "A Chrome extension for text templates you can reuse again and again. Variables, images, and one click to fill.",
      "typing.1": "Hello Aidil, thank you for reaching out…",
      "typing.2": "I am writing to apply for the Frontliner position…",
      "typing.3": "✨ Good news! Registration is now open…"
    },
    id: {
      "skip.link": "Lewati ke konten",
      "brand.aria": "SematIn — kembali ke atas",
      "nav.aria": "Navigasi utama",
      "nav.features": "Fitur",
      "nav.how": "Cara Kerja",
      "nav.faq": "FAQ",
      "lang.aria": "Bahasa",
      "theme.aria": "Ganti tema gelap atau terang",
      "header.install": "Pasang di Chrome",
      "hero.badge": "v2.1.4 — Baru: penyimpanan gambar lokal, bahasa variabel otomatis & perbaikan",
      "hero.title": "<span class=\"reveal-line\">Simpan sekali,</span><span class=\"reveal-line\"><em class=\"accent-serif\">gunakan</em> <span class=\"gradient-text\">berkali-kali.</span></span>",
      "hero.sub": "SematIn adalah ekstensi Chrome untuk menyimpan template teks sekali, lalu mengisinya ke WhatsApp, Threads, Facebook, dan kolom teks apa pun — lengkap dengan variabel, gambar, dan lampiran.",
      "hero.cta.primary": "Pasang di Chrome — Gratis",
      "hero.cta.secondary": "Lihat cara kerja",
      "hero.stores": "Juga tersedia di <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox</a> dan <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge</a>",
      "hero.trust": "Gratis  •  Tanpa akun  •  Data tersimpan lokal di browser",
      "hero.preview.title": "Preview popup SematIn — tampilan asli ekstensi",
      "mockup.label": "Template terisi di WhatsApp",
      "mq.1": "Surat Lamaran", "mq.2": "Balasan Chat Pelanggan", "mq.3": "Caption Instagram", "mq.4": "Pengumuman Lowongan",
      "mq.5": "Follow-up Email", "mq.6": "Ucapan Terima Kasih", "mq.7": "Konfirmasi Pesanan", "mq.8": "Pengingat Pembayaran",
      "demo.kicker": "Coba langsung",
      "demo.title": "Isi template tanpa mengetik ulang",
      "demo.sub": "Ini simulasi cara kerja SematIn. Isi variabelnya, tekan tombolnya, dan lihat template terisi — persis seperti di ekstensi aslinya.",
      "demo.label.name": "Nama",
      "demo.label.position": "Posisi yang dilamar",
      "demo.label.date": "Tanggal",
      "demo.submit": "Isi template →",
      "demo.note": "Variabel <code>{{nama}}</code>, <code>{{posisi}}</code>, dan <code>{{tanggal}}</code> diganti otomatis.",
      "demo.output.label": "Hasil — siap ditempel ke mana saja",
      "demo.placeholder": "Tekan “Isi template” untuk melihat hasilnya di sini.",
      "demo.copy": "Salin hasil",
      "demo.copied": "Tersalin ✓",
      "demo.template": "Halo {{nama}},\n\nTerima kasih sudah menghubungi kami. Lamaran Anda untuk posisi {{posisi}} sudah kami terima pada {{tanggal}}.\n\nKami akan menghubungi Anda kembali setelah proses seleksi awal selesai.\n\nSalam,\nTim Rekrutmen",
      "feat.kicker": "Fitur",
      "feat.title": "Semua yang sering kamu ketik, tinggal sekali klik",
      "feat.sub": "Bukan sekadar simpan teks. SematIn menangani variabel, gambar, lampiran, dan pengisian di semua situs yang kamu pakai setiap hari.",
      "feat.img.uploading": "Mengunggah gambar…",
      "feat.img.title": "Sisip gambar",
      "feat.img.body": "Gambar disimpan di dalam extension saat disisipkan — sebagai gambar di dalam teks atau sebagai file lampiran. Gambar bekerja offline, tanpa host gambar atau VPN. Foto besar dikompresi dulu (ukuran & kualitas bisa diatur). Bisa banyak file sekaligus, progresnya terlihat langsung di tempatnya. Gambar dari clipboard juga bisa ditempel langsung di editor.",
      "feat.img.tag": "Baru di v2.1.4",
      "feat.trakteer.title": "Dukung di Trakteer",
      "feat.trakteer.body": "Dukung pengembangan SematIn lewat Trakteer — tombol di footer popup membuka form tip langsung di dalam ekstensi, tanpa buka tab baru.",
      "feat.share.title": "Bagikan lewat link",
      "feat.share.body": "Bagikan satu template atau banyak sekaligus lewat link — penerima tinggal impor dari URL, tanpa perlu kirim file.",
      "feat.compare.title": "Bandingkan versi",
      "feat.compare.body": "Pilih dua versi template dari riwayat dan lihat perbedaannya baris per baris — tambahan berwarna hijau, hapusan berwarna merah.",
      "feat.context.title": "Klik-kanan, langsung terisi",
      "feat.context.body": "Klik kanan di kolom teks apa pun, pilih template dari menu SematIn, dan teks langsung terisi. Kalau ada variabel, form isian terbuka dulu.",
      "feat.url.title": "Import dari URL",
      "feat.url.body": "Tempel link file JSON template di dialog Backup — dari GitHub raw, gist, atau Catbox — dan template langsung masuk tanpa perlu mengunduh dulu.",
      "feat.library.title": "Pustaka gambar",
      "feat.library.body": "Semua gambar yang pernah diunggah dari template kamu terkumpul di satu tempat. Unggah langsung ke pustaka, lalu pakai ulang sebagai gambar atau file, tanpa upload lagi.",
      "feat.vars.title": "Variabel otomatis",
      "feat.vars.body": "<code>{{nama}}</code>, tanggal hari ini dengan format bebas, sampai nomor urut otomatis — semuanya terisi sendiri setiap kali template dipakai.",
      "feat.include.title": "Template include",
      "feat.include.body": "Pakai template di dalam template lain dengan <code>{{include:Nama}}</code> — sampai 10 tingkat, siklus terdeteksi otomatis. Variabel dan gambar dari template yang di-include ikut terisi.",
      "feat.archive.title": "Arsip, cari, & ekspor",
      "feat.archive.body": "Arsipkan template lama, cari dalam sekejap, dan ekspor-impor cadangan JSON tanpa kehilangan gambar, arsip, atau hitungan pemakaian.",
      "feat.order.title": "Susun sesukamu",
      "feat.order.body": "Seret kartu template untuk mengurutkannya sendiri — di tab All maupun per kategori — dan beri warna pada tiap kategori supaya gampang dibedakan. Tab kategorinya pun bisa diseret untuk diubah urutannya, atau disembunyikan bila sedang tidak dipakai.",
      "feat.themes.title": "Tema tampilan",
      "feat.themes.body": "Tujuh tema tampilan — termasuk Liquid Glass dengan latar aurora dan intensitas kaca yang bisa diatur. Warna aksen mengikuti tema, atau pilih sendiri sesukamu.",
      "feat.changelog.title": "Yang baru di setiap versi",
      "feat.changelog.body": "Setiap update, SematIn menampilkan apa saja yang baru — dan riwayat lengkap setiap versi bisa dilihat kapan saja dari tab About.",
      "feat.floatbtn.title": "Tombol melayang",
      "feat.floatbtn.body": "Tombol kaca Liquid Glass muncul di samping kolom teks mana pun di semua website — klik, pilih template, langsung terisi. Nyalakan atau matikan di Settings → Appearance.",
      "feat.editor.title": "Editor lengkap",
      "feat.editor.body": "Tulis template dengan tebal, miring, garis bawah, daftar, tabel, garis pemisah, dan perataan — plus warna teks dan highlight. Tabel bisa dinavigasi dengan keyboard: panah pindah sel, Shift+panah atau Shift+klik memilih beberapa sel.",
      "feat.selection.title": "Tambah dari seleksi",
      "feat.selection.body": "Blok teks di halaman web mana pun, klik kanan, pilih Add to SematIn — formatnya ikut tersimpan. Draf editor tetap ada kalau popup tertutup.",
      "feat.everywhere.title": "Isi di mana saja",
      "feat.everywhere.body": "Template terisi ke WhatsApp, Threads, Facebook, Instagram, LinkedIn, Gmail, dan Google Docs — formatnya menyesuaikan tiap editor.",
      "feat.excel.title": "Isi massal dari Excel",
      "feat.excel.body": "Impor data .xlsx/.xls ke template — tiap baris mengisi variabel berikutnya, lengkap dengan progres per file dan tanggal yang terformat rapi.",
      "feat.backup.title": "Backup & pulihkan",
      "feat.backup.body": "Ekspor-impor template sebagai JSON, cadangan otomatis terjadwal setiap hari, minggu, atau bulan, dan pulihkan dari backup terakhir. Template yang dihapus masuk Trash dulu selama 30 hari.",
      "feat.display.title": "Tampilan sesuai selera",
      "feat.display.body": "Mode gelap atau terang — bisa mengikuti sistem — buka sebagai popup atau di sidebar, dan pilih warna aksen sesukamu: logo header ikut berubah warna. Pengaturan kini bertab, rapi, dan gampang dicari. Ada juga mode daftar ringkas supaya lebih banyak template muat di layar.",
      "more.title": "Dan masih banyak lagi",
      "more.1": "Favorit & duplikat", "more.2": "Preview template", "more.3": "Hitungan kata",
      "more.4": "Riwayat versi", "more.5": "Cek update", "more.6": "Autocomplete variabel",
      "more.7": "Pengingat variabel kosong", "more.8": "Kategori", "more.9": "+ banyak lagi",
      "steps.kicker": "Cara kerja",
      "steps.title": "Tiga langkah, selesai",
      "step1.title": "Simpan sekali",
      "step1.body": "Tulis template di popup SematIn, tambahkan variabel seperti <code>{{nama}}</code>, dan sisipkan gambar kalau perlu.",
      "step2.title": "Pilih template",
      "step2.body": "Buka popup dan tekan “Gunakan”, atau klik-kanan di kolom teks dan pilih dari menu SematIn.",
      "step3.title": "Terisi otomatis",
      "step3.body": "Teks dan gambar menempel di kolom tujuan — WhatsApp, Threads, Facebook, atau situs apa pun. Variabel sudah terisi.",
      "plat.kicker": "Kompatibilitas",
      "plat.title": "Bekerja di mana kamu mengetik",
      "plat.sub": "Satu ekstensi untuk semua kolom teks yang kamu pakai setiap hari.",
      "plat.note": "Berjalan di Chrome dan Microsoft Edge (Chromium, Manifest V3).",
      "faq.kicker": "FAQ",
      "faq.title": "Yang sering ditanyakan",
      "faq.q1": "Apakah SematIn gratis?",
      "faq.a1": "Ya, gratis. Tidak ada akun, tidak ada langganan, dan tidak ada batas jumlah template. Pasang dari toko ekstensi browser dan langsung pakai.",
      "faq.q2": "Bagaimana cara memasangnya?",
      "faq.a2": "Pasang dari <a href=\"https://chromewebstore.google.com/detail/sematin/pgfnmflipfpjnklkinbfegdafeipcloc\" target=\"_blank\" rel=\"noopener\">Chrome Web Store</a> (atau <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox Add-ons</a> / <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge Add-ons</a>), klik “Add to Chrome”, dan SematIn langsung siap dipakai — tanpa Developer mode.",
      "faq.q3": "Apakah data saya aman?",
      "faq.a3": "Template tersimpan lokal di browser (chrome.storage.local) dan tidak dikirim ke mana-mana. Gambar hanya diunggah ke Catbox saat kamu menyisipkannya, dan tautannya tersimpan bersama template.",
      "faq.q4": "Apakah bisa di Microsoft Edge?",
      "faq.a4": "Ya. SematIn tersedia di <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge Add-ons</a> — pasang langsung dari tokonya, tanpa Load unpacked.",
      "faq.q5": "Apakah bisa dipakai di HP?",
      "faq.a5": "Belum. SematIn adalah ekstensi Chrome desktop, jadi dipakai di Chrome atau Edge di komputer.",
      "faq.q6": "Di mana saya bisa minta fitur atau lapor bug?",
      "faq.a6": "Melalui Issues di repositori GitHub <a href=\"https://github.com/aidilaryanto/SematIn\" target=\"_blank\" rel=\"noopener\">aidilaryanto/SematIn</a>.",
      "cta.title": "Berhenti mengetik hal yang sama.",
      "cta.sub": "Simpan sekali, pakai berkali-kali — mulai dari template pertamamu hari ini.",
      "cta.button": "Pasang SematIn — Gratis",
      "cta.stores": "Juga tersedia di <a href=\"https://addons.mozilla.org/en-US/firefox/addon/sematin/\" target=\"_blank\" rel=\"noopener\">Firefox</a> dan <a href=\"https://microsoftedge.microsoft.com/addons/detail/cmhpdpdamkmaifjdohneppbbhihinfpp\" target=\"_blank\" rel=\"noopener\">Edge</a>",
      "cta.note": "v2.1.4 • Chrome, Firefox & Edge • Tanpa akun",
      "footer.tagline": "Simpan sekali, gunakan berkali-kali.",
      "footer.nav.aria": "Tautan footer",
      "footer.download": "Unduh",
      "footer.report": "Lapor Bug",
      "footer.copy": "© 2026 SematIn. Dibuat untuk yang sering mengetik hal yang sama.",
      "meta.title": "SematIn — Simpan sekali, gunakan berkali-kali",
      "meta.desc": "SematIn adalah ekstensi Chrome untuk menyimpan template teks sekali, lalu mengisinya ke WhatsApp, Threads, Facebook, dan kolom teks apa pun — lengkap dengan variabel, gambar, dan lampiran. Gratis, tanpa akun.",
      "meta.og.desc": "Ekstensi Chrome untuk template teks yang bisa dipakai berkali-kali. Variabel, gambar, dan sekali klik langsung terisi.",
      "typing.1": "Halo Aidil, terima kasih sudah menghubungi kami…",
      "typing.2": "Dengan hormat, saya melamar posisi Frontliner…",
      "typing.3": "✨ Kabar baik! Pendaftaran sudah dibuka…"
    }
  };

  var currentLang = "en";
  try {
    var savedLang = localStorage.getItem("sematin-site-lang");
    if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
  } catch (e) { /* storage unavailable */ }

  var lines = [];

  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return (key in dict) ? dict[key] : (I18N.en[key] || key);
  }

  var metaDesc = document.querySelector('meta[name="description"]');
  var metaOgTitle = document.querySelector('meta[property="og:title"]');
  var metaOgDesc = document.querySelector('meta[property="og:description"]');

  function applyLang(lang) {
    currentLang = (lang === "id") ? "id" : "en";
    document.documentElement.setAttribute("lang", currentLang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
    document.title = t("meta.title");
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));
    if (metaOgTitle) metaOgTitle.setAttribute("content", t("meta.title"));
    if (metaOgDesc) metaOgDesc.setAttribute("content", t("meta.og.desc"));
    document.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });
    lines = [t("typing.1"), t("typing.2"), t("typing.3")];
    try { localStorage.setItem("sematin-site-lang", currentLang); } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll(".lang-option").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
  });
  applyLang(currentLang);

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Hero preview scaling — the popup iframe is fixed at 470px (the popup's
     real width); scale it down to fit narrow containers. */
  var previewWrap = document.getElementById("preview-frame-wrap");
  var previewFrame = document.getElementById("preview-frame");
  function fitPreview() {
    if (!previewWrap || !previewFrame) { return; }
    var scale = Math.min(1, previewWrap.clientWidth / 470);
    previewFrame.style.setProperty("--preview-scale", scale);
    previewWrap.style.height = (445 * scale) + "px";
  }
  fitPreview();
  window.addEventListener("resize", fitPreview);

  /* Marquee — duplicate content for a seamless loop */
  var track = document.getElementById("marquee-track");
  if (track) { track.innerHTML += track.innerHTML; }

  /* Hero mockup typing — cycles through filled template lines */
  var typedEl = document.getElementById("mockup-fill-typed");
  if (typedEl) {
    var lineIdx = 0, charIdx = 0, deleting = false;
    (function tick() {
      var line = lines[lineIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = line.slice(0, charIdx);
        if (charIdx >= line.length) { deleting = true; setTimeout(tick, 1800); return; }
        setTimeout(tick, 34);
      } else {
        charIdx = Math.max(0, charIdx - 4);
        typedEl.textContent = line.slice(0, charIdx);
        if (charIdx === 0) { deleting = false; lineIdx = (lineIdx + 1) % lines.length; setTimeout(tick, 500); return; }
        setTimeout(tick, 16);
      }
    })();
  }

  /* Interactive demo — fill the template with the typed variables */
  var form = document.getElementById("demo-form");
  var composer = document.getElementById("demo-composer");
  var copyBtn = document.getElementById("demo-copy");
  var lastFilled = "";
  if (form && composer) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nama = (document.getElementById("demo-nama").value || "").trim() || "Nama";
      var posisi = (document.getElementById("demo-posisi").value || "").trim() || "Posisi";
      var tanggal = (document.getElementById("demo-tanggal").value || "").trim() || "Tanggal";
      lastFilled = t("demo.template")
        .replace(/\{\{\s*nama\s*\}\}/g, nama)
        .replace(/\{\{\s*posisi\s*\}\}/g, posisi)
        .replace(/\{\{\s*tanggal\s*\}\}/g, tanggal);
      composer.textContent = "";
      var p = document.createElement("p");
      p.style.margin = "0";
      composer.appendChild(p);
      var i = 0;
      (function type() {
        i = Math.min(lastFilled.length, i + 6);
        p.textContent = lastFilled.slice(0, i);
        if (i < lastFilled.length) { setTimeout(type, 14); }
      })();
      copyBtn.disabled = false;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastFilled) { return; }
      var done = function () {
        copyBtn.textContent = t("demo.copied");
        setTimeout(function () { copyBtn.textContent = t("demo.copy"); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastFilled).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = lastFilled;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* copy unsupported */ }
        document.body.removeChild(ta);
        done();
      }
    });
  }

  /* Bento spotlight — cursor position drives the glow */
  document.querySelectorAll(".spotlight-card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", (e.clientX - rect.left) + "px");
      card.style.setProperty("--spot-y", (e.clientY - rect.top) + "px");
    });
  });
})();
