/* Makes the course work: menu, lessons, code editor, checks, locks, saving, reading aloud and settings.
   Needs pictures.js, lessons.js and theory.js to load first. */

const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const M = (s) => E(s).replace(/\*\*(.+?)\*\*(?!\*)/g, "<b>$1</b>");
const E = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

let sim = 0;
const simCard = () =>
  `<h2>Watch it run</h2><p>The computer reads the code in order. The gold part is what it is doing now.</p><div id="sim"></div>`;
const bit = (c, p) => {
  const i = c.indexOf(p);
  return E(c.slice(0, i)) + `<mark>${E(p)}</mark>` + E(c.slice(i + p.length));
};
function drawSim() {
  const x = JS[cur],
    el = $("#sim");
  if (!x || !el) return;
  const n = x.run.length,
    [ln, cap, , press] = x.run[sim],
    st = Object.assign(
      { btn: "TAP!", rot: 0, big: 1, bg: "" },
      x.at,
      ...x.run.slice(0, sim + 1).map((q) => q[2] || {}),
    ),
    last = sim === n - 1;
  el.innerHTML = `<div class="simg"><pre class="simc">${x.code.map((c, i) => `<span class="${i === ln ? "now" : ""}">${Array.isArray(ln) && ln[0] === i ? bit(c, ln[1]) : paint(c, x.t || "j").trimEnd()}</span>`).join("")}</pre>${x.t ? '<div class="simw" id="simw" role="img" aria-label="The page so far"></div>' : `<div class="simp" style="background:${st.bg || "midnightblue"}"><img src="${PIC["rocket.png"]}" alt="" style="rotate:${st.rot}deg;scale:${st.big}"><button type="button" id="simtap" class="${press ? "press" : ""}" ${press && !last ? "" : 'tabindex="-1"'}>${st.btn}</button><b>${E(st.score)}</b></div>`}${st.box != null ? `<div class="simb"><span>points</span><b>${st.box}</b></div>` : ""}</div>
 <div class="ask simt" role="status">${say(cap)}<p>${E(cap)}</p></div><div class="row"><button type="button" id="simprev" ${sim ? "" : "disabled"}>Go back</button><button type="button" id="simnext" class="${last ? "" : "go"}">${last ? "Watch again" : press ? "Press the button" : x.t ? "Next part" : "Next line"}</button></div>`;
  if (x.t)
    $("#simw").attachShadow({ mode: "open" }).innerHTML =
      `<style>:host{all:initial;display:block;color-scheme:light}.b{box-sizing:border-box;min-height:260px;height:100%;padding:8px 16px;background:#fff;color:#000;font:20px Times,serif;overflow-wrap:break-word}button{font-size:18px}img{max-width:100%}${st.c || ""}</style><div class="b">${pics(st.h || "")}</div>`;
}
const NM = { h: "HTML", c: "CSS", j: "JavaScript" },
  rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const blk = (s) => new RegExp("((?:^|[\\n}])\\s*" + rx(s) + "\\s*\\{)([^}]*)\\}"),
  prp = (p) => new RegExp("((?:^|[\\s;])" + p + "\\s*:\\s*)([^;}]*);?");

/* put one choice into the code: swap an old choice, or insert in the right place */
function put(s, k, code) {
  const v = s.o[k];
  if (s.css) {
    const [sel, p] = s.css,
      m = code.match(blk(sel));
    if (!m) return (code.trimEnd() + "\n" + `${sel} {\n  ${p}: ${v};\n}\n`).trimStart();
    const r = prp(p);
    let b = m[2];
    b = r.test(b)
      ? b.replace(r, (x, g) => g + v + ";")
      : b.trimEnd() + (/[^;\s]\s*$/.test(b) ? ";" : "") + `\n  ${p}: ${v};\n`;
    return code.replace(blk(sel), (x, g) => g + b + "}");
  }
  const t = v[1];
  if (s.re.test(code)) {
    const n = s.f ? s.f(t) : t;
    return code.replace(s.re, (m, g) => (typeof g === "string" ? g : "") + n);
  }
  if (s.at) return s.at.test(code) ? code.replace(s.at, (m) => m + (s.sep ?? "\n") + t) : null;
  return (code.trimEnd() + "\n" + t + "\n").trimStart();
}
function isOk(s, code) {
  const x = code[s.tab];
  if (s.css) {
    const m = x.match(blk(s.css[0])),
      q = m && m[2].match(prp(s.css[1]));
    return !!(q && q[2].trim());
  }
  return (s.ok || s.re).test(x);
}
const pre = (n, x) => {
  const o = { ...x };
  for (const k in L[n]?.pre || {}) o[k] = L[n].pre[k](o[k]);
  return o;
};
const memo = [{ h: "", c: "", j: "" }];
function begin(n) {
  if (!memo[n]) memo[n] = finish(n - 1);
  return pre(n, memo[n]);
}
function finish(n) {
  const x = begin(n);
  for (const s of L[n].s) x[s.tab] = put(s, 0, x[s.tab]) ?? x[s.tab];
  return x;
}

/* ---------- saving ---------- */
const KEY = "flying-leaf-code-v1";
let S = { code: {}, done: {}, face: {}, lvl: "type" };
try {
  S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
} catch (e) {}
if (S.lvl !== "more") S.lvl = "type";
S.view = { size: 0, tint: "", space: 0, slow: 0, all: 0, ...S.view };
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
/* a lesson opens when the one before is finished, or when a teacher unlocks it */
const isOpen = (i) => i === 0 || !!S.done[i - 1] || !!S.done[i] || i <= (S.open || 0);
const nextUp = () =>
  S.done[L.length - 1]
    ? -1
    : Math.min(L.length - 1, Math.max(S.open || 0, ...Object.keys(S.done).map((k) => +k + 1), 0));
