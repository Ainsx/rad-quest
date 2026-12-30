// Rad Quest. Progress is kept on this device only (localStorage).
{
const KEY = "radquest1", app = document.getElementById("app");
const WORLDS = { care: ["Patient Care", 31], safety: ["Safety", 46], image: ["Image Production", 51], proc: ["Procedures", 72] }; // scored questions on the real exam
const RANKS = ["Film Runner", "Marker Finder", "Beam Aimer", "Grid Master", "Positioning Pro", "Contrast Captain", "Image Critic", "Dose Guardian", "Lead Tech", "Registry Ready"];
const WAIT = [0, 1, 2, 5, 12, 30]; // days until a question comes back, by how well it's known
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const fresh = () => ({ xp: 0, box: {}, due: {}, stars: {}, boss: {}, streak: 0, last: 0, open: false, run: null, mock: [] });
const plain = o => o && typeof o === "object" && !Array.isArray(o);
function clean(o) { // only accept what a save should contain
  const s = fresh(); if (!plain(o)) return s;
  for (const k of ["xp", "streak", "last"]) if (Number.isFinite(o[k]) && o[k] >= 0) s[k] = Math.floor(o[k]);
  for (const k of ["box", "due", "stars", "boss"]) if (plain(o[k])) for (const [a, b] of Object.entries(o[k])) if (Number.isFinite(b) && (k === "box" || k === "due" ? find(a) : k === "stars" ? DATA[a] : WORLDS[a])) s[k][a] = b;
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
const skeleton = fresh => `<svg class="sk" viewBox="20 0 160 394" role="img" aria-label="${passed()} of ${DATA.length} bones lit">${BONES.map((p, i) => `<path class="b ${i < passed() ? "on" : ""} ${fresh && i === passed() - 1 ? "new" : ""}" d="${p}"/>`).join("")}</svg>`;

let world = "care";
function show(html, acts = {}) {
  app.innerHTML = html; scrollTo(0, 0);
  app.querySelectorAll("[data-do]").forEach(b => b.onclick = () => { const [n, a] = b.dataset.do.split(":"); (acts[n] || SCREENS[n])(a); });
}
const xpBar = () => { const l = level(), a = levelAt(l), b = levelAt(l + 1); return `<div class="row"><b class="g">Level ${l}: ${rank(l)}</b><span class="dim">${S.xp} / ${b} XP</span></div><div class="bar" style="margin-top:6px"><i style="width:${100 * (S.xp - a) / (b - a)}%"></i></div>`; };
const top = t => `<div class="row"><button class="x" data-do="home" aria-label="Back to home">‹ Home</button><span class="g"></span><span class="dim">${t || ""}</span></div>`;
const NAMES = { quiz: "mission quiz", review: "review", boss: "boss round", mock: "practice exam" };

const SCREENS = {
  home() {
    const n = due().length, next = DATA.findIndex((_, i) => unlocked(i) && !S.stars[i]);
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) && !navigator.standalone && !matchMedia("(display-mode: standalone)").matches;
    show(`<div class="row"><h1 class="g">Rad Quest</h1><span class="chip">${streakNow()} day streak</span></div>
    ${ios ? `<div class="why"><b>Install it first.</b> Tap Share, then Add to Home Screen, and play from the new icon. Progress made here in Safari won't move over by itself.</div>` : ""}
    ${saveOK ? "" : `<div class="why wrong">This browser isn't saving progress. Private browsing may be on.</div>`}
    ${skeleton()}<p class="mid dim">${passed()} of ${DATA.length} bones lit. ${passed() < DATA.length ? "Pass a mission to light the next one." : "The whole skeleton is lit!"}</p>${xpBar()}
    <div class="stack" style="margin-top:18px">
    ${S.run ? `<button class="go" data-do="resume">Continue ${NAMES[S.run.kind]} (${S.run.i} of ${S.run.ids.length} done)</button>` : ""}
    ${next >= 0 ? `<button class="${S.run ? "" : "go"} mid" data-do="mission:${next}">Next mission: ${esc(DATA[next].title)}</button>` : ""}
    <button data-do="review"><div class="row"><b class="g">Daily review</b><span class="dim">${n ? n + " ready" : "all caught up"}</span></div></button></div>
    <h2>Missions</h2><div class="stack">${Object.keys(WORLDS).map(w => { const m = worldMissions(w); return `<button data-do="world:${w}"><div class="row"><b class="g">${WORLDS[w][0]}</b><span class="dim">${m.filter(i => S.stars[i]).length} / ${m.length}</span></div><div class="bar" style="margin:8px 0 6px"><i style="width:${known(w)}%"></i></div><span class="dim">${known(w)}% memorized. ${WORLDS[w][1]} of 200 exam questions.</span></button>`; }).join("")}</div>
    <h2>Practice exam</h2><div class="two"><button class="mid" data-do="mock:40">Quick<br><span class="dim">40 questions</span></button><button class="mid" data-do="mock:200">Full length<br><span class="dim">200 questions</span></button></div>
    ${S.mock.length ? `<p class="dim">Last scores: ${S.mock.slice(-5).map(x => x + "%").join(", ")}</p>` : ""}
    <h2>More</h2><button data-do="more">Backup, settings and about</button>`);
  },
  world(w) {
    world = w || world; const m = worldMissions(world), all = m.every(i => S.stars[i]);
    show(`${top()}<h1>${WORLDS[world][0]}</h1><p class="dim">Score 80% on a mission quiz to unlock the next one.</p><div class="stack">${m.map(i => unlocked(i)
      ? `<button data-do="mission:${i}"><div class="row"><b class="g">${esc(DATA[i].title)}</b><span class="star">${stars(S.stars[i])}</span></div><span class="dim">${DATA[i].q.length} questions</span></button>`
      : `<button class="lock" disabled><div class="row"><b class="g">${esc(DATA[i].title)}</b><span class="dim">Locked</span></div></button>`).join("")}
      <button class="${all || S.open ? "go" : "lock mid"}" ${all || S.open ? "" : "disabled"} data-do="boss:${world}">Boss round: 25 mixed questions ${S.boss[world] ? "(beaten)" : all || S.open ? "" : "(pass every mission first)"}</button></div>`);
  },
  mission(m) {
    m = +m; const d = DATA[m]; world = d.world;
    show(`<button class="x" data-do="world:${d.world}">‹ ${WORLDS[d.world][0]}</button><h1>${esc(d.title)}</h1><p class="star">${stars(S.stars[m])}</p>
    <h2>What you'll learn</h2><ul>${d.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
    <div class="stack" style="margin-top:20px"><button class="go" data-do="learn:${m}">1. Learn with cards</button><button class="mid" data-do="quiz:${m}">2. Take the quiz (${d.q.length} questions)</button></div>
    <p class="dim">Cards: 2 XP each. Quiz: 10 XP for each right answer, plus a bonus for 3 in a row. Three stars for a perfect score.</p>`);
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
    <h2>Settings</h2><button data-do="open">${S.open ? "Lock missions again" : "Unlock every mission now"}</button>
    <h2>About</h2><p>Every topic follows the ARRT Radiography outline that takes effect March 1, 2027. The questions are original practice questions, not real exam questions.</p>
    <p class="dim">Rad Quest isn't made or approved by ARRT. Angles and numbers can differ a little between textbooks. If one doesn't match, trust your program's textbook and instructors. Don't use this for patient care decisions.</p>
    <h2>Start over</h2><button id="wipe" data-do="wipe">Erase all progress</button>`, {
      copy() { const c = btoa(JSON.stringify(S)), t = document.getElementById("code"), say = x => document.getElementById("msg").textContent = x; t.value = c; t.select();
        const by = () => say("The code is in the box below. Press and hold it to copy."); navigator.clipboard ? navigator.clipboard.writeText(c).then(() => say("Copied."), by) : by(); },
      restore() { const m = document.getElementById("msg"); try { const o = JSON.parse(atob(document.getElementById("code").value.trim())); if (!plain(o) || !plain(o.box)) throw 0; S = clean(o); save(); SCREENS.home(); } catch { m.textContent = "That code didn't work. Your progress hasn't changed."; } },
      open() { S.open = !S.open; save(); SCREENS.more(); },
      wipe() { const b = document.getElementById("wipe"); if (b.dataset.sure) { S = fresh(); save(); SCREENS.home(); } else { b.dataset.sure = 1; b.textContent = "Tap again to erase everything"; b.classList.add("wrong"); } }
    });
  }
};

function cards(m, list, done) {
  if (!list.length) { save(); return show(`${top()}<h1>Cards done</h1><p>You went through ${done} cards. Ready for the quiz?</p><div class="stack"><button class="go" data-do="quiz:${m}">Take the quiz</button><button class="mid" data-do="learn:${m}">Go through them again</button></div>`); }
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
  <div class="q">${esc(q.q)}</div><div class="stack">${opts.map((o, i) => `<button data-do="pick:${i}">${esc(o)}</button>`).join("")}</div><div id="after" role="status"></div>`, {
    pick(i) {
      if (answered) return; answered = true; const ok = opts[i] === q.a; grade(id, ok);
      if (ok) { r.ok++; r.combo++; const g = 10 + (r.combo >= 3 ? 5 : 0); r.gain += g; S.xp += g; } else { r.combo = 0; r.miss.push(id); }
      const last = ++r.i >= r.ids.length, ended = last ? finish() : null; save(); const go = () => last ? done(ended) : ask();
      if (exam) return go();
      app.querySelectorAll("[data-do^=pick]").forEach((b, k) => { b.disabled = true; b.style.color = "var(--ink)"; if (opts[k] === q.a) b.classList.add("right", "pop"); else if (k == i) b.classList.add("wrong"); });
      const box = document.getElementById("after"); box.innerHTML = `<div class="why"><b>${ok ? "Correct" : "Not quite"}</b><p>${esc(q.why)}</p></div><button class="go">${last ? "See results" : "Next"}</button>`;
      const b = box.querySelector("button"); b.onclick = go; b.scrollIntoView({ block: "nearest" });
    }
  });
}
function finish() { // the last answer is in: hand out rewards and close the run, so leaving now loses nothing
  const r = S.run, pct = Math.floor(100 * r.ok / r.ids.length), before = passed(); let bonus = 0, win = false, title = "Review done";
  if (r.kind === "quiz") { win = pct >= 80; const n = pct === 100 ? 3 : pct >= 90 ? 2 : 1; title = win ? "Mission passed" : "Almost there";
    if (win) { if (!S.stars[r.key]) bonus = 50; S.stars[r.key] = Math.max(S.stars[r.key] || 0, n); } }
  if (r.kind === "boss") { win = pct >= 80; title = win ? "Boss beaten" : "The boss wins this time"; if (win) { if (!S.boss[r.key]) bonus = 150; S.boss[r.key] = 1; } }
  if (r.kind === "mock") { win = pct >= 80; title = "Practice exam done"; bonus = r.ids.length === 200 ? 200 : 40; S.mock = [...S.mock, pct].slice(-10); }
  S.xp += bonus; S.run = null; return { r, pct, bonus, win, title, lit: passed() > before };
}
function done({ r, pct, bonus, win, title, lit }) {
  const per = r.kind === "mock" ? Object.keys(WORLDS).map(w => { const a = r.ids.filter(i => DATA[i.split(".")[0]].world === w), bad = r.miss.filter(i => DATA[i.split(".")[0]].world === w).length, p = a.length ? Math.round(100 * (a.length - bad) / a.length) : 0;
    return `<div class="row"><span class="g">${WORLDS[w][0]}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div>`; }).join("") : "";
  const retry = r.kind === "quiz" ? `quiz:${r.key}` : r.kind === "boss" ? `boss:${r.key}` : "review";
  show(`${top()}<h1 class="pop">${title}</h1><p style="font-size:22px"><b>${pct}%</b> (${r.ok} of ${r.ids.length}) and <b>+${r.gain + bonus} XP</b></p>
  ${r.kind === "quiz" && win ? `<p class="star" style="font-size:26px">${stars(S.stars[r.key])}</p>` : ""}${lit ? skeleton(true) + `<p class="mid">A new bone lit up.</p>` : ""}
  ${!win && r.kind !== "review" && r.kind !== "mock" ? "<p>You need 80%. Go over what you missed below, then try again.</p>" : ""}${xpBar()}
  ${per ? `<h2>By section</h2><div class="stack">${per}</div><p class="dim">This is a practice percentage. The real exam uses a scaled score, where 75 passes.</p>` : ""}
  <div class="stack" style="margin-top:18px"><button class="go" data-do="${r.kind === "quiz" && win ? "world:" + DATA[r.key].world : "home"}">Continue</button>${r.kind === "mock" ? "" : `<button class="mid" data-do="${retry}">${r.kind === "review" ? "More review" : "Try again"}</button>`}</div>
  ${r.miss.length ? `<h2>Go over these</h2><div class="stack">${r.miss.map(i => { const q = find(i); return `<div class="why" style="margin:0"><span class="dim">${esc(q.q)}</span><p><b>${esc(q.a)}</b></p><span>${esc(q.why)}</span></div>`; }).join("")}</div>` : ""}`);
}
SCREENS.home();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost") navigator.serviceWorker?.register("sw.js").catch(() => {});
}
