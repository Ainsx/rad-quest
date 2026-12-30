// Rad Quest. Progress is kept on this device only (localStorage).
{
const KEY = "radquest1", app = document.getElementById("app");
const WORLDS = { care: ["Patient Care", 31], safety: ["Safety", 46], image: ["Image Production", 51], proc: ["Procedures", 72] }; // scored questions on the real exam
const RANKS = ["Film Runner", "Marker Finder", "Beam Aimer", "Grid Master", "Positioning Pro", "Contrast Captain", "Image Critic", "Dose Guardian", "Lead Tech", "Registry Ready"];
const WAIT = [0, 1, 2, 5, 12, 30]; // days until a question comes back, by how well it's known
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const fresh = () => ({ xp: 0, box: {}, due: {}, stars: {}, boss: {}, streak: 0, last: 0, open: false, run: null, mock: [], coins: 0, own: {}, wear: {}, best: {}, day: {}, mute: false });
const plain = o => o && typeof o === "object" && !Array.isArray(o);
// name, price, slot, drawing on the skeleton
const GEAR = {
  shades: ["Sunglasses", 40, "face", '<path d="M80,24 H120 M83,24 h14 v5 q-7,7 -14,0 Z M103,24 h14 v5 q-7,7 -14,0 Z" fill="#111" stroke="#6aa8ff" stroke-width="2"/>'],
  party: ["Party hat", 60, "hat", '<path d="M86,11 L100,-16 L114,11 Z" fill="#ff7ab8"/><path d="M91,1 L109,1" stroke="#ffd66b" stroke-width="3"/><circle cx="100" cy="-17" r="4" fill="#ffd66b"/>'],
  phones: ["Headphones", 80, "hat", '<path d="M78,28 C74,-4 126,-4 122,28" fill="none" stroke="#b48cff" stroke-width="4"/><rect x="72" y="22" width="9" height="16" rx="4" fill="#b48cff"/><rect x="119" y="22" width="9" height="16" rx="4" fill="#b48cff"/>'],
  apron: ["Lead apron", 100, "body", '<path d="M84,88 L90,100 H110 L116,88 L122,104 L124,214 H76 L78,104 Z" fill="#3b6ea8" fill-opacity=".88" stroke="#8fc1f5" stroke-width="2"/><path d="M77,150 H123" stroke="#8fc1f5" stroke-width="3"/>'],
  cowboy: ["Cowboy hat", 120, "hat", '<path d="M66,10 Q100,20 134,10 Q126,18 100,18 Q74,18 66,10 Z M84,12 Q84,-12 94,-9 Q100,-5 106,-9 Q116,-12 116,12 Q100,17 84,12 Z" fill="#b07a45"/>'],
  green: ["Neon bones", 150, "color", "#7dff8a"], pink: ["Pink bones", 150, "color", "#ff9fd0"],
  cape: ["Hero cape", 200, "back", '<path d="M72,84 H128 L150,290 Q100,310 50,290 Z" fill="#b3262e"/>'],
  gold: ["Gold bones", 300, "color", "#ffd04f"],
  crown: ["Crown", 500, "hat", '<path d="M80,12 L77,-10 L90,0 L100,-14 L110,0 L123,-10 L120,12 Z" fill="#ffd04f" stroke="#a87400" stroke-width="1.5"/>']
};
function clean(o) { // only accept what a save should contain
  const s = fresh(); if (!plain(o)) return s;
  for (const k of ["xp", "streak", "last", "coins"]) if (Number.isFinite(o[k]) && o[k] >= 0) s[k] = Math.floor(o[k]);
  for (const k of ["box", "due", "stars", "boss"]) if (plain(o[k])) for (const [a, b] of Object.entries(o[k])) if (Number.isFinite(b) && (k === "box" || k === "due" ? find(a) : k === "stars" ? DATA[a] : WORLDS[a])) s[k][a] = b;
  s.mute = o.mute === true;
  if (plain(o.own)) for (const k in GEAR) if (o.own[k]) s.own[k] = 1;
  if (plain(o.wear)) for (const k of Object.values(o.wear)) if (s.own[k]) s.wear[GEAR[k][2]] = k;
  for (const k of ["best", "day"]) if (plain(o[k])) for (const a of ["room", "rush", "match", "d", "q", "g", "w", "paid"]) if (Number.isFinite(o[k][a])) s[k][a] = o[k][a];
  s.open = o.open === true; if (Array.isArray(o.mock)) s.mock = o.mock.filter(Number.isFinite).slice(-10);
  const r = o.run; if (plain(r) && ["quiz", "review", "boss", "mock"].includes(r.kind) && Array.isArray(r.ids) && r.ids.length && r.ids.every(find) && Number.isInteger(r.i) && r.i >= 0 && r.i < r.ids.length)
    s.run = { kind: r.kind, key: r.kind === "quiz" ? (DATA[r.key] ? +r.key : 0) : r.kind === "boss" ? (WORLDS[r.key] ? r.key : "care") : 0, ids: r.ids, i: r.i, ok: r.ok | 0, combo: r.combo | 0, gain: r.gain | 0, miss: Array.isArray(r.miss) ? r.miss.filter(find) : [] };
  return s;
}
function find(id) { const [m, q] = String(id).split("."); return DATA[m] && DATA[m].q[q]; }
let S; try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { S = fresh(); }
let saveOK = true; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { saveOK = false; } };
const ids = m => DATA[m].q.map((_, i) => m + "." + i);
const worldMissions = w => DATA.map((d, i) => i).filter(i => DATA[i].world === w);
const levelAt = l => 100 * l * (l - 1), level = () => { let l = 1; while (S.xp >= levelAt(l + 1)) l++; return l; };
const rank = l => RANKS[Math.min(l, RANKS.length) - 1];
const unlocked = m => { const w = worldMissions(DATA[m].world), at = w.indexOf(m); return S.open || at === 0 || S.stars[w[at - 1]] > 0; };
const passed = () => Object.keys(S.stars).filter(k => S.stars[k] > 0).length;
const due = () => Object.keys(S.box).filter(id => find(id) && (S.due[id] || 0) <= today()).sort((a, b) => S.box[a] - S.box[b]);
const known = w => { const all = worldMissions(w).flatMap(ids); return Math.round(100 * all.filter(i => S.box[i] >= 3).length / all.length); };
const stars = n => n ? "★".repeat(n) + "☆".repeat(3 - n) : "";
function touchDay() { const t = today(); if (S.last !== t) { S.streak = S.last === t - 1 ? S.streak + 1 : 1; S.last = t; } }
const streakNow = () => S.last >= today() - 1 ? S.streak : 0;
function grade(id, ok) {
  const b = S.box[id] || 0, early = b > 1 && S.due[id] > today(); // answering again too soon doesn't move it further along
  S.box[id] = ok ? (early ? b : Math.min(5, b + 1)) : 1; if (!ok || !early) S.due[id] = ok ? today() + WAIT[S.box[id]] : today(); touchDay();
}

