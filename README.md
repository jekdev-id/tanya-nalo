# Tanya Nalo

**ID** · Widget chat AI ringan untuk situs statis. Satu file JS (`public/tanya.js`, tanpa dependensi) + satu Pages Function (`/api/chat`) yang memakai Cloudflare Workers AI. Bot hanya menjawab dari fakta di `src/faq.js`, punya jawaban FAQ cadangan saat AI mati/kuota habis, menyaring nomor telepon/link WA dari jawaban, dan mengalihkan bukti bayar/keluhan ke admin manusia.

**EN** · A lightweight AI chat widget for static sites. One dependency-free JS file plus one Pages Function using Cloudflare Workers AI. The bot answers only from the facts in `src/faq.js`, falls back to keyword FAQ answers when AI is unavailable, filters phone numbers/WA links from replies, and hands payment proofs/complaints to a human.

Dipakai di / used on: https://sejutapikselnalar.pages.dev (versi yang terhubung ke database pesanan ada di repo `sejuta-piksel-nalar`).

## Stack
Cloudflare Pages + Pages Functions · Workers AI (`@cf/aisingapore/gemma-sea-lion-v4-27b-it`, bisa diganti lewat `CHAT_MODEL`) · Vanilla JS

## Pakai / Usage
1. Edit `src/faq.js` (nama situs, fakta, FAQ).
2. Lokal: `npm install && cp wrangler.toml.example wrangler.toml && npm test && npm run dev`
3. Deploy: `npx wrangler pages deploy public --project-name <project-kamu>` (Workers AI binding `AI` aktif lewat `wrangler.toml`).
4. Pasang di situs mana pun yang di-hosting di project yang sama:
```html
<script src="/tanya.js" data-bot="Nalo" data-handoff="https://contoh.com/kontak" defer></script>
```

## Catatan
- Rate limit bawaan per isolate (sederhana). Untuk trafik besar, ganti dengan KV/D1/Durable Objects.
- Workers AI punya kuota gratis harian; di atasnya berbayar sesuai akun Cloudflare-mu.

## Lisensi
MIT © 2026 JekDev — lihat `LICENSE`.
