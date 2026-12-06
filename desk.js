import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const site = window.site;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = 0, photoIdx = 0;
const ICON = {
  mail: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  code: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>',
  card: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17c.8-1.8 2-2.6 3.5-2.6s2.7.8 3.5 2.6M15 9h3M15 13h3"/></svg>',
  prev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
};
const BOOK_COLORS = ["#2E5E8C", "#C9583A", "#3C4350", "#B8952F", "#8C8A85", "#5B8F6A"];
function routeSvg(shape) {
  const pts = shape.map(([x, y]) => `${(5 + x * 90).toFixed(1)},${(5 + y * 50).toFixed(1)}`).join(" ");
  return `<svg class="route" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Route shape"><polyline points="${pts}" fill="none" stroke="#FC6A2B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

/* ---------------- Dialog views ---------------- */
const views = {
    projects: () => { const p = site.projects[current]; return `<div class="monitor"><div class="screen"><div class="bar"><i></i><i></i><i></i>&nbsp; ~/projects</div>
      <div class="plist">${site.projects.map((q, i) => `<button type="button" data-p="${i}" aria-current="${i === current}"><b>${esc(q.name)}</b><small>${esc(q.line)}</small></button>`).join("")}</div>
      <div class="pdetail" aria-live="polite">${p.shot ? `<div class="shot has"><img src="${esc(p.shot)}" alt="${esc(p.name)} screenshot"></div>` : `<div class="shot">[Screenshot]</div>`}<h2>${esc(p.name)}</h2><p class="ph">${esc(p.body)}</p>
        <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="row"><a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener">Live</a><a class="btn" href="${esc(p.code)}" target="_blank" rel="noopener">Code</a></div></div></div></div>`; },
    about: () => `<div class="board">
      <div class="idcard"><span class="pin"></span><div class="top"><span>ID</span><span>${esc(site.idNo)}</span></div><div class="photo">[ID photo]</div><h2>${esc(site.name)}</h2><p>${esc(site.role)}</p></div>
      <div class="col"><div class="note"><span class="pin" style="background:#2F6BDF"></span><h3>ABOUT</h3><p>${esc(site.about)}</p></div>
      <div class="links"><span class="pin" style="background:#3E9A5A"></span><h3>SAY HI</h3><a href="mailto:${esc(site.email)}">${ICON.mail}${esc(site.email)}</a><a href="${esc(site.github)}" target="_blank" rel="noopener">${ICON.code}GitHub</a><a href="${esc(site.linkedin)}" target="_blank" rel="noopener">${ICON.card}LinkedIn</a></div></div></div>`,
    training: () => { const r = site.run; return `<div class="watchwrap"><div class="strap"></div><div class="watch"><div class="face">
      <span class="lab">LAST RUN</span><h2>${esc(r.name)}</h2><div class="when">${esc(r.date)}</div>
      <div class="stats"><div><b>${esc(r.distance)}</b><small>Distance</small></div><div><b>${esc(r.time)}</b><small>Time</small></div><div><b>${esc(r.pace)}</b><small>Pace</small></div></div>
      <div class="stats"><div><b>${esc(r.elevation)}</b><small>Elevation</small></div><div><b>${esc(r.hr)}</b><small>Avg HR</small></div><div><b>${esc(r.type || "Run")}</b><small>Type</small></div></div>
      ${r.shape ? routeSvg(r.shape) : ""}
      <span class="src">${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener" style="color:#9BE15D">View on Strava</a>` : "Synced from Strava"}</span></div></div><div class="strap b"></div></div>`; },
    files: () => `<div class="folder"><span class="tab">FILES</span><div class="docs">${site.files.map(f => `<article class="doc"><span class="type">${esc(f.type)}</span><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p><div class="lines"></div>
      <div class="row"><a class="btn" href="${esc(f.href)}" target="_blank" rel="noopener">Open</a></div></article>`).join("")}</div></div>`,
    album: () => { const p = site.photos[photoIdx]; return `<div class="album"><figure><img src="${esc(p.src)}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}</figcaption></figure>
      <div class="nav"><button type="button" data-a="-1" aria-label="Previous photo">${ICON.prev}</button><span class="count" aria-live="polite">${photoIdx + 1} / ${site.photos.length}</span><button type="button" data-a="1" aria-label="Next photo">${ICON.next}</button></div></div>`; },
    books: () => `<div class="shelfview"><h2>Bookshelf</h2><p>[What the books are for: still to decide]</p><div class="spines">${site.books.map((b, i) => `<div class="spine" style="background:${BOOK_COLORS[i % BOOK_COLORS.length]};height:${190 + (i * 37) % 50}px">${esc(b.title)} · ${esc(b.author)}</div>`).join("")}</div></div>`
  };

const titles = { projects: "Projects", about: "About me", training: "Last run", files: "Files", album: "Photo album", books: "Bookshelf" };
const dlg = $("dlg"), view = $("view");
let opener = null;

function render(id) {
  view.innerHTML = views[id]();
  view.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => {
    current = +b.dataset.p; render("projects"); desk && desk.repaintScreen();
    const btn = view.querySelector(`[data-p="${current}"]`); if (btn) btn.focus();
  }));
  view.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => stepPhoto(+b.dataset.a, b.dataset.a)));
}
function stepPhoto(d, refocus) {
  photoIdx = (photoIdx + d + site.photos.length) % site.photos.length;
  render("album"); desk && desk.setAlbum(photoIdx);
  if (refocus) { const b = view.querySelector(`[data-a="${refocus}"]`); if (b) b.focus(); }
  const nx = new Image(); nx.src = site.photos[(photoIdx + 1) % site.photos.length].src;
}
addEventListener("keydown", e => {
  if (!dlg.open || !view.querySelector(".album")) return;
  if (e.key === "ArrowRight") stepPhoto(1); else if (e.key === "ArrowLeft") stepPhoto(-1);
});
function showDialog(id) {
  $("dlgTitle").textContent = titles[id];
  render(id);
  if (!dlg.open) { dlg.showModal(); dlg.focus(); }
}
function open(id) {
  opener = document.activeElement;
  document.body.classList.add("inspecting");
  if (desk) desk.focus(id).then(() => { if (document.body.classList.contains("inspecting")) showDialog(id); });
  else showDialog(id);
}
dlg.addEventListener("close", () => {
  document.body.classList.remove("inspecting");
  if (desk) desk.unfocus();
  if (location.hash.length > 1) history.replaceState(null, "", location.pathname + location.search);
  if (opener && opener.focus) opener.focus();
});
$("close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
function route() { const id = location.hash.slice(1); if (titles[id]) open(id); else if (dlg.open) dlg.close(); }
addEventListener("hashchange", route);

function paintList() {
  $("mlist").innerHTML = [
    ["projects", "Projects", site.projects.map(p => p.name).join(", ")],
    ["about", "About me", site.role],
    ["training", "Last run", `${site.run.distance} · ${site.run.date}`],
    ["album", "Photos", `${site.photos.length} photos`],
    ["files", "Files", site.files.map(f => f.title).join(", ")]
  ].map(([h, t, s]) => `<li><a href="#${h}">${esc(t)}<small>${esc(s)}</small></a></li>`).join("");
}
paintList();

/* ---------------- Strava: last run ---------------- */
function formatRun(d) {
  const dur = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? `${h}:${String(m).padStart(2, "0")}` : `${m}`) + `:${String(x).padStart(2, "0")}`; };
  const km = d.distance_m / 1000, pace = d.moving_time_s / km;
  const date = new Date(d.start_date_local);
  return {
    name: d.name || "Run", type: d.type || "Run",
    date: date.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) + " · " + date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }),
    distance: `${km.toFixed(2)} km`, distanceNum: km.toFixed(2), time: dur(d.moving_time_s),
    pace: `${dur(pace)} /km`, elevation: `${Math.round(d.elevation_m || 0)} m`,
    hr: d.avg_hr ? `${Math.round(d.avg_hr)} bpm` : "–", url: d.url || null, shape: d.shape || null
  };
}
fetch(site.stravaData, { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(d => {
  if (!d || !d.distance_m) return;
  site.run = formatRun(d); paintList();
  desk && desk.repaintWatch();
  if (dlg.open && $("dlgTitle").textContent === titles.training) render("training");
}).catch(() => {});

/* ---------------- Theme ---------------- */
const root = document.documentElement;
let theme = null;
try { theme = localStorage.getItem("theme"); } catch (e) {}
root.dataset.theme = theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
function toggleTheme() {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (err) {}
  desk && desk.applyTheme();
}

console.log("%cHey, you opened the console.", "font:600 14px sans-serif");
console.log("Try the desk lamp and the drawers. Or just email me: " + site.email);

/* ---------------- 3D desk ---------------- */
let desk = null;
buildDesk().then(d => { desk = d; }).catch(err => { console.warn("3D desk unavailable:", err); document.body.classList.add("nogl"); }).finally(route);

async function buildDesk() {
  const canvas = $("gl");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  try { await Promise.race([new Promise(r => setTimeout(r, 1500)), Promise.all(["600 40px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "700 40px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "400 40px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "600 40px 'JetBrains Mono', Menlo, Consolas, monospace"].map(f => document.fonts.load(f)))]); } catch (e) {}

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.15, 12);

  /* ---------- helpers ---------- */
  let seed = 7;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function tex(w, h, draw, srgb = true) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); draw(g, w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    t.redraw = () => { g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
    return t;
  }
  function wrapText(g, str, x, y, maxW, lh, maxLines) {
    const words = String(str).split(/\s+/); let line = "", n = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (g.measureText(test).width > maxW && line) {
        if (++n >= maxLines) { let l = line + "…"; while (g.measureText(l).width > maxW && l.length > 2) l = l.slice(0, -2) + "…"; g.fillText(l, x, y); return; }
        g.fillText(line, x, y); y += lh; line = words[i];
      } else line = test;
    }
    g.fillText(line, x, y);
  }
  function fitText(g, str, x, y, maxW) { let s = String(str); while (g.measureText(s).width > maxW && s.length > 2) s = s.slice(0, -2) + "…"; g.fillText(s, x, y); }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function noise(g, w, h, n, a, light) {
    for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${light ? "255,255,255" : "0,0,0"},${rnd() * a})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
  }
  const rbox = (w, h, d, r = 0.004, seg = 4) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2));
  function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadows = true) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    if (shadows) { m.castShadow = true; m.receiveShadow = true; }
    parent.add(m); return m;
  }
  const std = o => new THREE.MeshStandardMaterial(o);
  const phys = o => new THREE.MeshPhysicalMaterial(o);

  /* ---------- textures ---------- */
  const woodTex = tex(2048, 512, (g, w, h) => {
    g.fillStyle = "#8C6446"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd() > .5 ? "70,42,22" : "176,128,88"},${.05 + rnd() * .08})`; g.fillRect(0, rnd() * h, w, 6 + rnd() * 40); }
    for (let i = 0; i < 420; i++) {
      const y0 = rnd() * h, amp = 2 + rnd() * 6, f = .002 + rnd() * .004, ph = rnd() * 6;
      g.strokeStyle = `rgba(${rnd() > .3 ? "60,34,16" : "190,140,96"},${.06 + rnd() * .16})`; g.lineWidth = .6 + rnd() * 1.6;
      g.beginPath(); for (let x = 0; x <= w; x += 16) { const y = y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 3.1 + ph) * amp * .3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    for (let k = 0; k < 3; k++) { const cx = rnd() * w, cy = rnd() * h; for (let r = 4; r < 40; r += 4) { g.strokeStyle = `rgba(60,34,16,${.18 - r / 300})`; g.beginPath(); g.ellipse(cx, cy, r * 3, r * .6, 0, 0, 7); g.stroke(); } }
    noise(g, w, h, 30000, .08, false);
  });
  woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;
  const woodDark = woodTex.clone(); woodDark.needsUpdate = true;

  const plasterTex = tex(1024, 1024, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); noise(g, w, h, 90000, .06, true); noise(g, w, h, 90000, .06, false); }, false);
  plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping; plasterTex.repeat.set(4, 2);

  const corkTex = tex(1024, 768, (g, w, h) => {
    g.fillStyle = "#B98F62"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const s = 1 + rnd() * 4; g.fillStyle = rnd() > .5 ? `rgba(120,80,44,${.25 + rnd() * .4})` : `rgba(222,186,140,${.2 + rnd() * .35})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, s, s * (.5 + rnd()), rnd() * 3, 0, 7); g.fill(); }
  });
  const feltTex = tex(512, 512, (g, w, h) => { g.fillStyle = "#2A2D33"; g.fillRect(0, 0, w, h); noise(g, w, h, 40000, .07, true); noise(g, w, h, 40000, .12, false); });
  feltTex.wrapS = feltTex.wrapT = THREE.RepeatWrapping; feltTex.repeat.set(3, 1.2);

  /* ---------- materials ---------- */
  const M = {
    wall: std({ color: 0xD9DBDD, roughness: .95, bumpMap: plasterTex, bumpScale: .4 }),
    skirt: std({ color: 0xE9ECEF, roughness: .6 }),
    desk: phys({ map: woodTex, roughness: .5, clearcoat: .35, clearcoatRoughness: .35 }),
    deskSide: phys({ map: woodDark, color: 0xC9B6A4, roughness: .55, clearcoat: .2 }),
    alu: std({ color: 0xC9CDD3, metalness: 1, roughness: .26 }),
    aluDark: std({ color: 0x2A2D33, metalness: .85, roughness: .32 }),
    black: std({ color: 0x0E0F12, roughness: .35, metalness: .3 }),
    frame: phys({ map: woodDark, color: 0xA88468, roughness: .55, clearcoat: .25 }),
    cork: std({ map: corkTex, roughness: 1, bumpMap: corkTex, bumpScale: 1.5 }),
    felt: std({ map: feltTex, roughness: 1 }),
    keycap: std({ color: 0xF4F5F7, roughness: .55 }),
    keycapDark: std({ color: 0xCBD0D6, roughness: .55 }),
    ceramic: phys({ color: 0xF4F5F7, roughness: .22, clearcoat: .8, clearcoatRoughness: .15 }),
    ceramicBlue: phys({ color: 0x2457E6, roughness: .25, clearcoat: .8 }),
    coffee: phys({ color: 0x2A160A, roughness: .08, clearcoat: 1 }),
    corkCoaster: std({ map: corkTex, roughness: 1 }),
    manila: std({ color: 0xE2C27F, roughness: .85 }),
    manilaDark: std({ color: 0xCDAA62, roughness: .85 }),
    paper: std({ color: 0xF7F6F2, roughness: .9 }),
    leather: phys({ color: 0x2C4A3F, roughness: .55, clearcoat: .3 }),
    pot: phys({ color: 0xEDE8E0, roughness: .45, clearcoat: .3 }),
    soil: std({ color: 0x3A2A1E, roughness: 1 }),
    leaf: phys({ color: 0x3F7350, roughness: .45, clearcoat: .4, side: THREE.DoubleSide }),
    leafLight: phys({ color: 0x5C9468, roughness: .45, clearcoat: .4, side: THREE.DoubleSide }),
    strap: std({ color: 0x23272E, roughness: .7 }),
    shadeOut: phys({ color: 0xD9503A, roughness: .35, metalness: .2, clearcoat: .6, side: THREE.FrontSide }),
    shadeIn: std({ color: 0xF6EEDF, roughness: .6, side: THREE.BackSide }),
    bulb: std({ color: 0xFFF3D6, emissive: 0xFFE2A8, emissiveIntensity: 0 }),
    shelf: phys({ map: woodDark, color: 0xB89C82, roughness: .5, clearcoat: .3 }),
    pinRed: phys({ color: 0xD8452E, roughness: .3, clearcoat: 1 }),
    pinBlue: phys({ color: 0x2F6BDF, roughness: .3, clearcoat: 1 }),
    pinGreen: phys({ color: 0x3E9A5A, roughness: .3, clearcoat: 1 }),
    pinYellow: phys({ color: 0xE3B83C, roughness: .3, clearcoat: 1 }),
    steel: std({ color: 0xB7BDC5, metalness: 1, roughness: .3 })
  };

  /* ---------- room ---------- */
  const TOP = 0.75, WALL = -0.46;
  mesh(new THREE.PlaneGeometry(8, 4), M.wall, 0, 1.5, WALL).castShadow = false;
  mesh(rbox(8, .09, .02, .003), M.skirt, 0, TOP - .25 + .045 - .2, WALL + .01);
  const floor = mesh(new THREE.PlaneGeometry(8, 4), std({ color: 0x5E4A3E, roughness: .8 }), 0, 0, 1); floor.rotation.x = -Math.PI / 2;

  /* ---------- desk ---------- */
  const DW = 2.9, DD = .86;
  mesh(rbox(DW, .045, DD, .006), M.desk, 0, TOP - .0225, -.03);
  // cabinet under the top
  const cabinetH = .27, cabFrontZ = .395;
  // cabinet: solid body at the back, a front frame with real openings, and a dark cavity behind each drawer
  const openings = [[-.86, .5, .13], [.1, .6, .08], [1.04, .5, .13]];
  const cabTop = TOP - .045, cabBot = cabTop - cabinetH, frameZ = cabFrontZ - .0175, frameD = .035, cavD = .34;
  mesh(rbox(DW - .02, cabinetH, .4, .003), M.deskSide, 0, cabTop - cabinetH / 2, -.2);
  const rail = (x0, x1, y0, y1) => { if (x1 - x0 > .001 && y1 - y0 > .001) mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, frameD), M.deskSide, (x0 + x1) / 2, (y0 + y1) / 2, frameZ); };
  const L = -(DW - .02) / 2, R = (DW - .02) / 2, oTop = cabTop - .012;
  rail(L, R, oTop, cabTop);
  const sorted = openings.map(([x, w, h]) => [x - w / 2, x + w / 2, oTop - h]).sort((a, b) => a[0] - b[0]);
  let cx0 = L;
  sorted.forEach(([x0, x1, yb]) => { rail(cx0, x0, cabBot, oTop); rail(x0, x1, cabBot, yb); cx0 = x1; });
  rail(cx0, R, cabBot, oTop);
  const cavityMat = std({ color: 0x1B130D, roughness: 1, side: THREE.BackSide });
  openings.forEach(([x, w, h]) => mesh(new THREE.BoxGeometry(w - .004, h - .004, cavD), cavityMat, x, oTop - h / 2, frameZ + frameD / 2 - .004 - cavD / 2, scene, false));
  const drawerZ = frameZ + frameD / 2 + .0015;
  mesh(rbox(DW - .02, TOP - .045 - cabinetH, .7, .003), M.deskSide, 0, (TOP - .045 - cabinetH) / 2, -.05);
  mesh(new THREE.BoxGeometry(DW - .02, .004, .004), std({ color: 0x3A2A1E, roughness: .8 }), 0, TOP - .045 - cabinetH - .002, .31);
  // drawers
  const drawers = [];
  function addDrawer(x, w, h, label) {
    const g = new THREE.Group(); g.position.set(x, TOP - .045 - .012 - h / 2, drawerZ); scene.add(g);
    const front = mesh(rbox(w + .012, h + .008, .022, .004), M.deskSide, 0, 0, .011, g);
    mesh(rbox(w * .42, .012, .012, .005), M.alu, 0, 0, .03, g);
    [-1, 1].forEach(s => mesh(new THREE.CylinderGeometry(.005, .005, .016, 12).rotateX(Math.PI / 2), M.alu, s * w * .19, 0, .024, g));
    // drawer body (visible when pulled out)
    const bodyD = .3, inner = std({ color: 0x6A4E3A, roughness: .85 });
    mesh(new THREE.BoxGeometry(w - .03, .008, bodyD), inner, 0, -h / 2 + .02, -bodyD / 2, g);
    [-1, 1].forEach(s => mesh(new THREE.BoxGeometry(.008, h - .04, bodyD), inner, s * (w / 2 - .02), -.008, -bodyD / 2, g));
    mesh(new THREE.BoxGeometry(w - .03, h - .04, .008), inner, 0, -.008, -bodyD, g);
    const card = tex(512, 256, (c, W, H) => {
      c.fillStyle = "#FBFBF9"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#8A5A12"; c.font = "600 30px 'JetBrains Mono', Menlo, Consolas, monospace"; c.fillText(label, 34, 80);
      c.fillStyle = "#4A525E"; c.font = "400 34px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif"; c.fillText("[Something hidden]", 34, 150);
      c.strokeStyle = "#E3E6EA"; c.lineWidth = 3; for (let y = 190; y < 240; y += 22) { c.beginPath(); c.moveTo(34, y); c.lineTo(W - 34, y); c.stroke(); }
    });
    const cardM = mesh(new THREE.PlaneGeometry(.16, .08), std({ map: card, roughness: .9 }), 0, -h / 2 + .025, -.12, g);
    cardM.rotation.x = -Math.PI / 2; cardM.rotation.z = .08;
    const d = { group: g, open: false, t: 0 };
    g.traverse(o => { if (o.isMesh) o.userData.drawer = d; });
    drawers.push(d);
  }
  openings.forEach(([x, w, h], i) => addDrawer(x, w, h, `[EASTER EGG ${i + 1}]`));

  /* ---------- interactive groups ---------- */
  const hits = [];
  function interactive(id, group, lift = 0.012) {
    group.userData = { id, baseY: group.position.y, lift, hover: 0 };
    group.traverse(o => { if (o.isMesh) { o.userData.target = group; hits.push(o); } });
    return group;
  }

  /* ---------- monitor ---------- */
  const mon = new THREE.Group(); mon.position.set(.13, 0, -.2); scene.add(mon);
  const MW = .88, MH = .515, screenW = .85, screenH = .478;
  const shotCache = {};
  const screenTex = tex(2048, 1152, (g, W, H) => drawScreen(g, W, H));
  screenTex.minFilter = THREE.LinearMipmapLinearFilter;
  function drawScreen(g, W, H) {
    const s = W / 1000;
    g.fillStyle = "#0F1319"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#1A212D"; g.fillRect(0, 0, W, 46 * s);
    [["#FF5F57", 22], ["#FEBC2E", 44], ["#28C840", 66]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(x * s, 23 * s, 7 * s, 0, 7); g.fill(); });
    g.fillStyle = "#8A94A6"; g.font = `400 ${15 * s}px 'JetBrains Mono', Menlo, Consolas, monospace`; g.textAlign = "center"; g.fillText("~/projects", W / 2, 29 * s); g.textAlign = "left";
    g.fillStyle = "#121822"; g.fillRect(0, 46 * s, 360 * s, H - 46 * s);
    g.fillStyle = "#8A94A6"; g.font = `600 ${13 * s}px 'JetBrains Mono', Menlo, Consolas, monospace`; g.fillText("PROJECTS", 26 * s, 88 * s);
    site.projects.slice(0, 5).forEach((p, i) => {
      const y = (108 + i * 86) * s, on = i === current;
      if (on) { g.fillStyle = "#1E2A3D"; rrect(g, 14 * s, y, 332 * s, 74 * s, 10 * s); g.fill(); g.fillStyle = "#3B82F6"; g.fillRect(14 * s, y + 12 * s, 4 * s, 50 * s); }
      g.fillStyle = on ? "#3B82F6" : "#4A5568";
      g.beginPath(); g.moveTo(32 * s, y + 24 * s); g.lineTo(42 * s, y + 24 * s); g.lineTo(46 * s, y + 29 * s); g.lineTo(60 * s, y + 29 * s); g.lineTo(60 * s, y + 46 * s); g.lineTo(32 * s, y + 46 * s); g.fill();
      g.fillStyle = "#EEF1F5"; g.font = `700 ${24 * s}px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`; fitText(g, p.name, 74 * s, y + 34 * s, 260 * s);
      g.fillStyle = "#8A94A6"; g.font = `400 ${17.5 * s}px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`; fitText(g, p.line, 74 * s, y + 58 * s, 260 * s);
    });
    const p = site.projects[current], x0 = 392 * s, pw = 580 * s;
    g.fillStyle = "#1A2535"; rrect(g, x0, 70 * s, pw, 230 * s, 12 * s); g.fill();
    g.fillStyle = "#26344A"; g.fillRect(x0, 112 * s, pw, 2 * s);
    g.fillStyle = "#33435C"; rrect(g, x0 + 20 * s, 86 * s, 90 * s, 12 * s, 6 * s); g.fill(); rrect(g, x0 + pw - 80 * s, 86 * s, 60 * s, 12 * s, 6 * s); g.fill();
    const img = p.shot && shotCache[p.shot];
    if (img && img.complete && img.naturalWidth) {
      const bx = x0 + 8 * s, by = 120 * s, bw = pw - 16 * s, bh = 172 * s, k = Math.min(bw / img.naturalWidth, bh / img.naturalHeight);
      const w = img.naturalWidth * k, h = img.naturalHeight * k;
      g.fillStyle = "#0F1319"; g.fillRect(bx, by, bw, bh); g.drawImage(img, bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
    } else {
      if (p.shot && !shotCache[p.shot]) { const im = new Image(); im.onload = () => screenTex.redraw(); im.src = p.shot; shotCache[p.shot] = im; }
      g.fillStyle = "#6B7A92"; g.font = `400 ${15 * s}px 'JetBrains Mono', Menlo, Consolas, monospace`; g.textAlign = "center"; g.fillText("[Screenshot]", x0 + pw / 2, 214 * s); g.textAlign = "left";
    }
    g.fillStyle = "#EEF1F5"; g.font = `700 ${34 * s}px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`; fitText(g, p.name, x0, 350 * s, pw);
    g.fillStyle = "#A9B2BF"; g.font = `400 ${21 * s}px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`; wrapText(g, p.body, x0, 386 * s, pw, 30 * s, 3);
    let cx = x0; g.font = `400 ${14 * s}px 'JetBrains Mono', Menlo, Consolas, monospace`;
    p.stack.slice(0, 5).forEach(t => { const tw = g.measureText(t).width + 24 * s; if (cx + tw > x0 + pw) return; g.fillStyle = "#1E2A3D"; rrect(g, cx, 456 * s, tw, 30 * s, 15 * s); g.fill(); g.fillStyle = "#A9B2BF"; g.fillText(t, cx + 12 * s, 476 * s); cx += tw + 8 * s; });
    g.fillStyle = "#2457E6"; rrect(g, x0, 504 * s, 86 * s, 36 * s, 8 * s); g.fill();
    g.strokeStyle = "#3A4558"; g.lineWidth = 2 * s; rrect(g, x0 + 98 * s, 504 * s, 86 * s, 36 * s, 8 * s); g.stroke();
    g.font = `600 ${16 * s}px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`; g.textAlign = "center"; g.fillStyle = "#fff"; g.fillText("Live", x0 + 43 * s, 528 * s); g.fillStyle = "#C9D1DC"; g.fillText("Code", x0 + 141 * s, 528 * s); g.textAlign = "left";
  }
  const monBody = new THREE.Group(); mon.add(monBody);
  const SY = TOP + .115 + MH / 2;
  mesh(rbox(MW, MH, .022, .012), M.aluDark, 0, SY, 0, monBody);
  mesh(rbox(MW * .6, MH * .55, .05, .03), M.alu, 0, SY - .02, -.03, monBody);
  const screenMat = phys({ color: 0x000000, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 1, roughness: .12, clearcoat: 1, clearcoatRoughness: .05 });
  const screen = mesh(new THREE.PlaneGeometry(screenW, screenH), screenMat, 0, SY + .006, .0128, monBody, false);
  mesh(new THREE.CylinderGeometry(.004, .004, .002, 16).rotateX(Math.PI / 2), M.black, 0, SY + MH / 2 - .009, .0125, monBody);
  // stand
  mesh(rbox(.08, .3, .022, .008), M.alu, 0, TOP + .15, -.08, monBody).rotation.x = -.12;
  mesh(rbox(.3, .012, .22, .006), M.alu, 0, TOP + .006, -.07, monBody);
  // sticky note on bezel
  const todoTex = tex(256, 220, (g, W, H) => { g.fillStyle = "#F4DD7C"; g.fillRect(0, 0, W, H); g.fillStyle = "#14171C"; g.font = "600 36px 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif"; g.fillText("[to-do]", 22, 62); g.strokeStyle = "#C8AE4A"; g.lineWidth = 3; [110, 150, 190].forEach(y => { g.beginPath(); g.moveTo(22, y); g.lineTo(W - 30, y); g.stroke(); }); });
  const todo = mesh(new THREE.PlaneGeometry(.07, .06), std({ map: todoTex, roughness: .9 }), -MW / 2 + .05, SY - MH / 2 + .02, .0145, monBody);
  todo.rotation.z = .12;
  interactive("projects", monBody, 0);

  /* ---------- corkboard ---------- */
  const board = new THREE.Group(); board.position.set(-.83, 1.46, WALL + .012); scene.add(board);
  const BW = .8, BH = .54, FT = .03;
  mesh(new THREE.BoxGeometry(BW - .02, BH - .02, .01), M.cork, 0, 0, .005, board);
  [[0, BH / 2 - FT / 2, BW, FT], [0, -BH / 2 + FT / 2, BW, FT], [-BW / 2 + FT / 2, 0, FT, BH], [BW / 2 - FT / 2, 0, FT, BH]].forEach(([x, y, w, h]) => mesh(rbox(w, h, .026, .006), M.frame, x, y, .013, board));
  function paper(w, h, texW, draw, x, y, rz, z = .0125, mat = {}) {
    const t = tex(texW, Math.round(texW * h / w), draw);
    const m = mesh(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: .88, ...mat }), x, y, z, board);
    m.rotation.z = rz; m.castShadow = true; return { m, t };
  }
  function pin(x, y, mat) {
    const g = new THREE.Group(); g.position.set(x, y, .013); board.add(g);
    mesh(new THREE.CylinderGeometry(.0012, .0012, .012, 8).rotateX(Math.PI / 2), M.steel, 0, 0, .004, g);
    mesh(new THREE.CylinderGeometry(.0065, .0075, .006, 20).rotateX(Math.PI / 2), mat, 0, 0, .011, g);
    mesh(new THREE.SphereGeometry(.0068, 20, 12), mat, 0, 0, .016, g).scale.z = .6;
  }
  const SANS = "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", MONO = "'JetBrains Mono', Menlo, Consolas, monospace";
  paper(.18, .265, 600, (g, W, H) => {
    g.fillStyle = "#FBFBF9"; rrect(g, 0, 0, W, H, 26); g.fill();
    g.fillStyle = "#2457E6"; rrect(g, 0, 0, W, 86, [26, 26, 0, 0]); g.fill();
    g.fillStyle = "#fff"; g.font = `600 34px ${MONO}`; g.fillText("ID CARD", 30, 56);
    g.fillStyle = "#DCE6FF"; g.font = `400 28px ${MONO}`; g.textAlign = "right"; g.fillText(site.idNo, W - 30, 56); g.textAlign = "left";
    g.fillStyle = "#DCE1E6"; rrect(g, 30, 112, W - 60, 440, 14); g.fill(); g.setLineDash([12, 9]); g.strokeStyle = "#9AA3AE"; g.lineWidth = 3; g.stroke(); g.setLineDash([]);
    g.fillStyle = "#4A525E"; g.font = `400 34px ${MONO}`; g.textAlign = "center"; g.fillText("[ID photo]", W / 2, 345); g.textAlign = "left";
    g.fillStyle = "#14171C"; g.font = `700 60px ${SANS}`; fitText(g, site.name, 30, 640, W - 60);
    g.fillStyle = "#4A525E"; g.font = `400 42px ${SANS}`; fitText(g, site.role, 30, 700, W - 60);
    g.fillStyle = "#14171C"; let bx = 30; while (bx < 300) { const bw = 2 + Math.floor(rnd() * 7); g.fillRect(bx, 750, bw, 80); bx += bw + 3 + Math.floor(rnd() * 6); }
  }, -.24, .03, -.04, .0125, { transparent: true });
  pin(-.24, .155, M.pinRed);
  paper(.32, .235, 900, (g, W, H) => {
    g.fillStyle = "#FBFBF9"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#DCE5EE"; g.lineWidth = 2; for (let y = 170; y < H; y += 76) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = "#F0B8B0"; g.beginPath(); g.moveTo(70, 0); g.lineTo(70, H); g.stroke();
    g.fillStyle = "#4A525E"; g.font = `600 36px ${MONO}`; g.fillText("ABOUT", 96, 96);
    g.fillStyle = "#262C35"; g.font = `400 52px ${SANS}`; wrapText(g, site.about, 96, 160, W - 130, 76, 7);
  }, .1, .1, .02);
  pin(.1, .21, M.pinBlue);
  paper(.2, .14, 560, (g, W, H) => {
    g.fillStyle = "#F4DD7C"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#14171C"; g.font = `600 34px ${MONO}`; g.fillText("SAY HI", 32, 66);
    const icon = (kind, x, y) => {
      g.save(); g.translate(x, y); g.scale(1.6, 1.6); g.strokeStyle = "#14171C"; g.lineWidth = 2.2; g.lineCap = g.lineJoin = "round";
      g.stroke(new Path2D({ mail: "M3 5h18v14H3zM3 7l9 6 9-6", code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16", card: "M3 4h18v16H3zM5.5 17c.8-1.8 2-2.6 3.5-2.6s2.7.8 3.5 2.6M15 9h3M15 13h3" }[kind]));
      if (kind === "card") { g.beginPath(); g.arc(9, 11, 2.5, 0, 7); g.stroke(); }
      g.restore();
    };
    g.font = `600 40px ${SANS}`;
    icon("mail", 30, 102); fitText(g, site.email, 84, 140, W - 110);
    icon("code", 30, 170); g.fillText("GitHub", 84, 208);
    icon("card", 30, 238); g.fillText("LinkedIn", 84, 276);
  }, .03, -.165, -.04);
  pin(.03, -.11, M.pinGreen);
  paper(.08, .095, 300, (g, W, H) => { g.fillStyle = "#FBFBF9"; g.fillRect(0, 0, W, H); g.fillStyle = "#B9C3CE"; g.fillRect(18, 18, W - 36, W - 36); g.fillStyle = "#8E9DAD"; g.beginPath(); g.moveTo(18, W - 18); g.lineTo(110, 150); g.lineTo(170, 210); g.lineTo(220, 170); g.lineTo(W - 18, W - 18); g.fill(); }, .28, -.16, .1);
  pin(.28, -.115, M.pinYellow);
  paper(.17, .05, 600, (g, W, H) => { g.fillStyle = "#E7EEF8"; g.fillRect(0, 0, W, H); g.setLineDash([6, 6]); g.strokeStyle = "#9AA3AE"; g.lineWidth = 3; g.beginPath(); g.moveTo(470, 0); g.lineTo(470, H); g.stroke(); g.setLineDash([]); g.fillStyle = "#2457E6"; g.font = `600 30px ${MONO}`; g.fillText("ADMIT ONE", 26, 70); g.fillStyle = "#4A525E"; g.font = `400 40px ${SANS}`; g.fillText("[ticket]", 26, 140); }, -.24, -.215, .04);
  interactive("about", board, 0);

  /* ---------- wall clock ---------- */
  const clock = new THREE.Group(); clock.position.set(.98, 1.68, WALL + .025); scene.add(clock);
  const faceTex = tex(512, 512, (g, W) => {
    g.fillStyle = "#FBFBF9"; g.beginPath(); g.arc(W / 2, W / 2, W / 2, 0, 7); g.fill();
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, big = i % 5 === 0; g.strokeStyle = big ? "#2B2F36" : "#9AA3AE"; g.lineWidth = big ? 9 : 3; g.beginPath(); g.moveTo(W / 2 + Math.sin(a) * (W / 2 - 26), W / 2 - Math.cos(a) * (W / 2 - 26)); g.lineTo(W / 2 + Math.sin(a) * (W / 2 - (big ? 66 : 44)), W / 2 - Math.cos(a) * (W / 2 - (big ? 66 : 44))); g.stroke(); }
  });
  const cr = .11;
  mesh(new THREE.CylinderGeometry(cr + .012, cr + .012, .03, 64).rotateX(Math.PI / 2), M.aluDark, 0, 0, 0, clock);
  mesh(new THREE.CircleGeometry(cr, 64), std({ map: faceTex, roughness: .7 }), 0, 0, .0168, clock, false).receiveShadow = true;
  const glass = mesh(new THREE.CircleGeometry(cr, 64), phys({ color: 0xffffff, transparent: true, opacity: .08, roughness: 0, metalness: 0, clearcoat: 1 }), 0, 0, .026, clock, false);
  const hand = (len, w, mat, z) => { const p = new THREE.Group(); p.position.z = z; clock.add(p); const m = mesh(new THREE.BoxGeometry(w, len, .002), mat, 0, len / 2 - .012, 0, p); m.castShadow = true; return p; };
  const hH = hand(.06, .007, M.black, .018), mH = hand(.088, .0045, M.black, .02), sH = hand(.096, .0015, std({ color: 0xD8452E }), .022);
  mesh(new THREE.CylinderGeometry(.005, .005, .006, 16).rotateX(Math.PI / 2), std({ color: 0xD8452E }), 0, 0, .023, clock);

  /* ---------- shelf ---------- */
  const shelf = new THREE.Group(); shelf.position.set(.98, 1.3, WALL); scene.add(shelf);
  mesh(rbox(.5, .024, .16, .004), M.shelf, 0, 0, .08, shelf);
  [-.2, .2].forEach(x => { mesh(new THREE.BoxGeometry(.012, .07, .006), M.aluDark, x, -.045, .004, shelf); mesh(new THREE.BoxGeometry(.012, .006, .12), M.aluDark, x, -.015, .06, shelf); });
  const books = [[.032, .235, 0x2E5E8C], [.024, .2, 0xC9583A], [.038, .25, 0x3C4350], [.02, .185, 0xD9B44A], [.026, .215, 0xE9E4DA], [.028, .222, 0x5B8F6A]];
  const decal = o => std({ ...o, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const band = decal({ color: 0xE7D9A8, roughness: .5, metalness: .3 });
  const bookGroup = new THREE.Group(); shelf.add(bookGroup);
  function book(w, h, c, d = .14) {
    const g = new THREE.Group(); bookGroup.add(g);
    const cover = phys({ color: c, roughness: .6, clearcoat: .15 });
    mesh(rbox(w, h, d, .0025), cover, 0, h / 2, 0, g);
    [.12, .86].forEach(f => mesh(new THREE.PlaneGeometry(w * .8, .004), band, 0, h * f, d / 2 + .002, g, false));
    mesh(new THREE.PlaneGeometry(w * .6, h * .32), decal({ color: new THREE.Color(c).multiplyScalar(.75), roughness: .7 }), 0, h * .5, d / 2 + .002, g, false);
    return g;
  }
  let bx = -.225;
  books.slice(0, 5).forEach(([w, h, c]) => { const g = book(w, h, c); g.position.set(bx + w / 2, .012, .08); bx += w + .002; });
  {
    const [w, h, c] = books[5], th = .2, g = book(w, h, c);
    const px = bx + .003 + w * Math.cos(th) + h * Math.sin(th);
    g.rotation.z = th;
    // pivot about bottom-right corner: corner at local (w/2, 0) must sit at (px, 0)
    g.position.x = px - (w / 2) * Math.cos(th);
    g.position.y = .012 - (w / 2) * Math.sin(th);
  }
  interactive("books", bookGroup, .006);
  // photo album, standing and leaning back against the wall
  const album = new THREE.Group(); album.position.set(.15, .012, .075); album.rotation.x = -.1; shelf.add(album);
  const albumCover = phys({ color: 0x3B2F2A, roughness: .55, clearcoat: .25 });
  mesh(rbox(.15, .19, .032, .005), albumCover, 0, .095, 0, album);
  mesh(new THREE.BoxGeometry(.136, .182, .026), std({ color: 0xF1EBDD, roughness: .9 }), .004, .095, 0, album);
  mesh(rbox(.016, .192, .034, .005), phys({ color: 0x2A211D, roughness: .5, clearcoat: .3 }), -.068, .095, 0, album);
  mesh(new THREE.PlaneGeometry(.112, .088), decal({ color: 0xFBFBF9, roughness: .8 }), .006, .112, .0166, album, false);
  const albumPhotoMat = decal({ color: 0xffffff, roughness: .6 });
  mesh(new THREE.PlaneGeometry(.1, .076), albumPhotoMat, .006, .112, .0172, album, false);
  const albumLabel = tex(320, 80, (g, W, H) => { g.fillStyle = "#3B2F2A"; g.fillRect(0, 0, W, H); g.fillStyle = "#E7D9A8"; g.font = "600 34px 'JetBrains Mono', Menlo, Consolas, monospace"; g.textAlign = "center"; g.fillText("PHOTOS", W / 2, 54); });
  mesh(new THREE.PlaneGeometry(.07, .0175), decal({ map: albumLabel, roughness: .6 }), .006, .042, .0168, album, false);
  const loader = new THREE.TextureLoader();
  function setAlbum(i) {
    const p = site.photos[i]; if (!p) return;
    loader.load(p.thumb, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
      const img = t.image, ar = img.width / img.height, want = .1 / .076;
      t.repeat.set(ar > want ? want / ar : 1, ar > want ? 1 : ar / want); t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
      if (albumPhotoMat.map) albumPhotoMat.map.dispose(); albumPhotoMat.map = t; albumPhotoMat.needsUpdate = true; });
  }
  setAlbum(0);
  interactive("album", album, .008);

  /* ---------- plant ---------- */
  const plant = new THREE.Group(); plant.position.set(-1.06, TOP, -.12); scene.add(plant);
  const potProfile = [[0, 0], [.07, 0], [.075, .005], [.085, .15], [.09, .155], [.09, .165], [.08, .165], [.076, .155], [0, .155]].map(([x, y]) => new THREE.Vector2(x, y));
  mesh(new THREE.LatheGeometry(potProfile, 64), M.pot, 0, 0, 0, plant);
  mesh(new THREE.CircleGeometry(.077, 40).rotateX(-Math.PI / 2), M.soil, 0, .148, 0, plant);
  for (let i = 0; i < 13; i++) {
    const h = .26 + rnd() * .2, w = .028 + rnd() * .016;
    const shape = new THREE.Shape(); shape.moveTo(-w / 2, 0); shape.quadraticCurveTo(-w * .75, h * .55, 0, h); shape.quadraticCurveTo(w * .75, h * .55, w / 2, 0); shape.lineTo(-w / 2, 0);
    const geo = new THREE.ShapeGeometry(shape, 12);
    const pos = geo.attributes.position; for (let k = 0; k < pos.count; k++) { const y = pos.getY(k), x = pos.getX(k); pos.setZ(k, Math.pow(y / h, 2) * (.06 + (i % 4) * .025) + Math.abs(x) * .5); } geo.computeVertexNormals();
    const leaf = mesh(geo, i % 3 ? M.leaf : M.leafLight, (rnd() - .5) * .07, .15, (rnd() - .5) * .07, plant);
    leaf.rotation.y = rnd() * Math.PI * 2; leaf.rotation.x = (rnd() - .5) * .5; leaf.rotation.z = (rnd() - .5) * .45;
  }

  /* ---------- mug + coaster ---------- */
  const mug = new THREE.Group(); mug.position.set(-.4, TOP, .1); scene.add(mug);
  mesh(new THREE.CylinderGeometry(.055, .055, .006, 48), M.corkCoaster, 0, .003, 0, mug);
  const mugProfile = []; for (let i = 0; i <= 20; i++) { const t = i / 20; mugProfile.push(new THREE.Vector2(.038 + Math.sin(t * Math.PI) * .002, .006 + t * .1)); }
  mugProfile.unshift(new THREE.Vector2(0, .006)); mugProfile.push(new THREE.Vector2(.034, .106), new THREE.Vector2(.034, .02), new THREE.Vector2(0, .02));
  mesh(new THREE.LatheGeometry(mugProfile, 64), M.ceramic, 0, 0, 0, mug);
  mesh(new THREE.CylinderGeometry(.0405, .0405, .018, 64, 1, true), M.ceramicBlue, 0, .062, 0, mug);
  mesh(new THREE.CircleGeometry(.034, 48).rotateX(-Math.PI / 2), M.coffee, 0, .09, 0, mug);
  const handle = mesh(new THREE.TorusGeometry(.024, .007, 16, 32, Math.PI * 1.2), M.ceramic, .04, .058, 0, mug); handle.rotation.z = -Math.PI * .6;
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .0, depthWrite: false });
  const steam = [0, 1].map(i => { const curve = new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map(k => new THREE.Vector3(Math.sin(k * 1.3 + i) * .008 + (i - .5) * .015, .1 + k * .025, 0))); return mesh(new THREE.TubeGeometry(curve, 30, .0025, 6), steamMat.clone(), 0, 0, 0, mug, false); });

  /* ---------- desk mat, keyboard, mouse ---------- */
  mesh(rbox(.86, .004, .34, .002), M.felt, .2, TOP + .002, .17);
  const kb = new THREE.Group(); kb.position.set(.06, TOP + .004, .18); kb.rotation.x = .03; scene.add(kb);
  mesh(rbox(.44, .014, .135, .006), M.alu, 0, .007, 0, kb);
  const keyGeo = rbox(.0165, .008, .0165, .003, 2);
  const rows = [[15, 0], [14, .009], [13, .013], [12, .02]];
  rows.forEach(([n, inset], r) => {
    const z = -.045 + r * .021, x0 = -.2 + inset, span = .4 - inset * 2, step = span / n;
    for (let i = 0; i < n; i++) { const k = mesh(keyGeo, (i === 0 || i === n - 1) ? M.keycapDark : M.keycap, x0 + step * (i + .5), .017, z, kb); k.scale.x = step / .0185; }
  });
  mesh(rbox(.18, .008, .0165, .003, 2), M.keycap, 0, .017, .039, kb);
  const mouse = new THREE.Group(); mouse.position.set(.47, TOP + .004, .2); scene.add(mouse);
  const mouseGeo = new THREE.SphereGeometry(.03, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2); mouseGeo.scale(1, .55, 1.75);
  mesh(mouseGeo, phys({ color: 0xF1F3F5, roughness: .3, clearcoat: .6 }), 0, 0, 0, mouse);
  mesh(new THREE.BoxGeometry(.0012, .0012, .04), M.keycapDark, 0, .0159, -.022, mouse);
  // keyboard cable
  const cable = new THREE.CatmullRomCurve3([new THREE.Vector3(.06, TOP + .012, .11), new THREE.Vector3(.07, TOP + .006, .05), new THREE.Vector3(.12, TOP + .006, -.02), new THREE.Vector3(.1, TOP + .006, -.16)]);
  mesh(new THREE.TubeGeometry(cable, 40, .0025, 8), std({ color: 0xE5E7EA, roughness: .6 }));

  /* ---------- folder (on a notebook) ---------- */
  const folder = new THREE.Group(); folder.position.set(-.76, TOP, .17); folder.rotation.y = .1; scene.add(folder);
  mesh(rbox(.25, .014, .33, .006), M.leather, .01, .007, .005, folder).rotation.y = -.06;
  mesh(new THREE.BoxGeometry(.008, .0145, .33), std({ color: 0x1A2A24, roughness: .8 }), .09, .0075, .005, folder).rotation.y = -.06;
  mesh(new THREE.BoxGeometry(.226, .004, .305), M.manilaDark, 0, .016, 0, folder);
  mesh(new THREE.BoxGeometry(.21, .003, .3), M.paper, .004, .019, .004, folder);
  mesh(new THREE.BoxGeometry(.226, .003, .3), M.manila, 0, .0215, .006, folder);
  mesh(rbox(.07, .003, .02, .002), M.manila, -.06, .0215, -.158, folder);
  const labelTex = tex(400, 110, (g, W, H) => { g.fillStyle = "#FBF6EA"; g.fillRect(0, 0, W, H); g.fillStyle = "#5A4724"; g.font = "600 38px 'JetBrains Mono', Menlo, Consolas, monospace"; g.fillText("FILES", 28, 70); });
  mesh(new THREE.PlaneGeometry(.09, .025).rotateX(-Math.PI / 2), std({ map: labelTex, roughness: .9, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), -.04, .0245, .1, folder, false);
  const pen = mesh(new THREE.CylinderGeometry(.0045, .0045, .14, 20).rotateZ(Math.PI / 2), phys({ color: 0x1F2A44, roughness: .25, clearcoat: .8 }), .03, .0275, .02, folder); pen.rotation.y = .7;
  interactive("files", folder);

  /* ---------- watch (lying flat) ---------- */
  const watch = new THREE.Group(); watch.position.set(.74, TOP, .19); watch.rotation.y = -.55; watch.scale.setScalar(1.5); scene.add(watch);
  const timeTex = tex(256, 300, (g, W, H) => {
    const r = site.run, F = "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif";
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.textAlign = "center";
    g.fillStyle = "#FC6A2B"; g.font = "600 24px 'JetBrains Mono', Menlo, monospace"; g.fillText("LAST RUN", W / 2, 58);
    g.fillStyle = "#F2F4F7"; g.font = `700 86px ${F}`; g.fillText(r.distanceNum || r.distance.replace(" km", ""), W / 2, 150);
    g.fillStyle = "#AAB2BD"; g.font = `600 28px ${F}`; g.fillText("km", W / 2, 184);
    g.fillStyle = "#F2F4F7"; g.font = `600 30px ${F}`; g.fillText(r.pace, W / 2, 232);
    g.fillStyle = "#8A929D"; g.font = `400 22px ${F}`; fitText(g, r.date.split(" · ")[0], W / 2, 270, 220);
  });
  mesh(rbox(.024, .0045, .095, .0022), M.strap, 0, .0024, -.064, watch);
  mesh(rbox(.024, .0045, .105, .0022), M.strap, 0, .0024, .069, watch);
  [-1, 1].forEach(sg => {
    const seg = mesh(rbox(.024, .0045, .022, .0022), M.strap, 0, .0062, sg * .029, watch); seg.rotation.x = sg * .35;
    mesh(new THREE.BoxGeometry(.03, .005, .006), M.alu, 0, .0075, sg * .0255, watch);
  });
  [0, 1, 2, 3].forEach(i => mesh(new THREE.CylinderGeometry(.0018, .0018, .0012, 10), M.black, 0, .0056, .09 + i * .011, watch, false));
  const buckle = mesh(new THREE.TorusGeometry(.012, .0016, 8, 4).rotateX(Math.PI / 2), M.steel, 0, .004, -.11, watch); buckle.rotation.y = Math.PI / 4; buckle.scale.set(1.2, 1, .8);
  mesh(rbox(.044, .012, .052, .009, 5), M.alu, 0, .008, 0, watch);
  mesh(rbox(.039, .002, .047, .0075, 4), M.black, 0, .0142, 0, watch);
  mesh(new THREE.PlaneGeometry(.031, .037).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: timeTex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), 0, .016, 0, watch, false);
  mesh(new THREE.CylinderGeometry(.0035, .0035, .005, 16).rotateZ(Math.PI / 2), M.steel, .0245, .008, -.006, watch);
  interactive("training", watch, .01);

  /* ---------- lamp ---------- */
  const lamp = new THREE.Group(); lamp.position.set(1.06, TOP, -.14); scene.add(lamp);
  mesh(new THREE.CylinderGeometry(.075, .08, .018, 48), M.aluDark, 0, .009, 0, lamp);
  mesh(new THREE.CylinderGeometry(.006, .006, .004, 16), M.steel, .05, .02, .03, lamp);
  const jointA = new THREE.Vector3(0, .02, 0), jointB = new THREE.Vector3(-.03, .36, .02), jointC = new THREE.Vector3(-.23, .44, .12);
  function rod(a, b, r = .007) { const len = a.distanceTo(b); const m = mesh(new THREE.CylinderGeometry(r, r, len, 16), M.aluDark, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, lamp); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); return m; }
  rod(jointA, jointB); rod(jointB, jointC);
  rod(jointA.clone().add(new THREE.Vector3(.012, 0, 0)), jointB.clone().add(new THREE.Vector3(.012, 0, 0)), .0018);
  [jointA, jointB].forEach(j => mesh(new THREE.SphereGeometry(.013, 20, 14), M.aluDark, j.x, j.y, j.z, lamp));
  const head = new THREE.Group(); head.position.copy(jointC); lamp.add(head); head.rotation.z = .9; head.rotation.x = -.35;
  const shadeGeo = new THREE.CylinderGeometry(.03, .085, .11, 48, 1, true);
  mesh(shadeGeo, M.shadeOut, 0, -.055, 0, head); mesh(shadeGeo, M.shadeIn, 0, -.055, 0, head, false);
  mesh(new THREE.CylinderGeometry(.03, .03, .02, 32), M.shadeOut, 0, .008, 0, head);
  const bulb = mesh(new THREE.SphereGeometry(.028, 24, 16), M.bulb, 0, -.08, 0, head, false);
  const spot = new THREE.SpotLight(0xFFD9A0, 0, 3, .8, .55, 1.6); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.0004; spot.shadow.radius = 6;
  head.add(spot); spot.position.set(0, -.07, 0);
  const spotTarget = new THREE.Object3D(); scene.add(spotTarget); spotTarget.position.set(.7, TOP, .12); spot.target = spotTarget;
  interactive("lamp", lamp, 0);

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0xEEF3FF, 0x8A6A52, .8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xFFF4E6, 2.6); sun.position.set(-2.2, 3.2, 2.6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -2; sun.shadow.camera.right = 2; sun.shadow.camera.top = 2; sun.shadow.camera.bottom = -1; sun.shadow.camera.near = .5; sun.shadow.camera.far = 9; sun.shadow.bias = -.0003; sun.shadow.normalBias = .02; sun.shadow.radius = 4;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xDDE6FF, .5); fill.position.set(2, 1.5, 3); scene.add(fill);

  function applyTheme() {
    const dark = root.dataset.theme === "dark";
    renderer.setClearColor(dark ? 0x12151B : 0xC9CBCD);
    hemi.intensity = dark ? .03 : .5; sun.intensity = dark ? .08 : 3.2; fill.intensity = dark ? .05 : .35;
    scene.environmentIntensity = dark ? .05 : .45;
    spot.intensity = dark ? 9 : 0; M.bulb.emissiveIntensity = dark ? 4 : .2;
    screenMat.emissiveIntensity = dark ? .9 : 1;
    renderer.toneMappingExposure = dark ? 1.15 : .92;
  }
  applyTheme();

  /* ---------- camera framing ---------- */
  const home = { pos: new THREE.Vector3(), target: new THREE.Vector3(.02, 1.1, -.1) };
  const shots = {
    projects: { pos: new THREE.Vector3(.13, 1.12, .9), target: new THREE.Vector3(.13, 1.12, -.2) },
    about: { pos: new THREE.Vector3(-.83, 1.44, .6), target: new THREE.Vector3(-.83, 1.46, WALL) },
    training: { pos: new THREE.Vector3(.74, 1.1, .55), target: new THREE.Vector3(.74, TOP, .19) },
    files: { pos: new THREE.Vector3(-.76, 1.2, .62), target: new THREE.Vector3(-.76, TOP, .17) },
    album: { pos: new THREE.Vector3(1.13, 1.45, .25), target: new THREE.Vector3(1.13, 1.39, WALL + .08) },
    books: { pos: new THREE.Vector3(.86, 1.45, .3), target: new THREE.Vector3(.86, 1.41, WALL + .08) }
  };
  function frameHome() {
    const w = canvas.clientWidth, h = canvas.clientHeight; camera.aspect = w / h;
    const vfov = THREE.MathUtils.degToRad(camera.fov), hSpan = 2.2, vSpan = 1.56;
    const dist = Math.max(vSpan / 2 / Math.tan(vfov / 2), hSpan / 2 / (Math.tan(vfov / 2) * camera.aspect));
    const dir = new THREE.Vector3(0, .2, 1).normalize();
    home.pos.copy(home.target).addScaledVector(dir, dist);
    camera.updateProjectionMatrix();
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); frameHome();
  }
  addEventListener("resize", resize); resize();

  const cam = { pos: home.pos.clone(), target: home.target.clone() };
  let goal = home, focusResolve = null;
  camera.position.copy(cam.pos); camera.lookAt(cam.target);

  /* ---------- interaction ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), par = { x: 0, y: 0, tx: 0, ty: 0 };
  let hovered = null, hoveredDrawer = null;
  function pick(e) {
    const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects([...hits, ...drawers.flatMap(d => { const a = []; d.group.traverse(o => o.isMesh && a.push(o)); return a; })], false)[0];
    return hit ? hit.object : null;
  }
  canvas.addEventListener("pointermove", e => {
    if (document.body.classList.contains("inspecting")) return;
    const r = canvas.getBoundingClientRect(); par.tx = (e.clientX - r.left) / r.width - .5; par.ty = (e.clientY - r.top) / r.height - .5;
    const o = pick(e); hovered = o && o.userData.target || null; hoveredDrawer = o && o.userData.drawer || null;
    canvas.style.cursor = hovered || hoveredDrawer ? "pointer" : "default";
  });
  canvas.addEventListener("pointerleave", () => { hovered = null; hoveredDrawer = null; par.tx = par.ty = 0; });
  canvas.addEventListener("click", e => {
    const o = pick(e); if (!o) return;
    if (o.userData.drawer) { o.userData.drawer.open = !o.userData.drawer.open; return; }
    const id = o.userData.target && o.userData.target.userData.id;
    if (id === "lamp") toggleTheme(); else if (id) location.hash = "#" + id;
  });

  /* ---------- loop ---------- */
  const clockTick = { last: -1 };
  const clk = new THREE.Clock();
  function loop() {
    const dt = Math.min(clk.getDelta(), .05), t = clk.elapsedTime;
    // camera
    const k = reduceMotion ? 1 : 1 - Math.pow(.0015, dt);
    par.x += (par.tx - par.x) * .05; par.y += (par.ty - par.y) * .05;
    const gp = goal.pos.clone(); if (goal === home) gp.add(new THREE.Vector3(par.x * .12, -par.y * .06, 0));
    cam.pos.lerp(gp, k); cam.target.lerp(goal.target, k);
    camera.position.copy(cam.pos); camera.lookAt(cam.target);
    if (focusResolve && cam.pos.distanceTo(goal.pos) < .02) { const r = focusResolve; focusResolve = null; r(); }
    // hover lift
    new Set(hits.map(m => m.userData.target)).forEach(g => { const u = g.userData; u.hover += ((g === hovered ? 1 : 0) - u.hover) * .15; g.position.y = u.baseY + u.hover * u.lift; });
    // drawers
    drawers.forEach(d => { const goalT = d.open ? 1 : (d === hoveredDrawer ? .06 : 0); d.t += (goalT - d.t) * (reduceMotion ? 1 : .09); d.group.position.z = drawerZ + d.t * .2; });
    // steam
    steam.forEach((s, i) => { const ph = (t * .5 + i * .5) % 1; s.material.opacity = Math.sin(ph * Math.PI) * .22; s.position.y = ph * .03; });
    // clock + watch
    const now = new Date(), sec = now.getSeconds() + now.getMilliseconds() / 1000, min = now.getMinutes() + sec / 60, hr = (now.getHours() % 12) + min / 60;
    sH.rotation.z = -sec / 60 * Math.PI * 2; mH.rotation.z = -min / 60 * Math.PI * 2; hH.rotation.z = -hr / 12 * Math.PI * 2;
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  loop();
  document.body.classList.add("ready");

  return {
    applyTheme,
    repaintScreen() { screenTex.redraw(); },
    repaintWatch() { timeTex.redraw(); },
    setAlbum,
    focus(id) { goal = shots[id] || home; hovered = null; return new Promise(r => { if (goal === home || reduceMotion) r(); else focusResolve = r; setTimeout(() => { if (focusResolve) { focusResolve(); focusResolve = null; } }, 1200); }); },
    unfocus() { goal = home; focusResolve = null; }
  };
}