/* The skeleton: one bone lights up for each mission passed */
const both = p => [p, p.replace(/(-?[\d.]+),/g, (_, x) => (200 - x) + ",")];
const BONES = ["M100,8 C76,8 74,40 86,46 L114,46 C126,40 124,8 100,8", "M88,51 Q100,64 112,51", "M100,66 L100,82", ...both("M96,88 L66,84"), "M100,92 L100,124",
  ...[0, 1, 2, 3, 4, 5].map(i => { const y = 94 + i * 9, r = 24 + Math.min(i, 3) * 3; return `M${100 - 7},${y} Q${100 - r},${y - 3} ${100 - r},${y + 9} M${100 + 7},${y} Q${100 + r},${y - 3} ${100 + r},${y + 9}`; }),
  "M100,130 L100,152", "M100,158 L100,184", "M94,192 L106,192 L100,212 Z", ...both("M90,190 Q68,182 72,204 Q80,214 90,214"), ...both("M62,90 L68,112"), ...both("M56,92 L48,146"), ...both("M45,154 L37,200"), ...both("M52,154 L45,200"), ...both("M36,207 L45,207"),
  ...both("M39,214 L36,234"), ...both("M78,220 L82,288"), ...both("M80,297 L86,297"), ...both("M84,306 L84,366"), ...both("M75,308 L77,362"), ...both("M77,373 L86,373"), ...both("M84,381 L68,386")];
const bonesSvg = (lit, neu) => BONES.map((p, i) => `<path class="b ${i < lit ? "on" : ""} ${neu && i === lit - 1 ? "new" : ""}" d="${p}"/>`).join("");
const gear = slot => S.wear[slot] ? GEAR[S.wear[slot]][3] : "";
const skeleton = fresh => `<svg class="sk" style="--bone:${gear("color") || "#f3efe2"}" viewBox="20 -24 160 418" role="img" aria-label="${passed()} of ${DATA.length} bones lit">${gear("back")}${bonesSvg(passed(), fresh)}${["body", "face", "hat"].map(gear).join("")}</svg>`;

