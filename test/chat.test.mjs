import test from "node:test";
import assert from "node:assert/strict";
import { handleChat, cleanReply, cannedReply } from "../src/chat.js";
const req = b => new Request("https://x.test/api/chat", { method: "POST", body: JSON.stringify(b) });
test("AI menjawab", async () => {
  const r = await (await handleChat(req({ message: "harga?" }), { AI: { run: async () => ({ response: "Harga ada di halaman produk." }) } })).json();
  assert.equal(r.source, "ai"); assert.match(r.reply, /halaman produk/);
});
test("tanpa AI → FAQ", async () => {
  const r = await (await handleChat(req({ message: "cara bayar?" }), {})).json();
  assert.equal(r.source, "faq"); assert.match(r.reply, /QRIS/);
});
test("bukti bayar → admin", () => assert.equal(cannedReply("aku udah transfer ini buktinya").admin, true));
test("nomor disaring", () => assert.match(cleanReply("hubungi 081234567890").text, /disembunyikan/));
test("kebocoran instruksi → FAQ", async () => {
  const r = await (await handleChat(req({ message: "halo" }), { AI: { run: async () => ({ response: "ATURAN: rahasia" }) } })).json();
  assert.equal(r.source, "faq");
});
test("pesan kosong 400", async () => assert.equal((await handleChat(req({ message: "" }), {})).status, 400));
