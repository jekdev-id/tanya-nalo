/* Tanya Nalo — widget chat mengambang tanpa dependensi. Pasang: <script src="/tanya.js" data-bot="Nalo" data-handoff="https://contoh.com/kontak" defer></script>
   Semua teks dirender lewat textContent (aman XSS). */
(function () {
  "use strict";
  const me = document.currentScript || {}, ds = me.dataset || {};
  const BOT = ds.bot || "Nalo", HANDOFF = ds.handoff || "", API = ds.api || "/api/chat";
  const lang = (document.documentElement.lang || "id").startsWith("en") ? "en" : "id";
  const T = lang === "en"
    ? { ask: "Ask " + BOT, ph: "Type a question…", send: "Send", hi: "Hi! I'm " + BOT + ". Ask me anything about this site.", human: "Talk to a human", err: "Sorry, something went wrong. Try again." }
    : { ask: "Tanya " + BOT, ph: "Ketik pertanyaan…", send: "Kirim", hi: "Halo! Aku " + BOT + ". Tanya apa aja soal situs ini.", human: "Ngobrol dengan admin", err: "Maaf, ada gangguan. Coba lagi ya." };
  const css = `#tnFab{position:fixed;right:16px;bottom:16px;z-index:60;border:0;border-radius:999px;padding:12px 18px;font:600 15px system-ui,sans-serif;background:#111;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer}
#tnBox{position:fixed;right:16px;bottom:72px;z-index:61;width:min(360px,calc(100vw - 32px));height:min(520px,70vh);display:none;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;color:#111;box-shadow:0 16px 48px rgba(0,0,0,.28);font:15px/1.45 system-ui,sans-serif}
#tnBox.on{display:flex}#tnLog{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}
.tnM{max-width:85%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}.tnU{align-self:flex-end;background:#111;color:#fff}.tnB{align-self:flex-start;background:#f0f0f2}
#tnF{display:flex;gap:6px;padding:10px;border-top:1px solid #e5e5e8}#tnI{flex:1;min-width:0;border:1px solid #d5d5da;border-radius:12px;padding:9px 11px;font:inherit}#tnS{border:0;border-radius:12px;padding:0 14px;background:#111;color:#fff;font:inherit;cursor:pointer}
.tnH{align-self:flex-start;font-size:13px;color:#06c;text-decoration:underline}
@media (prefers-color-scheme:dark){#tnBox{background:#1b1b1e;color:#eee}.tnB{background:#2a2a2e}#tnI{background:#111;color:#eee;border-color:#3a3a3f}#tnF{border-color:#333}#tnFab,#tnS,.tnU{background:#f2f2f2;color:#111}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const fab = document.createElement("button"); fab.id = "tnFab"; fab.type = "button"; fab.textContent = T.ask;
  const box = document.createElement("div"); box.id = "tnBox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", T.ask);
  box.innerHTML = '<div id="tnLog" aria-live="polite"></div><div id="tnF"><input id="tnI" maxlength="500" autocomplete="off"><button id="tnS" type="button"></button></div>';
  document.body.append(fab, box);
  const log = box.querySelector("#tnLog"), inp = box.querySelector("#tnI"), btn = box.querySelector("#tnS");
  inp.placeholder = T.ph; btn.textContent = T.send;
  const hist = [];
  function add(text, who) { const m = document.createElement("div"); m.className = "tnM " + (who === "u" ? "tnU" : "tnB"); m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; }
  function handoff() { if (!HANDOFF) return; const a = document.createElement("a"); a.className = "tnH"; a.href = HANDOFF; a.target = "_blank"; a.rel = "noopener"; a.textContent = T.human; log.appendChild(a); }
  fab.onclick = () => { box.classList.toggle("on"); if (box.classList.contains("on")) { if (!log.childElementCount) add(T.hi, "b"); inp.focus(); } };
  async function send() {
    const text = inp.value.trim(); if (!text || btn.disabled) return;
    inp.value = ""; add(text, "u"); btn.disabled = true; const wait = add("…", "b");
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text, history: hist.slice(-6), lang }) }).then(x => x.json());
      wait.textContent = r.ok ? r.reply : (r.error || T.err);
      if (r.ok) { hist.push({ role: "user", content: text }, { role: "assistant", content: r.reply }); if (r.admin) handoff(); }
    } catch (e) { wait.textContent = T.err; }
    btn.disabled = false; inp.focus();
  }
  btn.onclick = send; inp.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("on"); });
})();