const mark = () => {
  if (L[cur].s.every((s) => isOk(s, code()))) {
    S.done[cur] = 1;
    save();
  }
  return !!S.done[cur];
};
const LOCK =
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="4" y="11" width="16" height="11" rx="2.500" fill="currentColor"/></svg>';
let card = 0,
  step = 0,
  cur = 0,
  phase = 0,
  tab = "h",
  hist = [],
  typing = 0,
  tick = 0,
  ansd = {};

for (let n = 0; n < L.length; n++) {
  const x = S.code["l" + n],
    y = begin(n);
  if (x && !S.own && x.h === y.h && x.c === y.c && x.j === y.j) delete S.code["l" + n];
}
S.own = 1;

/* ---------- preview ---------- */
const pics = (s) => s.replace(/src="([^"]+)"/g, (m, f) => (PIC[f] ? `src="${PIC[f]}"` : m));
const ST = "<scr" + "ipt>",
  EN = "</scr" + "ipt>";
const page = (x, safe) =>
  '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width">\n<title>My page</title>\n<style>\n' +
  (safe ? ":root{color-scheme:light}" : "") +
  x.c +
  "</style>\n</head>\n<body>\n" +
  pics(x.h) +
  (safe
    ? ST +
      'onerror=(m)=>{parent.postMessage({muddle:String(m)},"*")};addEventListener("load",()=>{const b=document.body,send=()=>{const h=Math.ceil(b.getBoundingClientRect().bottom+scrollY+20);document.documentElement.style.overflow=h>2600?"auto":"hidden";parent.postMessage({fit:h,id:' +
      safe +
      '},"*")};new ResizeObserver(send).observe(b)})' +
      EN
    : "") +
  ST +
  "\n" +
  x.j +
  EN +
  "\n</body>\n</html>";
/* shrink a preview so the whole page fits its box. A new page may grow again; while it runs it only shrinks */
function size(f, z) {
  f._z = z;
  f.style.width = f.style.height = 100 / z + "%";
  f.style.transform = z < 1 ? `scale(${z})` : "";
}
const boxes = new ResizeObserver((q) =>
  q.forEach(({ target: b }) => {
    const f = b.firstChild;
    if (f?._h && b.clientHeight) size(f, Math.max(0.3, Math.min(1, b.clientHeight / f._h)));
  }),
);
function show(f, x) {
  if (!f.parentElement.classList.contains("fit")) {
    const b = document.createElement("div");
    b.className = "fit";
    f.replaceWith(b);
    b.append(f);
    boxes.observe(b);
  }
  f._new = true;
  f._id = (f._id || 0) + 1;
  f.srcdoc = page(x, f._id);
}
addEventListener("message", (e) => {
  const h = +e.data?.fit;
  if (!h) return;
  const f = $$(".fit iframe").find((q) => q.contentWindow === e.source);
  if (!f || e.data.id !== f._id || !f.parentElement.clientHeight) return;
  f._h = h;
  const z = Math.max(0.3, Math.min(1, f.parentElement.clientHeight / h));
  if (f._new || z < (f._z || 1) - 0.002) {
    f._new = false;
    size(f, z);
  }
});
addEventListener("message", (e) => {
  const f = $("#view"),
    m = $("#msg");
  if (f && m && e.source === f.contentWindow && e.data?.muddle) {
    m.hidden = false;
    m.textContent =
      "Something in the JavaScript needs fixing. Check your brackets, speech marks and spelling. You can press Undo.";
  }
});

/* ---------- reading aloud ---------- */
const canSpeak = "speechSynthesis" in window;
if (!canSpeak) document.body.classList.add("nospeech");
const say = (t) =>
  `<button class="say" type="button" aria-label="Read aloud" data-say="${E(t.replace(/\*\*(.+?)\*\*(?!\*)/g, "$1"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zM15.500 8.500a5 5 0 010 7l1.400 1.400a7 7 0 000-9.800zM18.300 5.700a9 9 0 010 12.600l1.400 1.400a11 11 0 000-15.400z"/></svg></button>`;
function speak(t) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "en-GB";
  u.rate = S.view.slow ? 0.6 : 0.9;
  speechSynthesis.speak(u);
}
const TICK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="#1d1600" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FACES = [
  ["Got it", "M30 58Q50 80 70 58"],
  ["Nearly", "M32 64H68"],
  ["Need help", "M32 70Q50 54 68 70"],
];
const face = (i) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#10271d" stroke-width="4"/><circle cx="35" cy="40" r="6" fill="#10271d"/><circle cx="65" cy="40" r="6" fill="#10271d"/><path d="${FACES[i][1]}" fill="none" stroke="#10271d" stroke-width="6" stroke-linecap="round"/></svg>`;

