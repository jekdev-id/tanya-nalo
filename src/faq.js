// Isi FAQ di sini. Bot HANYA boleh menjawab dari fakta ini (plus jawaban cadangan tanpa AI).
// Edit sesuai situsmu. Setiap entri: kata kunci (regex) + jawaban ID/EN.
export const SITE = {
  name: "Toko Contoh",          // nama situs/usaha
  bot: "Nalo",                   // nama maskot/bot
  handoff: "Chat admin",         // label tombol ke manusia (live chat / form / DM)
};

export const FACTS = [
  "Toko Contoh menjual produk digital dan menerima pesanan lewat situs ini.",
  "Jam layanan admin: Senin–Jumat 09.00–17.00 WIB.",
  "Pembayaran lewat QRIS; nominal tampil otomatis setelah pesanan dibuat.",
  "Status pesanan bisa dicek di menu Cek pesanan memakai kode pesanan.",
  "Saat ini tidak ada diskon atau promo.",
];

export const FAQ = [
  { re: /harga|berapa|biaya|price|cost|how much/i,
    id: "Harga tiap produk tertera di halaman produknya ya.",
    en: "Each product's price is shown on its product page." },
  { re: /bayar|qris|pembayaran|pay|payment/i,
    id: "Setelah pesan, muncul QRIS dengan nominal yang sudah pas. Scan pakai e-wallet atau m-banking apa pun.",
    en: "After you order, a QRIS code appears with the exact amount. Scan it with any e-wallet or banking app." },
  { re: /cek|status|kode|check|track/i,
    id: "Buka menu Cek pesanan lalu masukkan kode pesananmu.",
    en: "Open Check order and enter your order code." },
  { re: /jam|buka|layanan|hours|open/i,
    id: "Admin aktif Senin–Jumat 09.00–17.00 WIB.",
    en: "Admins are available Mon–Fri, 09:00–17:00 (UTC+7)." },
];

// Kata yang langsung dialihkan ke admin manusia
export const ADMIN_RE = /\b(bukti|transfer|sudah\s*bayar|refund|komplain|keluhan|penipu|scam|batal|cancel|proof|receipt|already\s*paid|complain|fraud|invoice|nego\w*)\b/i;
