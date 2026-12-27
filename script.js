const app = document.getElementById("app");
const store = (k, v, s = localStorage) => { try { return v === undefined ? JSON.parse(s.getItem(k)) : s.setItem(k, JSON.stringify(v)); } catch { return null; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let names = store("names") || ["Pemain 1", "Pemain 2"];
let used = store("used", undefined, sessionStorage) || {};
let S = {}; // status permainan aktif

const GAMES = {tod:["🎲","Truth or Dare","Jujur atau berani"], wyr:["⚖️","Would You Rather","Pilih satu dari dua"], jar:["🫙","Question Jar","Ambil cerita dari toples"], quiz:["💡","Couple Quiz","Seberapa kenal kalian?"], never:["🙈","Never Have I Ever","Siapa yang pernah?"], tot:["🌓","This or That","Jawab cepat"], photo:["📷","Photo Challenge","Buat kenangan baru"], note:["💌","A Little Note","Surat kecil untuknya"]};

// Ambil kartu acak tanpa pengulangan sampai satu putaran habis
function draw(key, list) {
  let seen = used[key] || [];
  if (seen.length >= list.length) seen = [];
  const rest = list.filter(x => !seen.includes(x));
  const pick = rest[Math.random() * rest.length | 0];
  used[key] = [...seen, pick];
  store("used", used, sessionStorage);
  return pick;
}
const btn = (label, act, arg = "", cls = "") => `<button class="btn ${cls}" data-a="${act}" data-v="${esc(arg)}">${label}</button>`;
const tabs = list => `<div class="row">${list.map(c => btn(c, "cat", c, c === S.cat ? "on" : "ghost")).join("")}</div>`;
const progress = (key, list) => { const n = (used[key] || []).length; return `<progress value="${n}" max="${list.length}"></progress><p class="muted">${n} dari ${list.length} kartu dipakai${n === list.length ? ". Kartu berikutnya memulai putaran baru." : ""}</p><div class="row">${btn("Reset kartu", "reset", key, "ghost")}</div>`; };
const card = (html, cls = "") => `<div class="card ${cls}">${html}</div>`;

const VIEW = {
  home: () => `<h1>A little game, a little laughter, and a lovely day together.</h1>
    <p class="muted">Permainan kecil untuk kencan atau piknik. Cukup satu HP, main bergantian.</p>
    <div class="names">${names.map((n, i) => `<input data-name="${i}" value="${esc(n)}" maxlength="20" aria-label="Nama pemain ${i + 1}">`).join("")}</div>
    <nav class="menu">${Object.entries(GAMES).map(([k, g]) => `<a href="#${k}">${g[0]}<b>${g[1]}</b><span class="muted">${g[2]}</span></a>`).join("")}</nav>
    <div class="row">${btn("Pilihkan permainan acak", "random")}</div>`,
  tod: () => { const key = `tod-${S.cat}-${S.type}`, list = DATA.tod[S.cat][S.type || "truth"];
    return tabs(Object.keys(DATA.tod)) + `<p class="muted">Giliran</p><div class="row">${names.map((n, i) => btn(esc(n), "turn", i, i === S.turn ? "on" : "ghost")).join("")}</div>` +
    card(S.text ? `<span class="muted">${S.type === "truth" ? "Truth" : "Dare"} untuk ${esc(names[S.turn])}</span><p class="big">${S.text}</p>` : `<p class="big">${esc(names[S.turn])}, pilih Truth atau Dare</p>`) +
    `<div class="row">${btn("Truth", "tod", "truth")}${btn("Dare", "tod", "dare")}</div>` +
    (S.text ? `<div class="row">${btn("Lewati", "tod", S.type, "ghost")}${btn("Selesai, gantian", "done")}</div>${progress(key, list)}` : ""); },
  jar: () => tabs(Object.keys(DATA.jar)) + `<div class="jar" id="jar">♡</div>` + card(`<p class="big">${S.text || "Ada cerita menunggu di dalam toples."}</p>`) +
    `<div class="row">${btn(S.text ? "Ambil berikutnya" : "Ambil kartu", "jar")}</div>` + progress("jar-" + S.cat, DATA.jar[S.cat]),
  never: () => tabs(Object.keys(DATA.never)) + card(`<p class="big">${S.text || "Yang pernah melakukannya, ceritakan!"}</p>`) +
    `<div class="row">${btn(S.text ? "Berikutnya" : "Mulai", "simple")}</div>` + progress("never-" + S.cat, DATA.never[S.cat]),
  photo: () => card(`<p class="big">${S.text || "Siapkan kamera HP kalian."}</p>`) +
    `<div class="row">${btn(S.text ? "Tantangan lain" : "Ambil tantangan", "simple")}</div>` + progress("photo", DATA.photo),
  wyr: () => choice("wyr"), tot: () => choice("tot"),
  quiz: () => { const a = S.turn % 2, b = 1 - a, who = esc(names[a]), other = esc(names[b]);
    if (S.turn >= DATA.quiz.length) return card(`<p class="big">Selesai!</p>${names.map((n, i) => `<p>${esc(n)}: ${S.score[i]} dari ${DATA.quiz.length / 2} poin</p>`).join("")}<p class="muted">Yang belum tertebak bisa jadi bahan ngobrol.</p>`) + `<div class="row">${btn("Main lagi", "again")}</div>`;
    const q = `<p class="big">${S.text.replace("{n}", other)}</p>`;
    const step = [
      `${q}<p>${who} menebak:</p><input id="in" aria-label="Tebakan">${btn("Kunci tebakan", "guess")}`,
      `<p>Serahkan HP ke ${other}.</p>${q}<input id="in" aria-label="Jawaban sebenarnya">${btn("Buka jawaban", "answer")}`,
      `${q}<p>Tebakan: <b>${esc(S.guess)}</b></p><p>Jawaban: <b>${esc(S.real)}</b></p><div class="row">${btn("Benar", "score", 1)}${btn("Hampir", "score", .5)}${btn("Belum", "score", 0, "ghost")}</div>`][S.step];
    return `<progress value="${S.turn}" max="${DATA.quiz.length}"></progress><p class="muted">Pertanyaan ${S.turn + 1} dari ${DATA.quiz.length}</p>` + card(step) + `<div class="row">${btn("Lewati", "score", 0, "ghost")}${btn("Ulang kuis", "again", "ask", "ghost")}</div>`; },
  note: () => { const n = S.note;
    if (S.mode === "closed") return `<p class="muted">Ada surat untukmu.</p><button class="card envelope" data-a="open" aria-label="Buka surat">💌</button>`;
    if (S.mode === "open") return card(`<h2>${esc(n[0])}</h2><p>${esc(n[1])}</p><p class="big">${esc(n[2])}</p>`, "letter") + `<div class="row">${btn("Edit", "edit", "", "ghost")}${btn("Salin tautan", "share")}</div><p class="muted" id="msg">Siapa pun yang punya tautan ini bisa membaca suratnya.</p>`;
    return ["Judul", "Isi pesan", "Dari"].map((l, i) => i === 1 ? `<textarea rows="8" data-note="1" aria-label="${l}" placeholder="${l}">${esc(n[1])}</textarea>` : `<input data-note="${i}" value="${esc(n[i])}" aria-label="${l}" placeholder="${l}">`).join("") + `<div class="row">${btn("Lihat surat", "open")}</div>`; }
};
function choice(key) {
  const done = S.picks.length === 2;
  let body = `<p class="big">Siap memilih?</p>`;
  if (S.text) body = done
    ? `<p class="big">${S.picks[0] === S.picks[1] ? "Kalian sepakat ♡" : "Beda pilihan. Ceritakan alasannya!"}</p>${names.map((n, i) => `<p>${esc(n)}: <b>${S.picks[i]}</b></p>`).join("")}`
    : `<span class="muted">Giliran ${esc(names[S.picks.length])} (jangan diintip)</span>${S.text.split(" | ").map(o => btn(o, "pick", o, "choice")).join("")}`;
  return card(body) + `<div class="row">${btn(S.text ? "Kartu berikutnya" : "Mulai", "choice")}</div>` + progress(key, DATA[key]);
}
const render = () => { const r = S.page; app.innerHTML = (r === "home" ? "" : `<p><a class="btn ghost" href="#">← Beranda</a></p><h2>${GAMES[r][1]}</h2>`) + VIEW[r](); };

const ACT = {
  random: () => { const k = Object.keys(GAMES).filter(k => k !== "note"); location.hash = k[Math.random() * k.length | 0]; },
  cat: v => { S.cat = v; S.text = ""; },
  turn: v => { S.turn = +v; S.text = ""; },
  tod: v => { S.type = v; S.text = draw(`tod-${S.cat}-${v}`, DATA.tod[S.cat][v]); },
  done: () => { S.turn = 1 - S.turn; S.text = ""; },
  jar: () => { S.text = draw("jar-" + S.cat, DATA.jar[S.cat]); render(); document.getElementById("jar").classList.add("shake"); return false; },
  simple: () => { S.text = S.page === "photo" ? draw("photo", DATA.photo) : draw("never-" + S.cat, DATA.never[S.cat]); },
  choice: () => { S.text = draw(S.page, DATA[S.page]); S.picks = []; },
  pick: v => { S.picks.push(v); },
  guess: () => { S.guess = document.getElementById("in").value.trim() || "(kosong)"; S.step = 1; },
  answer: () => { S.real = document.getElementById("in").value.trim() || "(kosong)"; S.step = 2; },
  score: v => { S.score[S.turn % 2] += +v; S.turn++; S.step = 0; if (S.turn < DATA.quiz.length) S.text = draw("quiz", DATA.quiz); },
  again: v => { if (v && !confirm("Ulang kuis? Skor akan hilang.")) return false; delete used.quiz; start(); },
  reset: v => { if (!confirm("Reset kartu di kategori ini?")) return false; delete used[v]; store("used", used, sessionStorage); S.text = ""; S.picks = []; },
  open: () => { S.mode = "open"; },
  edit: () => { S.mode = "edit"; },
  share: () => { const url = location.href.split("#")[0] + "#surat=" + encodeURIComponent(JSON.stringify(S.note));
    const msg = document.getElementById("msg");
    Promise.resolve().then(() => navigator.clipboard.writeText(url)).then(() => msg.textContent = "Tautan tersalin.", () => prompt("Salin tautan ini:", url));
    return false; }
};
function start() {
  const hash = location.hash.slice(1);
  let note = null;
  if (hash.startsWith("surat=")) try { note = JSON.parse(decodeURIComponent(hash.slice(6))); } catch {}
  const page = Array.isArray(note) ? "note" : VIEW[hash] ? hash : "home";
  S = {page, turn: 0, step: 0, score: [0, 0], picks: [], text: "", cat: {tod: "Sweet", jar: "Memories", never: "Funny"}[page],
    mode: note ? "closed" : "edit", note: note || store("note") || ["Untuk kamu ♡", "Terima kasih sudah menemani hari ini.", "Dari aku"]};
  if (page === "quiz") S.text = draw("quiz", DATA.quiz);
  render(); scrollTo(0, 0);
}
app.addEventListener("click", e => { const el = e.target.closest("[data-a]"); if (el && ACT[el.dataset.a](el.dataset.v) !== false) render(); });
app.addEventListener("input", e => { const d = e.target.dataset;
  if (d.name) { names[d.name] = e.target.value || `Pemain ${+d.name + 1}`; store("names", names); }
  if (d.note) { S.note[d.note] = e.target.value; store("note", S.note); } });
document.getElementById("theme").onclick = () => store("dark", document.body.classList.toggle("dark"));
if (store("dark")) document.body.classList.add("dark");
addEventListener("hashchange", start);
start();