/* ---------- code colouring ---------- */
function paint(s, t) {
  const r =
    t === "h"
      ? /(<\/?[a-z][a-z0-9]*|\/?>)|("[^"]*")/gi
      : t === "c"
        ? /([.#]?[\w:-]+(?=\s*\{))|([\w-]+(?=\s*:))/g
        : /\b(const|let|function|if|else)\b|("[^"]*")/g;
  let o = "",
    i = 0;
  for (const m of s.matchAll(r)) {
    o +=
      E(s.slice(i, m.index)) +
      `<i class="${m[1] ? (t === "j" ? "k" : "t") : t === "c" ? "k" : "s"}">${E(m[0])}</i>`;
    i = m.index + m[0].length;
  }
  return o + E(s.slice(i)) + "\n";
}

/* ---------- editor ---------- */
/* a lesson opens with the student's own latest page; only lesson 1 starts blank */
function carry(n) {
  let k = n - 1;
  while (k >= 0 && !S.code["l" + k]) k--;
  let x = k < 0 ? { h: "", c: "", j: "" } : { ...S.code["l" + k] };
  for (let i = k + 1; i <= n; i++) x = pre(i, x);
  return x;
}
const NEED = [
  [2, "h", /<h1>[^<]+<\/h1>/, "a big heading", 1],
  [4, "h", /<img\s[^>]*>/, "a picture", 3],
  [7, "h", /<button/, "a button", 5],
  [8, "h", /id="score"/, "the score", 5],
  [8, "h", /<ul>/, "a list", 4],
  [9, "h", /id="tap"/, 'the button’s name tag, id="tap"', 5],
  [10, "j", /function go\(\)/, "the go function", 10],
  [11, "j", /let points/, "the points box", 11],
];
function gaps() {
  const g = NEED.filter(([n, t, q]) => cur >= n && !q.test(code()[t])),
    el = $("#gap");
  el.hidden = !g.length;
  const h = g.length
    ? '<p style="margin:0 0 8px"><b>Your page still needs:</b></p><ul style="margin:0 0 10px">' +
      g.map((x) => `<li>${E(x[3])} (<a href="#lesson-${x[4]}">Lesson ${x[4]}</a>)</li>`).join("") +
      '</ul><p style="margin:0">Go back and type it, or press “Use a ready-made page”.</p>'
    : "";
  if (el.innerHTML !== h) el.innerHTML = h;
}
const slot = () => "l" + cur;
const fresh = () => carry(cur);
const code = () => S.code[slot()] || fresh();
const tabsFor = () => (cur > 8 ? ["h", "c", "j"] : cur > 4 ? ["h", "c"] : ["h"]);
const editor = () => `<div><div id="gap" hidden></div><div class="tabs" id="tabs">${tabsFor()
  .map((t) => `<button type="button" data-tab="${t}">${NM[t]}</button>`)
  .join("")}</div>
<div class="ed"><pre id="paint" aria-hidden="true"></pre><textarea id="src" aria-label="Your code" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"></textarea></div>
<div class="keys" aria-label="Code keys">${["<", ">", "/", '"', "=", "{", "}", "(", ")", ";", "#"].map((k) => `<button type="button" data-key="${E(k)}">${E(k)}</button>`).join("")}</div>
<div class="row tools"><button type="button" id="undo">Undo</button><button type="button" id="reset">Start again</button>${cur > 0 ? '<button type="button" id="ready">Use a ready-made page</button>' : ""}</div>
<p id="msg" role="status" hidden></p></div><div class="view"><h3>Your page</h3><iframe id="view" title="Your page, live" sandbox="allow-scripts"></iframe></div>`;
let deb;
function fill(run = true) {
  const s = $("#src");
  if (!s) return;
  const x = code();
  if (s.value !== x[tab]) s.value = x[tab];
  $("#paint").innerHTML = paint(x[tab], tab);
  $$("[data-tab]").forEach((b) => {
    b.classList.toggle("on", b.dataset.tab === tab);
    b.setAttribute("aria-pressed", b.dataset.tab === tab);
  });
  $("#undo").disabled = !hist.length;
  marks();
  if (run) {
    $("#msg").hidden = true;
    show($("#view"), x);
  }
}
function marks() {
  gaps();
  L[cur].s.forEach((s, i) => {
    const t = $("#tk" + i);
    if (t) {
      const k = isOk(s, code());
      t.classList.toggle("done", k);
      t.setAttribute("aria-label", k ? "Done" : "Not done yet");
      const b = $("#sk" + i);
      if (b) {
        b.classList.toggle("ok", k);
        b.setAttribute("aria-label", `Step ${i + 1}${k ? ", done" : ""}`);
      }
      const w = $("#ok" + i),
        h = !k;
      if (w.hidden !== h || !w.innerHTML) {
        w.hidden = h;
        const last = i === L[cur].s.length - 1;
        w.innerHTML = `<b>Well done. It works!</b>${last ? '<button type="button" data-ph="3">Next: Check</button>' : S.view.all ? "" : `<button type="button" data-step="${i + 1}">Next step</button>`}`;
      }
      $("#hb" + i).hidden = k;
      if (k) $("#hint" + i).innerHTML = "";
    }
  });
}
function note(t) {
  const m = $("#msg");
  m.textContent = t;
  m.hidden = false;
}
function push() {
  hist.push({ ...code() });
  if (hist.length > 60) hist.shift();
}
function setCode(x) {
  push();
  S.code[slot()] = x;
  typing = 0;
  save();
  fill();
}

/* ---------- show my mistake: line the example up with the student's closest code ---------- */
function lcs(a, b) {
  const n = a.length,
    m = b.length,
    d = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let k = m - 1; k >= 0; k--)
      d[i][k] = a[i] === b[k] ? d[i + 1][k + 1] + 1 : Math.max(d[i + 1][k], d[i][k + 1]);
  const A = new Set(),
    B = new Set();
  let i = 0,
    k = 0;
  while (i < n && k < m) {
    if (a[i] === b[k] && d[i][k] === d[i + 1][k + 1] + 1) {
      A.add(i++);
      B.add(k++);
    } else if (d[i + 1][k] >= d[i][k + 1]) i++;
    else k++;
  }
  return { n: d[0][0], A, B };
}
const gold = (t, ok) => {
  let o = "",
    run = "";
  const end = () => {
    if (run) o += `<mark>${E(run)}</mark>`;
    run = "";
  };
  [...t].forEach((c, i) => {
    if (ok.has(i) || c === "\n") {
      end();
      o += E(c);
    } else run += c;
  });
  end();
  return o;
};
function mistake(i) {
  const s = L[cur].s[i],
    a = snippet(s),
    k = a.split("\n").length,
    ls = code()[s.tab].split("\n");
  let best = null;
  for (let w = 1; w <= k + 1; w++)
    for (let x = 0; x + w <= ls.length; x++) {
      const b = ls
        .slice(x, x + w)
        .join("\n")
        .trim();
      if (!b) continue;
      const m = lcs(a, b),
        v = s.sep === "" ? m.n / a.length : (2 * m.n) / (a.length + b.length);
      if (!best || v > best.v) best = { v, b, m };
    }
  const where = whereOf(s),
    box = (t, c = "") =>
      `<div class="ask" style="margin:0 0 10px">${say(t)}<p style="margin:8px 0">${E(t)}</p></div>${c ? `<pre class="eg">${c}</pre>` : ""}`;
  if (!best || best.v < 0.5) return box(`I can’t see this code yet. Type the example. ${where}`);
  if (best.m.A.size < a.length) return box("Nearly there. Check the gold parts.", gold(a, best.m.A));
  if (s.sep !== "" && best.m.B.size < best.b.length)
    return box("You have something extra. Take out the gold parts.", gold(best.b, best.m.B));
  return box(`Your code looks right. Check it is in the right place. ${where}`);
}

/* ---------- lesson phases ---------- */
const PI = [
  '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  '<path d="M8 9a4 4 0 118 0c0 3-4 3-4 6"/><path d="M12 19.500v.1"/>',
  '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
  '<path d="M4 13l5 5L20 6"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M8 14q4 4 8 0M9 9.500v.1M15 9.500v.1"/>',
];
const PH = [
  ["Spark", 5],
  ["Question", 5],
  ["Make", 25],
  ["Check", 5],
  ["Reflect", 5],
];
const snippet = (s) => {
  if (!s.css) return s.o[0][1].trim();
  const [a, p] = s.css,
    line = `${p}: ${s.o[0]};`;
  return blk(a).test(carry(cur).c) || L[cur].s.find((z) => z.css && z.css[0] === a) !== s
    ? line
    : `${a} {\n  ${line}\n}`;
};
const whereOf = (s) =>
  s.css
    ? snippet(s).includes("{")
      ? "At the bottom of the CSS."
      : `Inside ${s.css[0]}, before the closing }.`
    : s.where || "At the bottom.";
function stepHtml(s, i) {
  const lab = s.o.map((o) => (s.css ? o : o[0])),
    ideas = lab.length > 1 && (s.css || s.o.every((o) => o[1].includes(o[0]))) ? lab.slice(1) : [],
    gap = s.sep === "" ? " Leave a space first." : "";
  return (
    `<div class="step" ${S.view.all || i === step ? "" : "hidden"}><div class="hd"><span class="tick" id="tk${i}" role="img">${TICK}</span><b>${E(s.q)}</b>${say(s.q + " " + whereOf(s) + gap + (ideas.length ? " You could change it to: " + ideas.join(", or ") + "." : "") + (JS[cur] ? " In plain English: " + JS[cur].en[i] + " " : " What it does: ") + T[cur].y[i])}</div><p>${E(whereOf(s))}${gap} Type this in ${NM[s.tab]}:</p><pre class="eg">${paint(snippet(s), s.tab).trimEnd()}</pre><div class="well" id="ok${i}" role="status" hidden></div><div class="hint" id="hint${i}" role="status"></div><button type="button" id="hb${i}" data-hint="${i}" style="margin-bottom:12px">Show my mistake</button><p class="ex">${JS[cur] ? `<b>In plain English:</b> ${E(JS[cur].en[i])}<br>` : "<b>What it does:</b> "}${M(T[cur].y[i])}</p>` +
    (ideas.length
      ? `<div class="row ideas"><span>Or change it to:</span>${ideas.map((l) => `<span class="idea">${s.css && /color|background/.test(s.css[1]) ? `<span class="sw" style="background:${l}"></span>` : PIC[l + ".png"] ? `<img src="${PIC[l + ".png"]}" alt="">` : ""}${E(l)}</span>`).join("")}</div>`
      : "") +
    "</div>"
  );
}
function stage() {
  const l = L[cur],
    el = $("#stage");
  $("#lesson").classList.toggle("wide", phase === 2);
  $("#lt").textContent = `${cur + 1}. ${l.t}`;
  $("#ph").innerHTML = PH.map(
    ([n, m], i) =>
      `<button type="button" data-ph="${i}" ${i === phase ? 'aria-current="step"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${PI[i]}</svg>${n}<small>${m} min</small></button>`,
  ).join("");
  const end = (n) =>
      `<div class="end">${phase ? `<button type="button" data-ph="${phase - 1}">Back</button>` : `<a class="btn" href="#${partOf(cur).id}">All ${l.p} lessons</a>`}${n}</div>`,
    next = end(
      `<button type="button" class="go" data-ph="${phase + 1}">Next: ${PH[phase + 1]?.[0]}</button>`,
    );
  if (phase === 0) {
    el.innerHTML = `<div class="ask">${say(l.goal + " " + l.spark)}<div><h2>${E(l.goal)}</h2><p style="margin-top:10px">${E(l.spark)}</p></div></div><div class="two"><div><h3>Before</h3><iframe id="f1" title="Page before this lesson" sandbox="allow-scripts"></iframe></div><div><h3>After</h3><iframe id="f2" title="Page after this lesson" sandbox="allow-scripts"></iframe></div></div>${next}`;
    show($("#f1"), begin(cur));
    show($("#f2"), finish(cur));
  }
  if (phase === 1) {
    const q = l.quiz,
      tx = q[1].map((o) =>
        o
          .replace(/<br>/g, ", ")
          .replace(/<[^>]+>|&nbsp;/g, "")
          .replace("#", "hash")
          .replace(/^!$/, "exclamation mark")
          .replace(/^\?$/, "question mark"),
      ),
      t = T[cur],
      [hd, ...ps] = t.a;
    const C = [
      `<div class="ask">${say(hd + ". " + ps.join(" "))}<h2>${E(hd)}</h2></div>${ps.map((x) => `<p>${M(x)}</p>`).join("")}<div class="like" style="max-width:680px">${say(t.l)}<p>${M(t.l)}</p></div>`,
      partsHtml(t),
      `<div class="ask">${say(q[0] + " " + tx.map((x, i) => `${i + 1}: ${x}.`).join(" "))}<h2>${E(q[0])}</h2></div><div class="opts">${q[1].map((o, i) => `<button type="button" data-ans="${i}"><span>${o}</span></button>`).join("")}</div><div id="why" role="status"></div>`,
      `<h2>New words</h2><div class="ww">${l.w.map(word).join("")}</div>`,
      `<details class="know" style="margin:0" ${S.lvl === "more" ? "open" : ""}><summary>Know more</summary><div class="ask">${say(t.d.join(" "))}<ul>${t.d.map((x) => `<li>${M(x)}</li>`).join("")}</ul></div></details>`,
    ];
    if (JS[cur]) C.splice(1, 0, simCard());
    sim = 0;
    const n = C.length,
      all = S.view.all;
    el.innerHTML = all
      ? C.map((x) => `<div style="margin-bottom:40px">${x}</div>`).join("") + next
      : `<div class="pos" role="group" aria-label="Cards">${C.map((x, i) => `<button type="button" data-card="${i}" aria-label="Card ${i + 1} of ${n}" ${i === card ? 'aria-current="step"' : ""}>${i + 1}</button>`).join("")}</div><div class="card">${C[card]}</div><div class="end">${card ? `<button type="button" data-card="${card - 1}">Back</button>` : '<button type="button" data-ph="0">Back</button>'}${card < n - 1 ? `<button type="button" class="go" data-card="${card + 1}">Next</button>` : '<button type="button" class="go" data-ph="2">Next: Make</button>'}</div>`;
    if (ansd[cur] != null && $("#why")) answer(ansd[cur]);
    drawSim();
  }
  if (phase === 2) {
    if (step > l.s.length || (step === l.s.length && S.lvl !== "more")) step = 0;
    tab = (l.s[step] || l.s[2]).tab;
    hist = [];
    typing = 0;
    el.innerHTML = `<div class="make"><div><div class="row" style="margin-bottom:20px" role="group" aria-label="How to work">${[
      ["type", "Type it"],
      ["more", "Go further"],
    ]
      .map(
        ([k, t]) =>
          `<button type="button" data-lvl="${k}" class="${S.lvl === k ? "go" : ""}" aria-pressed="${S.lvl === k}">${t}</button>`,
      )
      .join(
        "",
      )}</div>${S.view.all ? "" : `<div class="pos" role="group" aria-label="Steps">${l.s.map((x, i) => `<button type="button" id="sk${i}" data-step="${i}" aria-label="Step ${i + 1}" ${i === step ? 'aria-current="step"' : ""}>${i + 1}</button>`).join("")}${S.lvl === "more" ? `<button type="button" data-step="3" aria-label="Go further" ${step === 3 ? 'aria-current="step"' : ""}>+</button>` : ""}</div>`}${l.s.map(stepHtml).join("")}${S.lvl === "more" ? `<div class="step" ${S.view.all || step === 3 ? "" : "hidden"}><div class="hd"><b>Go further: ${E(l.x[0])}</b>${say(l.x[0])}</div><pre class="eg">${E(l.x[1])}</pre></div>` : ""}</div><div class="work">${editor()}</div></div>${next}`;
    fill();
  }
  if (phase === 3) {
    const x = code(),
      k = l.s.map((s) => isOk(s, x)),
      all = k.every(Boolean);
    mark();
    el.innerHTML = `<div class="ask">${say(all ? "Everything works. Try your page." : "Some steps are not finished yet.")}<h2>${all ? "Everything works!" : `${k.filter(Boolean).length} of 3 steps work`}</h2></div><div class="two chkg"><div><ul class="chk">${l.s.map((s, i) => `<li><span class="tick ${k[i] ? "done" : ""}" role="img" aria-label="${k[i] ? "Done" : "Not done yet"}">${TICK}</span>${E(s.q.replace(" Then press your button!", ""))}</li>`).join("")}</ul>${all ? "" : '<button type="button" data-ph="2">Go back and fix it</button>'}</div><iframe id="f1" title="Your page" sandbox="allow-scripts"></iframe></div>${next}`;
    show($("#f1"), x);
  }
  if (phase === 4) {
    const fin = mark();
    el.innerHTML = `<div class="ask">${say("How did it go? Tap a face: got it, nearly, or need help.")}<h2>How did it go?</h2></div><div class="row face">${FACES.map((f, i) => `<button type="button" data-face="${i}" class="${S.face[cur] === i ? "on" : ""}" aria-pressed="${S.face[cur] === i}">${face(i)}${f[0]}</button>`).join("")}</div><div class="ask" style="margin-top:32px">${say("Show someone your page. Tell them one thing you changed.")}<p style="font-size:20px;margin:8px 0">Show someone your page. Tell them one thing you changed.</p></div>${fin ? "" : `<div class="like" style="margin-top:20px">${say("The next lesson is locked. Get all three ticks to open it.")}<p>${LOCK} The next lesson is locked. Get all three ticks to open it.</p></div>`}${end(!fin ? '<button type="button" class="go" data-ph="2">Go back and finish</button>' : cur < L.length - 1 ? `<a class="btn go" href="#lesson-${cur + 2}">Next lesson</a>` : '<a class="btn go" href="#home">Finish</a>')}`;
  }
}
function answer(i) {
  const q = L[cur].quiz,
    y = i === q[2];
  ansd[cur] = i;
  $$("[data-ans]").forEach((b) => {
    const k = +b.dataset.ans;
    b.classList.toggle("yes", y && k === i);
    b.classList.toggle("no", !y && k === i);
  });
  $("#why").innerHTML =
    `<div class="ask">${say(y ? "Yes. " + q[3] : "Good try. Have another go.")}<p style="font-size:20px;margin:8px 0">${y ? "<b>Yes.</b> " + E(q[3]) : "Good try. Have another go."}</p></div>`;
}
const partsHtml = (t) =>
  `<div class="parts"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:10px"><b>The code, part by part</b>${say(t.p.map((x) => x[1]).join(" "))}</div><pre>${t.p.map((x, i) => `<span class="c${i % 4}">${E(x[0])}</span>`).join("")}</pre><dl>${t.p.map((x, i) => `<dt><code class="c${i % 4}">${E(x[0].trim())}</code></dt><dd>${M(x[1])}</dd>`).join("")}</dl></div>`;
const word = ([w, m, x]) =>
  `<div>${say(w.replace(">=", "greater than or equal to") + ". " + m)}<div><h3>${E(w)}</h3><p>${E(m)}</p><code>${E(x)}</code></div></div>`;

/* ---------- other views ---------- */
const PARTS = [
  {
    id: "html",
    p: "HTML",
    t: "HTML puts things on the page",
    d: [
      "HTML is the words, pictures, lists and buttons.",
      "You will build a page for your game. It will look plain for now.",
    ],
  },
  {
    id: "css",
    p: "CSS",
    t: "CSS makes it look good",
    d: [
      "CSS is the colours, sizes, spaces and shapes.",
      "You will take your plain page and give it a style.",
    ],
  },
  {
    id: "javascript",
    p: "JavaScript",
    t: "JavaScript makes it work",
    d: [
      "JavaScript is the instructions. It makes things happen.",
      "You will make the button work, count the score and win the game.",
    ],
  },
];
const of = (p) => L.map((l, i) => i).filter((i) => L[i].p === p),
  done = (p) => of(p).filter((i) => S.done[i]).length;
const partOf = (i) => PARTS.find((q) => q.p === L[i].p);
const row = (i) => {
  const l = L[i];
  return !isOpen(i)
    ? `<li><span class="lk"><span class="num">${LOCK}</span><span><b>${i + 1}. ${E(l.t)}</b><br>Locked</span></span></li>`
    : `<li><a href="#lesson-${i + 1}"><span class="num ${S.done[i] ? "done" : ""}">${i + 1}</span><span><b>${E(l.t)}</b>${S.done[i] ? "<br>Finished" : ""}</span></a></li>`;
};
function goOn(el) {
  const n = nextUp();
  el.textContent = n < 0 ? "Play with your game" : (n ? "Carry on: lesson " : "Start lesson ") + (n + 1);
  el.href = n < 0 ? "#lesson-14" : "#lesson-" + (n + 1);
}
function home() {
  goOn($("#cont"));
  if (!$("#demo").srcdoc) show($("#demo"), finish(13));
  $("#list").innerHTML =
    `<h2>Three parts, one game</h2><div class="trio">${PARTS.map((q) => `<a href="#${q.id}"><iframe title="" tabindex="-1" sandbox="allow-scripts"></iframe><div class="tx"><h3>${q.p}</h3><p>${q.t.replace(q.p + " ", "").replace(/^./, (c) => c.toUpperCase())}.</p><p><b>${done(q.p)} of ${of(q.p).length} lessons finished</b></p></div></a>`).join("")}</div>`;
  $$("#list iframe").forEach((f, i) => show(f, finish(of(PARTS[i].p).at(-1))));
}
function part(id) {
  const k = PARTS.findIndex((q) => q.id === id),
    q = PARTS[k],
    ix = of(q.p),
    nx = PARTS[k + 1],
    pv = PARTS[k - 1],
    n = nextUp();
  $("#pt").textContent = q.t;
  $("#pd").innerHTML = q.d.map((x) => `<p>${E(x)}</p>`).join("");
  $("#pgo").innerHTML =
    say(q.t + ". " + q.d.join(" ")) +
    (ix.includes(n)
      ? '<a class="btn go"></a>'
      : isOpen(ix[0])
        ? ""
        : `<p style="margin:0">Finish the ${pv.p} lessons to open this part.</p>`);
  const g = $("#pgo .go");
  if (g) goOn(g);
  show($("#pdemo"), finish(ix.at(-1)));
  $("#plist").innerHTML = `<ol class="les">${ix.map(row).join("")}</ol>`;
  $("#pwords").innerHTML = ix
    .flatMap((i) => L[i].w)
    .map(word)
    .join("");
  $("#pend").innerHTML =
    `<a class="btn" href="#${pv ? pv.id : "home"}">Back: ${pv ? pv.p : "Home"}</a>${nx ? `<a class="btn go" href="#${nx.id}">Next: ${nx.p}</a>` : '<a class="btn go" href="#home">Home</a>'}`;
}
function teacher() {
  $("#open").innerHTML =
    '<option value="0">Only finished lessons</option>' +
    L.map((l, i) => (i ? `<option value="${i}">Lesson ${i + 1}: ${E(l.t)}</option>` : "")).join("");
  $("#open").value = S.open || 0;
  $("#opened").textContent = "";
  $("#plans").innerHTML = L.map(
    (l, i) =>
      `<details><summary>${i + 1}. ${E(l.t)} (${l.p})</summary><dl><dt>Goal</dt><dd>${E(l.goal)}</dd><dt>Spark: ask</dt><dd>${E(l.spark)}</dd><dt>Teach</dt><dd>${T[i].a.slice(1).map(M).join(" ")}</dd><dt>Compare</dt><dd>${M(T[i].l)}</dd>${JS[i] ? `<dt>Act it out</dt><dd>${E(JS[i].act)}</dd><dt>Say the code</dt><dd>${JS[i].en.map((x, k) => `${k + 1}. ${E(x)}`).join("<br>")}</dd>` : ""}<dt>Question</dt><dd>${E(l.quiz[0])} ${E(l.quiz[3])}</dd><dt>Make</dt><dd>${l.s.map((s) => E(s.q)).join(" ")}</dd><dt>Code used</dt><dd><pre class="eg">${E(l.s.map((s) => (s.css ? `${s.css[0]} { ${s.css[1]}: ${s.o[0]}; }` : s.o[0][1].trim())).join("\n"))}</pre></dd><dt>Go further</dt><dd>${E(l.x[0])} <code>${E(l.x[1])}</code></dd><dt>Know more</dt><dd>${T[i].d.map(M).join(" ")}</dd><dt>Watch for</dt><dd>${E(l.watch)}</dd><dt>Words</dt><dd>${l.w.map((w) => E(w[0])).join(", ")}</dd></dl></details>`,
  ).join("");
  $("#log").innerHTML = L.map(
    (l, i) =>
      `<div><span class="num ${S.done[i] ? "done" : ""}">${i + 1}</span>${S.done[i] ? "Finished" : "Not yet"}<br>${S.face[i] != null ? face(S.face[i]) + "<br>" + FACES[S.face[i]][0] : ""}</div>`,
  ).join("");
}

function route(keep) {
  const k = location.hash.slice(1) || "home",
    m = k.match(/^lesson-(\d+)$/),
    blocked = m && L[m[1] - 1] && !isOpen(m[1] - 1),
    v =
      m && L[m[1] - 1] && !blocked
        ? "lesson"
        : blocked || PARTS.some((q) => q.id === k)
          ? "part"
          : ["words", "teacher"].includes(k)
            ? k
            : "home";
  if (canSpeak) speechSynthesis.cancel();
  stopTimer();
  $("#stage").innerHTML = "";
  $$("main").forEach((x) => (x.hidden = x.id !== v));
  $$("nav a").forEach((a) => {
    const on = a.hash === "#" + (v === "lesson" || blocked ? partOf(m[1] - 1).id : v === "part" ? k : v);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  if (v === "lesson") {
    cur = m[1] - 1;
    if (keep !== true) phase = card = step = 0;
    stage();
  }
  $("#locked").hidden = !blocked;
  if (blocked) $("#locked p").textContent = `Lesson ${m[1]} is locked. Finish Lesson ${nextUp() + 1} first.`;
  if (v === "home") home();
  if (v === "part") part(blocked ? partOf(m[1] - 1).id : k);
  if (v === "teacher") teacher();
  if (v === "words")
    $("#wall").innerHTML = PARTS.map(
      (q) =>
        `<h2>${q.p}</h2><div class="ww" style="margin-bottom:44px">${of(q.p)
          .flatMap((i) => L[i].w)
          .map(word)
          .join("")}</div>`,
    ).join("");
  scrollTo(0, 0);
  if (blocked) $("#locked").scrollIntoView({ block: "center" });
}

/* ---------- timer ---------- */
function stopTimer() {
  clearInterval(tick);
  tick = 0;
  $("#time").hidden = true;
  $("#timer").textContent = "Start timer";
}
$("#timer").onclick = () => {
  if (tick) return stopTimer();
  const all = PH[phase][1] * 60e3,
    t0 = Date.now(),
    draw = () => {
      const left = Math.max(0, all - (Date.now() - t0));
      $("#time i").style.width = (left / all) * 100 + "%";
      $("#timer").textContent = left ? `${Math.ceil(left / 6e4)} min left. Stop` : "Time is up";
      if (!left) {
        clearInterval(tick);
      }
    };
  $("#time").hidden = false;
  tick = setInterval(draw, 1000);
  draw();
};

/* ---------- events ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.say) return canSpeak && speak(d.say);
  if (/^sim/.test(b.id)) {
    const n = JS[cur].run.length,
      pr = JS[cur].run[sim][3];
    if (b.id === "simtap" && !pr) return;
    sim = b.id === "simprev" ? Math.max(0, sim - 1) : (sim + 1) % n;
    drawSim();
    $(b.id === "simprev" && sim ? "#simprev" : "#simnext").focus({ preventScroll: true });
    return;
  }
  if (d.hint) {
    $("#hint" + d.hint).innerHTML = mistake(+d.hint);
    return;
  }
  if (d.card) {
    card = +d.card;
    stage();
    scrollTo(0, 0);
  }
  if (d.step) {
    step = +d.step;
    const H = hist;
    stage();
    hist = H;
    fill(false);
    scrollTo(0, Math.min(scrollY, $("#stage").offsetTop));
  }
  if (d.set) {
    const [k, v] = d.set.split(":");
    S.view[k] = k === "tint" ? v : +v;
    save();
    look();
    if (!$("#lesson").hidden) {
      const H = hist,
        t = tab;
      stage();
      if (phase === 2) {
        tab = t;
        hist = H;
        fill();
      }
    }
  }
  if (d.ph) {
    if (+d.ph === 1 && phase !== 1) card = 0;
    if (+d.ph === 2 && phase !== 2)
      step = Math.max(
        0,
        L[cur].s.findIndex((s) => !isOk(s, code())),
      );
    phase = +d.ph;
    stopTimer();
    stage();
    scrollTo(0, 0);
  }
  if (d.ans) answer(+d.ans);
  if (d.lvl) {
    S.lvl = d.lvl;
    save();
    const y = scrollY,
      t = tab,
      H = hist;
    stage();
    tab = t;
    hist = H;
    fill();
    scrollTo(0, y);
  }
  if (d.face) {
    S.face[cur] = +d.face;
    save();
    stage();
  }
  if (d.tab) {
    tab = d.tab;
    fill(false);
  }
  if (d.key) {
    const s = $("#src");
    s.focus();
    s.setRangeText(d.key, s.selectionStart, s.selectionEnd, "end");
    typed();
  }
  if (b.id === "undo" && hist.length) {
    S.code[slot()] = hist.pop();
    typing = 0;
    save();
    fill();
  }
  if (b.id === "reset") {
    setCode(fresh());
    note(
      cur > 0
        ? "Back to your page from before this lesson. Press Undo to get your work back."
        : "Back to the start. Press Undo to get your work back.",
    );
  }
  if (b.id === "ready") {
    setCode({ ...begin(cur) });
    note("This page has all the earlier code in it. Press Undo to get your own page back.");
  }
  if (b.id === "wipe" || b.id === "wipe0") {
    const o = b.id === "wipe";
    $("#wipe").hidden = o;
    $("#wipe2").hidden = $("#wipe0").hidden = !o;
  }
  if (b.id === "wipe2") {
    S = { code: {}, done: {}, face: {}, lvl: "type", view: S.view };
    ansd = {};
    save();
    $("#wipe").hidden = false;
    $("#wipe2").hidden = $("#wipe0").hidden = true;
    teacher();
  }
});
const mv = $("#myview");
function look() {
  const v = S.view,
    R = document.documentElement;
  v.tint ? (R.dataset.tint = v.tint) : delete R.dataset.tint;
  R.dataset.size = v.size;
  v.space ? (R.dataset.space = 1) : delete R.dataset.space;
  const g = (t, k, o) =>
    `<h3>${t}</h3><div class="row">${o.map(([n, x, c]) => `<button type="button" data-set="${k}:${x}" aria-pressed="${String(v[k]) === String(x)}">${c ? `<span class="tn" style="background:${c}"></span>` : ""}${n}</button>`).join("")}</div>`;
  const f = document.activeElement?.dataset?.set;
  $("#vopts").innerHTML =
    g("Text size", "size", [
      ["Normal", 0],
      ["Big", 1],
      ["Very big", 2],
    ]) +
    g("Background", "tint", [
      ["Normal", ""],
      ["Cream", "cream", "#fff5d9"],
      ["Blue", "blue", "#dcecf8"],
      ["Pink", "pink", "#fbe3ea"],
      ["Mint", "mint", "#dff1e4"],
      ["Dark", "dark", "#0c1f17"],
    ]) +
    g("Space between words", "space", [
      ["Normal", 0],
      ["More space", 1],
    ]) +
    (canSpeak
      ? g("Reading voice", "slow", [
          ["Normal", 0],
          ["Slow", 1],
        ])
      : "") +
    g("On the page", "all", [
      ["One thing at a time", 0],
      ["Show everything", 1],
    ]);
  if (f) $(`[data-set="${f}"]`)?.focus();
}
$("#viewbtn").onclick = () => {
  look();
  mv.showModal();
};
$("#viewx").onclick = () => mv.close();
mv.onclick = (e) => {
  if (e.target === mv) mv.close();
};
look();
const help = $("#help"),
  shut = () => {
    if (canSpeak) speechSynthesis.cancel();
  };
$("#helpbtn").onclick = () => {
  help.showModal();
  $(".hb").scrollTop = 0;
  $(".hb").focus();
};
$("#helpx").onclick = () => help.close();
help.onclick = (e) => {
  if (e.target === help) help.close();
};
help.onclose = shut;
$("#open").onchange = (e) => {
  S.open = +e.target.value;
  save();
  $("#opened").textContent = S.open ? `Lessons 1 to ${S.open + 1} are open.` : "Lessons open one at a time.";
};
function typed() {
  const s = $("#src"),
    a = s.selectionStart,
    v = s.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  if (v !== s.value) {
    s.value = v;
    s.setSelectionRange(a, a);
  }
  if (!typing) push();
  clearTimeout(typing);
  typing = setTimeout(() => (typing = 0), 1500);
  S.code[slot()] = { ...code(), [tab]: v };
  save();
  $$(".hint").forEach((x) => (x.innerHTML = ""));
  fill(false);
  clearTimeout(deb);
  deb = setTimeout(() => $("#view") && fill(), 500);
}
/* no copy, cut, paste or drop: students type the code */
for (const t of ["paste", "drop", "copy", "cut"])
  document.addEventListener(
    t,
    (e) => {
      e.preventDefault();
      if (e.target.id === "src") note("Copy and paste are off. Type the code yourself.");
    },
    true,
  );
document.addEventListener(
  "beforeinput",
  (e) => {
    if (/insertFrom(Paste|Drop|Yank)/.test(e.inputType)) e.preventDefault();
  },
  true,
);
document.addEventListener("input", (e) => {
  if (e.target.id === "src" && !e.isComposing) typed();
});
document.addEventListener("compositionend", (e) => {
  if (e.target.id === "src") typed();
});
addEventListener("hashchange", route);
const boot = (d) => {
  if (d?.phase != null) {
    phase = d.phase;
    route(true);
  } else route();
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ phase }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