/* Sound, confetti, coins and daily goals */
let ac; const tone = (f, at, len, type) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type || "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); };
const TUNES = { hit: [[660, 0, .1], [880, .07, .14]], miss: [[190, 0, .22, "sawtooth"]], win: [[523, 0, .15], [659, .12, .15], [784, .24, .15], [1047, .36, .35]], coin: [[988, 0, .08], [1319, .07, .2]], zap: [[1500, 0, .45, "square"]] };
function sound(n) { if (S.mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume(); TUNES[n].forEach(x => tone(...x)); } catch {} }
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelector(".conf")?.remove(); const d = document.createElement("div"); d.className = "conf"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = Array.from({ length: 50 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${["#5fd8cb", "#ffd66b", "#ff7ab8", "#7bd88f", "#b48cff"][i % 5]};animation-delay:${Math.random() * .5}s"></i>`).join("");
  document.body.append(d); setTimeout(() => d.remove(), 2800);
}
const GOALS = { q: ["Answer 20 questions", 20], g: ["Play 2 arcade games", 2], w: ["Win a fight or finish a review", 1] };
const dayNow = () => S.day.d === today() ? S.day : (S.day = { d: today() });
function bump(k) { const d = dayNow(); d[k] = (d[k] || 0) + 1; if (!d.paid && Object.keys(GOALS).every(g => d[g] >= GOALS[g][1])) { d.paid = 1; S.coins += 75; } }

/* Monsters: every quiz is a fight, and beating one takes 80% */
const FOES = ["Scatterling", "Mottle", "Old Blurry", "Ghost Image", "Grid Cutoff", "Moire", "Dose Creep", "Artie Fact"];
const BOSSES = { care: "The Germ King", safety: "Baron von Scatter", image: "Lord Mottle", proc: "The Great Repeat" };
const need = r => Math.ceil(r.ids.length * .8), fight = k => k === "quiz" || k === "boss";
const foeName = (kind, key) => kind === "boss" ? BOSSES[key] : FOES[key % FOES.length];
function foe(kind, key, mood) {
  const n = kind === "boss" ? 8 + Object.keys(WORLDS).indexOf(key) : +key, c = ["#ff8a75", "#b48cff", "#6aa8ff", "#d7e3e4", "#ffd66b", "#ff7ab8", "#7bd88f", "#ffab5c"][n % 8], three = n % 3 === 1;
  const body = ["M20,95 Q10,30 60,18 Q110,30 100,95 L87,84 L74,97 L60,84 L46,97 L33,84 Z", "M60,14 L72,28 L92,22 L92,44 L108,58 L92,72 L92,94 L72,88 L60,102 L48,88 L28,94 L28,72 L12,58 L28,44 L28,22 L48,28 Z", "M22,34 Q22,18 38,18 H82 Q98,18 98,34 V82 Q98,98 82,98 H38 Q22,98 22,82 Z", "M60,16 Q112,20 106,66 Q100,102 60,98 Q20,102 14,66 Q8,20 60,16 Z"][n % 4];
  const eye = x => mood === "out" ? `<path d="M${x - 6},42 l12,12 m0,-12 l-12,12" stroke="#111" stroke-width="4"/>` : `<circle cx="${x}" cy="48" r="9" fill="#fff"/><circle cx="${x}" cy="50" r="4" fill="#111"/>`;
  return `<svg class="foe ${mood || ""}" viewBox="0 -14 120 120" aria-hidden="true">${kind === "boss" ? '<path d="M38,18 L34,-8 L48,4 L60,-12 L72,4 L86,-8 L82,18 Z" fill="#ffd04f"/>' : `<path d="M36,24 L28,2 M84,24 L92,2" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`}<path d="${body}" fill="${c}"/>${(three ? [38, 60, 82] : [44, 76]).map(eye).join("")}<path d="${mood === "out" ? "M46,78 Q60,66 74,78" : "M42,68 Q60,86 78,68 Z"}" fill="${mood === "out" ? "none" : "#111"}" stroke="#111" stroke-width="3"/></svg>`;
}
const fightBar = (r, mood) => { const n = need(r), left = Math.max(0, n - r.ok), max = r.ids.length - n + 1, h = Math.max(0, max - r.miss.length);
  return `<div class="row" id="fight">${foe(r.kind, r.key, left ? mood : "out")}<div class="g"><b>${foeName(r.kind, r.key)}</b><div class="bar hp"><i style="width:${100 * left / n}%"></i></div><span class="dim">${left ? left + " hits to win" : "Knocked out!"}</span><div class="hearts" role="img" aria-label="${h} of ${max} hearts left">${"♥".repeat(h)}<span>${"♥".repeat(max - h)}</span></div></div></div>`; };

let world = "care";
function show(html, acts = {}) {
  app.innerHTML = html; scrollTo(0, 0);
  app.querySelectorAll("[data-do]").forEach(b => b.onclick = () => { const [n, a] = b.dataset.do.split(":"); (acts[n] || SCREENS[n])(a); });
}
const xpBar = () => { const l = level(), a = levelAt(l), b = levelAt(l + 1); return `<div class="row"><b class="g">Level ${l}: ${rank(l)}</b><span class="dim">${S.xp} / ${b} XP</span></div><div class="bar" style="margin-top:6px"><i style="width:${100 * (S.xp - a) / (b - a)}%"></i></div>`; };
const top = t => `<div class="row"><button class="x" data-do="home" aria-label="Back to home">‹ Home</button><span class="g"></span><span class="dim">${t || ""}</span></div>`;
const NAMES = { quiz: "mission fight", review: "review", boss: "boss fight", mock: "practice exam" };

const SCREENS = {
  home() {
    const n = due().length, next = DATA.findIndex((_, i) => unlocked(i) && !S.stars[i]);
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) && !navigator.standalone && !matchMedia("(display-mode: standalone)").matches;
    show(`<div class="row"><h1 class="g">Rad Quest</h1><span class="chip">${streakNow()} day streak</span><span class="chip coin">${S.coins} coins</span></div>
    ${ios ? `<div class="why"><b>Install it first.</b> Tap Share, then Add to Home Screen, and play from the new icon. Progress made here in Safari won't move over by itself.</div>` : ""}
    ${saveOK ? "" : `<div class="why wrong">This browser isn't saving progress. Private browsing may be on.</div>`}
    ${skeleton()}<p class="mid dim">${passed()} of ${DATA.length} bones lit. ${passed() < DATA.length ? "Pass a mission to light the next one." : "The whole skeleton is lit!"}</p>${xpBar()}
    <div class="stack" style="margin-top:18px">
    ${S.run ? `<button class="go" data-do="resume">Continue ${NAMES[S.run.kind]} (${S.run.i} of ${S.run.ids.length} done)</button>` : ""}
    ${next >= 0 ? `<button class="${S.run ? "" : "go"} mid" data-do="mission:${next}">Next mission: ${esc(DATA[next].title)}</button>` : ""}
    <button data-do="shop" class="mid">Dress up your skeleton</button>
    <button data-do="review"><div class="row"><b class="g">Daily review</b><span class="dim">${n ? n + " ready" : "all caught up"}</span></div></button></div>
    <h2>Arcade</h2><div class="two">${Object.keys(ARCADE).map(k => `<button data-do="${k}"><b>${ARCADE[k][0]}</b><br><span class="dim">${ARCADE[k][1]}${S.best[k] ? `<br>Best: ${S.best[k]}` : ""}</span></button>`).join("")}</div>
    <h2>Today's goals</h2><div class="why" style="margin:0">${Object.keys(GOALS).map(k => { const v = Math.min(dayNow()[k] || 0, GOALS[k][1]); return `<div class="row"><span class="g">${GOALS[k][0]}</span><b class="${v === GOALS[k][1] ? "coin" : "dim"}">${v} / ${GOALS[k][1]}</b></div>`; }).join("")}<p class="dim">${dayNow().paid ? "All done. You earned 75 coins today." : "Finish all three for 75 coins."}</p></div>
    <h2>Missions</h2><div class="stack">${Object.keys(WORLDS).map(w => { const m = worldMissions(w); return `<button data-do="world:${w}"><div class="row"><b class="g">${WORLDS[w][0]}</b><span class="dim">${m.filter(i => S.stars[i]).length} / ${m.length}</span></div><div class="bar" style="margin:8px 0 6px"><i style="width:${known(w)}%"></i></div><span class="dim">${known(w)}% memorized. ${WORLDS[w][1]} of 200 exam questions.</span></button>`; }).join("")}</div>
    <h2>Practice exam</h2><div class="two"><button class="mid" data-do="mock:40">Quick<br><span class="dim">40 questions</span></button><button class="mid" data-do="mock:200">Full length<br><span class="dim">200 questions</span></button></div>
    ${S.mock.length ? `<p class="dim">Last scores: ${S.mock.slice(-5).map(x => x + "%").join(", ")}</p>` : ""}
    <h2>More</h2><button data-do="more">Backup, settings and about</button>`);
  },
  world(w) {
    world = w || world; const m = worldMissions(world), all = m.every(i => S.stars[i]);
    show(`${top()}<h1>${WORLDS[world][0]}</h1><p class="dim">Beat each monster to unlock the next mission. It takes 80% right.</p><div class="stack">${m.map(i => unlocked(i)
      ? `<button data-do="mission:${i}"><div class="row"><b class="g">${esc(DATA[i].title)}</b><span class="star">${stars(S.stars[i])}</span></div><span class="dim">${DATA[i].q.length} questions</span></button>`
      : `<button class="lock" disabled><div class="row"><b class="g">${esc(DATA[i].title)}</b><span class="dim">Locked</span></div></button>`).join("")}
      <button class="${all || S.open ? "go" : "lock mid"}" ${all || S.open ? "" : "disabled"} data-do="boss:${world}">Boss: ${BOSSES[world]} ${S.boss[world] ? "(beaten)" : all || S.open ? "" : "(pass every mission first)"}</button></div>`);
  },
  mission(m) {
    m = +m; const d = DATA[m]; world = d.world;
    show(`<button class="x" data-do="world:${d.world}">‹ ${WORLDS[d.world][0]}</button><h1>${esc(d.title)}</h1><p class="star">${stars(S.stars[m])}</p>
    <div class="row">${foe("quiz", m, S.stars[m] ? "out" : "")}<p class="g"><b>${foeName("quiz", m)}</b> ${S.stars[m] ? "is knocked out. Go for three stars?" : "is guarding this mission."}</p></div><h2>What you'll learn</h2><ul>${d.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
    <div class="stack" style="margin-top:20px"><button class="go" data-do="learn:${m}">1. Learn with cards</button><button class="mid" data-do="quiz:${m}">2. Fight ${foeName("quiz", m)} (${d.q.length} questions)</button></div>
    <p class="dim">Cards: 2 XP each. Fight: 10 XP and a coin for each right answer, plus bonus XP for 3 in a row. Three stars for a perfect score.</p>`);
  },
  learn(m) { cards(+m, ids(+m), 0); },
  quiz(m) { start("quiz", +m, shuffle(ids(+m))); },
  boss(w) { start("boss", w, shuffle(worldMissions(w).flatMap(ids)).slice(0, 25)); },
  review() {
    const d = due(); if (d.length) return start("review", 0, d.slice(0, 20));
    show(`${top()}<h1>All caught up</h1><p>Questions you've answered come back here right before you'd forget them. Missed ones come back the same day.</p><button class="go" data-do="home">Pick a mission</button>`);
  },
  mock(n) {
    n = +n; const part = n / 200, keys = Object.keys(WORLDS), size = {}; let sum = 0;
    keys.forEach(k => sum += size[k] = Math.floor(WORLDS[k][1] * part));
    keys.slice().sort((a, b) => (WORLDS[b][1] * part) % 1 - (WORLDS[a][1] * part) % 1).slice(0, n - sum).forEach(k => size[k]++);
    start("mock", 0, shuffle(keys.flatMap(k => shuffle(worldMissions(k).flatMap(ids)).slice(0, size[k]))));
  },
  resume() { ask(); },
  more() {
    show(`${top()}<h1>Backup and settings</h1><h2>Backup</h2><p class="dim">Progress lives only on this phone. Copy this code somewhere safe, such as Notes, before changing phones.</p>
    <button class="go" data-do="copy">Copy my backup code</button><p id="msg" role="status"></p>
    <textarea id="code" aria-label="Backup code" placeholder="Paste a backup code here to restore it"></textarea><button class="mid" data-do="restore">Restore from code</button>
    <h2>Settings</h2><button data-do="mute" style="margin-bottom:10px">Sound: ${S.mute ? "off" : "on"}</button><button data-do="open">${S.open ? "Lock missions again" : "Unlock every mission now"}</button>
    <h2>About</h2><p>Every topic follows the ARRT Radiography outline that takes effect March 1, 2027. The questions are original practice questions, not real exam questions.</p>
    <p class="dim">Rad Quest isn't made or approved by ARRT. Angles and numbers can differ a little between textbooks. If one doesn't match, trust your program's textbook and instructors. Don't use this for patient care decisions.</p>
    <h2>Start over</h2><button id="wipe" data-do="wipe">Erase all progress</button>`, {
      copy() { const c = btoa(JSON.stringify(S)), t = document.getElementById("code"), say = x => document.getElementById("msg").textContent = x; t.value = c; t.select();
        const by = () => say("The code is in the box below. Press and hold it to copy."); navigator.clipboard ? navigator.clipboard.writeText(c).then(() => say("Copied."), by) : by(); },
      restore() { const m = document.getElementById("msg"); try { const o = JSON.parse(atob(document.getElementById("code").value.trim())); if (!plain(o) || !plain(o.box)) throw 0; S = clean(o); save(); SCREENS.home(); } catch { m.textContent = "That code didn't work. Your progress hasn't changed."; } },
      mute() { S.mute = !S.mute; save(); sound("coin"); SCREENS.more(); },
      open() { S.open = !S.open; save(); SCREENS.more(); },
      wipe() { const b = document.getElementById("wipe"); if (b.dataset.sure) { S = fresh(); save(); SCREENS.home(); } else { b.dataset.sure = 1; b.textContent = "Tap again to erase everything"; b.classList.add("wrong"); } }
    });
  }
};

function cards(m, list, done) {
  if (!list.length) { save(); return show(`${top()}<h1>Cards done</h1><p>You went through ${done} cards. Ready to fight?</p><div class="stack"><button class="go" data-do="quiz:${m}">Start the fight</button><button class="mid" data-do="learn:${m}">Go through them again</button></div>`); }
  const q = find(list[0]);
  const next = again => { if (!again) { S.xp += 2; touchDay(); save(); } cards(m, again ? [...list.slice(1), list[0]] : list.slice(1), done + (again ? 0 : 1)); };
  const head = `<button class="x" data-do="mission:${m}">‹ Stop</button><div class="row"><span class="g dim">${esc(DATA[m].title)}</span><span class="dim">${list.length} left</span></div>`;
  show(`${head}<button class="flip" data-do="flip"><b>${esc(q.q)}</b><span class="dim" style="margin-top:18px">Say your answer, then tap to check</span></button>`, {
    flip() { show(`${head}<div class="flip why pop"><span class="dim">${esc(q.q)}</span><b style="margin:16px 0;color:var(--hot)">${esc(q.a)}</b><span>${esc(q.why)}</span></div><div class="two"><button class="mid" data-do="again">Show again</button><button class="go" data-do="got">Got it</button></div>`, { again: () => next(true), got: () => next(false) }); }
  });
}
function start(kind, key, list) { S.run = { kind, key, ids: list, i: 0, ok: 0, combo: 0, gain: 0, miss: [] }; save(); ask(); }
function ask() {
  const r = S.run; if (!r) return SCREENS.home();
  const id = r.ids[r.i], q = find(id), opts = shuffle([q.a, ...q.w]), exam = r.kind === "mock"; let answered = false;
  show(`<div class="row"><button class="x" data-do="home">‹ Save and exit</button><span class="g"></span><span class="dim">${r.i + 1} of ${r.ids.length}</span></div>
  <div class="bar"><i style="width:${100 * r.i / r.ids.length}%"></i></div><p class="dim">${esc(exam ? "Practice exam" : DATA[id.split(".")[0]].title)}${!exam && r.combo >= 3 ? ` <span class="chip">${r.combo} in a row</span>` : ""}</p>
  ${fight(r.kind) ? fightBar(r) : ""}<div class="q">${esc(q.q)}</div><div class="stack">${opts.map((o, i) => `<button data-do="pick:${i}">${esc(o)}</button>`).join("")}</div><div id="after" role="status"></div>`, {
    pick(i) {
      if (answered) return; answered = true; const ok = opts[i] === q.a; grade(id, ok); bump("q");
      if (ok) { r.ok++; r.combo++; const g = 10 + (r.combo >= 3 ? 5 : 0); r.gain += g; S.xp += g; S.coins++; } else { r.combo = 0; r.miss.push(id); }
      const last = ++r.i >= r.ids.length, ended = last ? finish() : null; save(); const go = () => last ? done(ended) : ask();
      if (exam) return go();
      sound(ok ? "hit" : "miss"); if (fight(r.kind)) document.getElementById("fight").outerHTML = fightBar(r, ok ? "hurt" : "bite");
      app.querySelectorAll("[data-do^=pick]").forEach((b, k) => { b.disabled = true; b.style.color = "var(--ink)"; if (opts[k] === q.a) b.classList.add("right", "pop"); else if (k == i) b.classList.add("wrong"); });
      const box = document.getElementById("after"); box.innerHTML = `<div class="why"><b>${ok ? (r.combo >= 3 ? `${r.combo} in a row! Critical hit` : fight(r.kind) ? "Direct hit" : "Correct") : fight(r.kind) ? "Ouch, it got you" : "Not quite"}</b><p>${esc(q.why)}</p></div><button class="go">${last ? "See results" : "Next"}</button>`;
      const b = box.querySelector("button"); b.onclick = go; b.scrollIntoView({ block: "nearest" });
    }
  });
}
function finish() { // the last answer is in: hand out rewards and close the run, so leaving now loses nothing
  const r = S.run, pct = Math.floor(100 * r.ok / r.ids.length), before = passed(); let bonus = 0, win = false, title = "Review done";
  if (r.kind === "quiz") { win = pct >= 80; const n = pct === 100 ? 3 : pct >= 90 ? 2 : 1; title = foeName("quiz", r.key) + (win ? " is down!" : " got away");
    if (win) { if (!S.stars[r.key]) bonus = 50; S.stars[r.key] = Math.max(S.stars[r.key] || 0, n); } }
  if (r.kind === "boss") { win = pct >= 80; title = BOSSES[r.key] + (win ? " is defeated!" : " wins this time"); if (win) { if (!S.boss[r.key]) bonus = 150; S.boss[r.key] = 1; } }
  if (r.kind === "mock") { win = pct >= 80; title = "Practice exam done"; bonus = r.ids.length === 200 ? 200 : 40; S.mock = [...S.mock, pct].slice(-10); }
  const coins = win && bonus ? bonus / 2 : 0; S.coins += coins; if (win || r.kind === "review") bump("w");
  S.xp += bonus; S.run = null; return { r, pct, bonus, coins, win, title, lit: passed() > before };
}
function done({ r, pct, bonus, coins, win, title, lit }) {
  const per = r.kind === "mock" ? Object.keys(WORLDS).map(w => { const a = r.ids.filter(i => DATA[i.split(".")[0]].world === w), bad = r.miss.filter(i => DATA[i.split(".")[0]].world === w).length, p = a.length ? Math.round(100 * (a.length - bad) / a.length) : 0;
    return `<div class="row"><span class="g">${WORLDS[w][0]}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div>`; }).join("") : "";
  if (win) { sound("win"); confetti(); }
  const retry = r.kind === "quiz" ? `quiz:${r.key}` : r.kind === "boss" ? `boss:${r.key}` : "review";
  show(`${top()}<h1 class="pop">${title}</h1><p style="font-size:22px"><b>${pct}%</b> (${r.ok} of ${r.ids.length}) and <b>+${r.gain + bonus} XP</b><br><span class="coin">+${r.ok + coins} coins</span></p>${fight(r.kind) ? foe(r.kind, r.key, win ? "out" : "") : ""}
  ${r.kind === "quiz" && win ? `<p class="star" style="font-size:26px">${stars(S.stars[r.key])}</p>` : ""}${lit ? skeleton(true) + `<p class="mid">A new bone lit up.</p>` : ""}
  ${!win && r.kind !== "review" && r.kind !== "mock" ? "<p>You need 80%. Go over what you missed below, then try again.</p>" : ""}${xpBar()}
  ${per ? `<h2>By section</h2><div class="stack">${per}</div><p class="dim">This is a practice percentage. The real exam uses a scaled score, where 75 passes.</p>` : ""}
  <div class="stack" style="margin-top:18px"><button class="go" data-do="${r.kind === "quiz" && win ? "world:" + DATA[r.key].world : "home"}">Continue</button>${r.kind === "mock" ? "" : `<button class="mid" data-do="${retry}">${r.kind === "review" ? "More review" : "Try again"}</button>`}</div>
  ${r.miss.length ? `<h2>Go over these</h2><div class="stack">${r.miss.map(i => { const q = find(i); return `<div class="why" style="margin:0"><span class="dim">${esc(q.q)}</span><p><b>${esc(q.a)}</b></p><span>${esc(q.why)}</span></div>`; }).join("")}</div>` : ""}`);
}

/* ---------------- ARCADE ---------------- */
const ARCADE = { room: ["X-ray Room", "Aim the tube and take the shot"], rush: ["Speed Rush", "60 seconds, right or wrong"], match: ["Match Up", "Pair them fast"], order: ["Right Order", "Put the steps in line"] };
function payout(k, title, line, xp, coins, score, win) { // shared end screen
  S.xp += xp; S.coins += coins; const was = S.best[k] || 0, record = k !== "order" && score > 0 && (k === "match" ? !was || score < was : score > was); if (record) S.best[k] = score;
  bump("g"); touchDay(); save(); sound(win ? "win" : "coin"); if (win || record) confetti();
  show(`${top()}<h1 class="pop">${title}</h1><p style="font-size:20px">${line}</p>${record ? "<p><b>New personal best!</b></p>" : ""}<p><b>+${xp} XP</b> and <b class="coin">+${coins} coins</b></p>${xpBar()}<div class="stack" style="margin-top:18px"><button class="go" data-do="${k}">Play again</button><button class="mid" data-do="home">Home</button></div>`);
}

/* X-ray Room: five patients, aim on the skeleton, set the tube, expose */
SCREENS.room = () => roomTurn({ list: shuffle(PATIENTS).slice(0, 5).map(p => ({ ...p, left: p.side && Math.random() < .5 })), i: 0, pts: 0 });
function roomTurn(g) {
  const p = g.list[g.i], tx = p.left ? 200 - p.x : p.x, exam = (p.side ? (p.left ? "LEFT " : "RIGHT ") : "") + p.exam, set = { x: null, y: null, angle: 0, sid: 0, breath: "" };
  const pick = (k, v, t) => `<button class="mid" data-set="${k}:${v}" aria-pressed="false">${t}</button>`;
  show(`<div class="row"><button class="x" data-do="home">‹ Leave</button><span class="g"></span><span class="dim">Patient ${g.i + 1} of 5, ${g.pts} points</span></div>
  <h1 style="font-size:24px">${esc(exam)}</h1><p class="dim">"${esc(p.say)}"</p><p><b>1. Tap the skeleton where the central ray goes.</b></p>
  <svg class="sk room" id="aim" viewBox="10 -4 180 402" role="application" aria-label="Skeleton seen from the front. Tap to aim. Arrow keys move the aim." tabindex="0">${bonesSvg(99)}<text x="16" y="14">R</text><text x="174" y="14">L</text><g id="cross" hidden><rect x="-15" y="-15" width="30" height="30"/><path d="M-15,0 H15 M0,-15 V15"/></g></svg>
  <p class="mid dim">Seen from the front, so the patient's right is on your left.</p>
  <p><b>2. Tube angle: <span id="deg">0 degrees</span></b></p><div class="row"><span class="dim">Feet</span><input class="g" type="range" id="ang" min="-45" max="45" step="5" value="0" aria-label="Tube angle"><span class="dim">Head</span></div>
  ${p.sid ? `<p><b>Distance (SID)</b></p><div class="two">${pick("sid", 40, "40 inches")}${pick("sid", 72, "72 inches")}</div>` : ""}
  ${p.breath ? `<p><b>Breathing</b></p><div class="two">${pick("breath", "in", "Breathe in")}${pick("breath", "out", "Breathe out")}</div>` : ""}
  <p id="msg" class="dim" role="status"></p><button class="go" data-do="fire">Expose</button>`, { fire });
  const svg = document.getElementById("aim"), cross = document.getElementById("cross");
  const aim = (x, y) => { set.x = Math.max(15, Math.min(185, x)); set.y = Math.max(0, Math.min(392, y)); cross.removeAttribute("hidden"); cross.setAttribute("transform", `translate(${set.x} ${set.y})`); };
  svg.onclick = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); aim(q.x, q.y); };
  svg.onkeydown = e => { const d = { ArrowUp: [0, -4], ArrowDown: [0, 4], ArrowLeft: [-4, 0], ArrowRight: [4, 0] }[e.key]; if (d) { e.preventDefault(); aim((set.x ?? 100) + d[0], (set.y ?? 150) + d[1]); } };
  const way = a => a ? `${Math.abs(a)} degrees toward the ${a > 0 ? "head (cephalad)" : "feet (caudad)"}` : "0 degrees";
  document.getElementById("ang").oninput = e => { set.angle = +e.target.value; document.getElementById("deg").textContent = way(set.angle); };
  app.querySelectorAll("[data-set]").forEach(b => b.onclick = () => { const [k, v] = b.dataset.set.split(":"); set[k] = v; app.querySelectorAll(`[data-set^="${k}:"]`).forEach(o => o.setAttribute("aria-pressed", o === b)); });
  function fire() {
    if (set.x === null || p.sid && !set.sid || p.breath && !set.breath) { document.getElementById("msg").textContent = set.x === null ? "Tap the skeleton to aim first." : "Finish the settings first."; return; }
    const dist = Math.hypot(set.x - tx, set.y - p.y), off = set.angle < p.angle[0] ? p.angle[0] - set.angle : set.angle > p.angle[1] ? set.angle - p.angle[1] : 0;
    const wrongSide = p.side && Math.hypot(200 - set.x - tx, set.y - p.y) <= 14 && dist > 14;
    const marks = [[dist <= 14, dist <= 7 ? "Centering is perfect" : dist <= 14 ? "Centering is close enough" : wrongSide ? "Wrong side! Check the order and marker" : "Centering is off"], [!off, off ? "Wrong tube angle" : "Tube angle is right"]];
    if (p.sid) marks.push([+set.sid === p.sid, `SID should be ${p.sid} inches`]); if (p.breath) marks.push([set.breath === p.breath, `Breathing should be ${p.breath}`]);
    const good = marks.every(m => m[0]), pts = good ? (dist <= 7 ? 100 : 80) : Math.round(60 * marks.filter(m => m[0]).length / marks.length); g.pts += pts; g.i++; sound("zap");
    const lastOne = g.i === g.list.length;
    show(`<div class="flash"></div><div class="row"><h1 class="g" style="font-size:26px">${good ? "Great image!" : "Needs a repeat"}</h1><b class="coin">+${pts}</b></div><p class="dim">${esc(exam)}</p>
    <svg class="film" viewBox="${set.x - 42} ${set.y - 46} 84 92" role="img" aria-label="The image you took"><g transform="translate(0 ${set.y}) scale(1 ${1 + off / 45}) translate(0 ${-set.y})">${bonesSvg(99)}</g>${dist > 14 ? "" : `<circle cx="${tx}" cy="${p.y}" r="3"/>`}<text x="${set.x + (set.x > 100 ? 32 : -38)}" y="${set.y - 36}">${set.x > 100 ? "L" : "R"}</text></svg>
    <div class="why">${marks.map(m => `<div>${m[0] ? "✓" : "✗"} ${esc(m[0] ? m[1].replace("should be", "is right:") : m[1])}</div>`).join("")}<p><b>${esc(p.tip)}</b></p></div><button class="go" data-do="next">${lastOne ? "Finish shift" : "Next patient"}</button>`, {
      next() { lastOne ? payout("room", "Shift over", `<b>${g.pts}</b> out of 500 points.`, Math.round(g.pts / 5), Math.round(g.pts / 12), g.pts, g.pts >= 400) : roomTurn(g); } });
  }
}

/* Speed Rush: is this answer right or wrong? The clock stops while a missed answer is shown. */
SCREENS.rush = () => {
  let pool = Object.keys(S.box); if (pool.length < 30) pool = DATA.flatMap((_, m) => unlocked(m) ? ids(m) : []);
  const g = { pool: shuffle(pool), n: 0, left: 60, score: 0, combo: 0, right: 0, stop: false }; card();
  const timer = setInterval(() => { const c = document.getElementById("clock"); if (!c || c.g !== g) return clearInterval(timer); if (g.stop) return; g.left -= .1; c.style.width = g.left / .6 + "%"; if (g.left <= 0) { clearInterval(timer); end(); } }, 100);
  function end() { payout("rush", "Time!", `<b>${g.score}</b> points with ${g.right} right.`, g.right * 3, Math.min(40, g.right), g.score, g.score >= 200); }
  function card() {
    if (g.n && g.n % g.pool.length === 0) g.pool = shuffle(g.pool);
    const id = g.pool[g.n++ % g.pool.length], q = find(id), truth = Math.random() < .5, a = truth ? q.a : q.w[Math.random() * 3 | 0]; let used = false;
    const answer = v => { if (used) return; used = true; bump("q"); if (v === truth) { g.combo++; g.right++; g.score += 10 * Math.min(5, 1 + (g.combo / 3 | 0)); sound("hit"); return card(); }
      g.combo = 0; g.stop = true; sound("miss"); if (S.box[id]) { grade(id, false); save(); } app.querySelector(".rush").outerHTML = `<div class="why wrong"><b>The answer is: ${esc(q.a)}</b><p>${esc(q.why)}</p></div><button class="go">Keep going</button>`; app.querySelector("button.go").onclick = () => { g.stop = false; card(); }; };
    show(`<div class="row"><button class="x" data-do="home">‹ Leave</button><span class="g"></span><b class="coin">${g.score}</b>${g.combo >= 3 ? `<span class="chip">x${Math.min(5, 1 + (g.combo / 3 | 0))}</span>` : ""}</div><div class="bar"><i id="clock" style="width:${g.left / .6}%;transition:none"></i></div>
    <div class="q">${esc(q.q)}</div><p style="font-size:24px;color:var(--hot)"><b>${esc(a)}</b></p><div class="two rush"><button class="mid no" data-do="no">Wrong</button><button class="mid yes" data-do="yes">Right</button></div>`, { yes: () => answer(true), no: () => answer(false) });
    document.getElementById("clock").g = g;
  }
};

/* Match Up: tap one on the left, then its partner */
SCREENS.match = () => {
  const [name, ...rows] = shuffle(PAIRS)[0], pairs = rows.map(r => r.split("|")), t0 = Date.now(); let a = null, b = null, found = 0, miss = 0;
  const col = (side, list) => `<div class="stack">${list.map(i => `<button class="mid tile" data-tile="${side}:${i}" aria-pressed="false">${esc(pairs[i][side])}</button>`).join("")}</div>`, all = pairs.map((_, i) => i);
  show(`${top("Match Up")}<h1>${esc(name)}</h1><p class="dim">Tap a tile on each side to pair them. Each miss adds 3 seconds.</p><div class="two">${col(0, shuffle(all))}${col(1, shuffle(all))}</div>`);
  app.querySelectorAll("[data-tile]").forEach(el => el.onclick = () => {
    const side = +el.dataset.tile[0], old = side ? b : a; if (old) old.setAttribute("aria-pressed", false); el.setAttribute("aria-pressed", true); if (side) b = el; else a = el; if (!a || !b) return;
    const ok = a.dataset.tile.slice(2) === b.dataset.tile.slice(2), two = [a, b]; a = b = null; sound(ok ? "hit" : "miss");
    two.forEach(e => { e.setAttribute("aria-pressed", false); if (ok) { e.disabled = true; e.classList.add("right"); } else { e.classList.add("wrong"); setTimeout(() => e.classList.remove("wrong"), 450); } });
    if (!ok) miss++; else if (++found === pairs.length) { const s = Math.max(1, Math.round((Date.now() - t0) / 1000) + miss * 3); payout("match", "All matched", `<b>${s} seconds</b> with ${miss} ${miss === 1 ? "miss" : "misses"}.`, 30, miss ? 10 : 20, s, !miss); }
  });
};

/* Right Order: three rounds, tap the steps in order */
SCREENS.order = () => {
  const sets = shuffle(ORDERS).slice(0, 3); let i = 0, miss = 0; round();
  function round() {
    const [name, ...steps] = sets[i]; let at = 0;
    show(`${top(`Round ${i + 1} of 3`)}<h1>${esc(name)}</h1><p class="dim">Tap them in order, first to last.</p><div class="stack">${shuffle(steps).map(s => `<button class="step">${esc(s)}</button>`).join("")}</div><div id="after"></div>`);
    app.querySelectorAll(".step").forEach(b => b.onclick = () => {
      if (b.textContent !== steps[at]) { miss++; sound("miss"); b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 450); return; }
      sound("hit"); b.disabled = true; b.classList.add("right"); b.textContent = `${++at}. ${b.textContent}`; if (at < steps.length) return;
      i++; const n = document.createElement("button"); n.className = "go"; n.style.marginTop = "14px"; n.textContent = i < 3 ? "Next round" : "Finish"; n.onclick = () => i < 3 ? round() : payout("order", "In order", miss ? `${miss} wrong ${miss === 1 ? "tap" : "taps"}.` : "Not a single mistake.", 30, miss ? 10 : 20, 0, !miss); document.getElementById("after").append(n); n.scrollIntoView({ block: "nearest" });
    });
  }
};

/* Dress up */
SCREENS.shop = () => {
  show(`${top(`<b class="coin">${S.coins} coins</b>`)}<h1>Dress up</h1>${skeleton()}<div class="two">${Object.keys(GEAR).map(k => { const [n, c, s] = GEAR[k]; return `<button class="mid ${S.wear[s] === k ? "right" : ""}" data-do="gear:${k}" ${S.own[k] || S.coins >= c ? "" : "disabled"}><b>${n}</b><br><span class="dim">${S.wear[s] === k ? "Wearing" : S.own[k] ? "Tap to wear" : c + " coins"}</span></button>`; }).join("")}</div>${passed() ? "" : `<p class="dim">Bone colors show on lit bones, so win a mission first.</p>`}`, {
    gear(k) { const [, c, s] = GEAR[k]; if (!S.own[k]) { if (S.coins < c) return; S.coins -= c; S.own[k] = 1; S.wear[s] = k; sound("coin"); } else if (S.wear[s] === k) delete S.wear[s]; else S.wear[s] = k; save(); const y = scrollY; SCREENS.shop(); scrollTo(0, y); } });
};
SCREENS.home();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost") navigator.serviceWorker?.register("sw.js").catch(() => {});
}
