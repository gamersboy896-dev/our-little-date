const app = document.getElementById("app");
const store = (k, v, s = localStorage) => { try { return v === undefined ? JSON.parse(s.getItem(k)) : s.setItem(k, JSON.stringify(v)); } catch { return null; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let names = store("names") || ["Pemain 1", "Pemain 2"];
let used = store("used", undefined, sessionStorage) || {};
let S = {}; // status permainan aktif

const GAMES = {
  tod: ["🎲", "Truth or Dare", "Jujur atau berani"],
  jar: ["🫙", "Question Jar", "Ambil cerita dari toples"],
  quiz: ["💡", "Couple Quiz", "Seberapa kenal kalian?"],
  never: ["🙈", "Never Have I Ever", "Siapa yang pernah?"]
};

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
  quiz: () => { const a = S.turn % 2, b = 1 - a, who = esc(names[a]), other = esc(names[b]);
    if (S.turn >= DATA.quiz.length) return card(`<p class="big">Selesai!</p>${names.map((n, i) => `<p>${esc(n)}: ${S.score[i]} dari ${DATA.quiz.length / 2} poin</p>`).join("")}<p class="muted">Yang belum tertebak bisa jadi bahan ngobrol.</p>`) + `<div class="row">${btn("Main lagi", "again")}</div>`;
    const q = `<p class="big">${S.text.replace("{n}", other)}</p>`;
    const step = [
      `${q}<p>${who} menebak:</p><input id="in" aria-label="Tebakan">${btn("Kunci tebakan", "guess")}`,
      `<p>Serahkan HP ke ${other}.</p>${q}<input id="in" aria-label="Jawaban sebenarnya">${btn("Buka jawaban", "answer")}`,
      `${q}<p>Tebakan: <b>${esc(S.guess)}</b></p><p>Jawaban: <b>${esc(S.real)}</b></p><div class="row">${btn("Benar", "score", 1)}${btn("Hampir", "score", .5)}${btn("Belum", "score", 0, "ghost")}</div>`][S.step];
    return `<progress value="${S.turn}" max="${DATA.quiz.length}"></progress><p class="muted">Pertanyaan ${S.turn + 1} dari ${DATA.quiz.length}</p>` + card(step) + `<div class="row">${btn("Lewati", "score", 0, "ghost")}${btn("Ulang kuis", "again", "ask", "ghost")}</div>`; }
};
const render = () => { const r = S.page; app.innerHTML = (r === "home" ? "" : `<p><a class="btn ghost" href="#">← Beranda</a></p><h2>${GAMES[r][1]}</h2>`) + VIEW[r](); };

const ACT = {
  random: () => { const k = Object.keys(GAMES); location.hash = k[Math.random() * k.length | 0]; },
  cat: v => { S.cat = v; S.text = ""; },
  turn: v => { S.turn = +v; S.text = ""; },
  tod: v => { S.type = v; S.text = draw(`tod-${S.cat}-${v}`, DATA.tod[S.cat][v]); },
  done: () => { S.turn = 1 - S.turn; S.text = ""; },
  jar: () => { S.text = draw("jar-" + S.cat, DATA.jar[S.cat]); render(); document.getElementById("jar").classList.add("shake"); return false; },
  simple: () => { S.text = draw("never-" + S.cat, DATA.never[S.cat]); },
  guess: () => { S.guess = document.getElementById("in").value.trim() || "(kosong)"; S.step = 1; },
  answer: () => { S.real = document.getElementById("in").value.trim() || "(kosong)"; S.step = 2; },
  score: v => { S.score[S.turn % 2] += +v; S.turn++; S.step = 0; if (S.turn < DATA.quiz.length) S.text = draw("quiz", DATA.quiz); },
  again: v => { if (v && !confirm("Ulang kuis? Skor akan hilang.")) return false; delete used.quiz; start(); },
  reset: v => { if (!confirm("Reset kartu di kategori ini?")) return false; delete used[v]; store("used", used, sessionStorage); S.text = ""; }
};
function start() {
  const hash = location.hash.slice(1);
  const page = GAMES[hash] && VIEW[hash] ? hash : "home";
  S = {page, turn: 0, step: 0, score: [0, 0], text: "", cat: {tod: "Sweet", jar: "Memories", never: "Funny"}[page]};
  if (page === "quiz") S.text = draw("quiz", DATA.quiz);
  render(); scrollTo(0, 0);
}
app.addEventListener("click", e => { const el = e.target.closest("[data-a]"); if (el && ACT[el.dataset.a](el.dataset.v) !== false) render(); });
app.addEventListener("input", e => { const d = e.target.dataset;
  if (d.name) { names[d.name] = e.target.value || `Pemain ${+d.name + 1}`; store("names", names); } });
document.getElementById("theme").onclick = () => store("dark", document.body.classList.toggle("dark"));
if (store("dark")) document.body.classList.add("dark");
addEventListener("hashchange", start);
start();
