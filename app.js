{
const C = CONTENU, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t ?? "").replace(/ (?=[:;?!»])|(?<=«) /g, "\u00a0").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plat = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); // recherche sans accents
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const NOMS = { web: "Web", data: "Data et ML", photo: "Photo", musique: "Musique" };
const infos = p => [domaines(p), p.annee].filter(Boolean).join(", ");
const domaines = p => p.domaines.map(d => NOMS[d] || d).join(", ");

/* ---------- Identité ---------- */
$$("[data-nom]").forEach(e => e.textContent = C.nom);
$$("[data-exemple]").forEach(e => e.hidden = !C.exemples[e.dataset.exemple]);
$("#email").textContent = C.email; $("#email").href = "mailto:" + C.email;
$("#reseaux").innerHTML = Object.entries(C.reseaux).filter(r => r[1]).map(([n, u]) => `<a href="${esc(u)}" rel="me">${esc(n)}</a>`).join("");

/* ---------- À propos ---------- */
const A = C.apropos;
$("#bio").innerHTML = A.bio.map(t => `<p>${esc(t)}</p>`).join("");
if (A.portrait) { $("#portrait").src = A.portrait; $("#portrait").alt = "Portrait de " + C.nom; $("#portrait").hidden = false; }
if (A.cv) { $("#cv").href = A.cv; $("#cv").hidden = false; }
$("#parcours").innerHTML = A.parcours.map(e => `<li><span>${esc(e.dates)}</span><div><b>${esc(e.titre)}</b><p>${esc(e.lieu)}</p><p>${esc(e.detail)}</p></div></li>`).join("");
$("#outils").innerHTML = Object.entries(A.outils).map(([n, t]) => `<div><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join("");

/* ---------- Trame de points ----------
   Chaque forme est dessinée en niveaux de gris dans un petit canvas caché,
   puis lue pixel par pixel : plus c'est clair, plus le point est gros. */
const T = 62;
const FORMES = {
  web(c) {
    c.lineWidth = 6.5; c.lineCap = c.lineJoin = "round"; c.strokeStyle = "#fff";
    for (const s of [1, -1]) { c.save(); c.translate(31, 31); c.scale(s, 1); c.beginPath();
      c.moveTo(-11, -24); c.bezierCurveTo(-22, -24, -18, -14, -18, -8); c.quadraticCurveTo(-18, 0, -26, 0);
      c.quadraticCurveTo(-18, 0, -18, 8); c.bezierCurveTo(-18, 14, -22, 24, -11, 24); c.stroke(); c.restore(); }
    c.strokeStyle = "#999"; c.lineWidth = 5; c.beginPath(); c.moveTo(35, 18); c.lineTo(27, 44); c.stroke();
  },
  data(c) {
    for (const [x, y, r] of [[17, 18, 15], [46, 24, 13], [25, 46, 14]]) {
      const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, "#fff"); g.addColorStop(.55, "#999"); g.addColorStop(1, "#000");
      c.globalCompositeOperation = "lighten"; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    c.fillStyle = "#777"; for (const [x, y] of [[48, 48], [54, 43], [57, 52], [49, 56], [5, 38], [33, 6], [58, 8]]) c.fillRect(x, y, 1, 1);
  },
  photo(c) {
    c.translate(31, 31);
    for (let k = 0; k < 6; k++) { c.save(); c.rotate(k * Math.PI / 3); c.beginPath(); c.arc(0, 0, 29, -.02, Math.PI / 3 + .02);
      c.lineTo(6, 10.4); c.lineTo(12, 0); c.closePath();
      const g = c.createLinearGradient(29, 0, 8, 22); g.addColorStop(0, "#fff"); g.addColorStop(1, "#3a3a3a"); c.fillStyle = g; c.fill(); c.restore(); }
  },
  echecs(c) {
    const g = c.createLinearGradient(12, 0, 52, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#555"); c.fillStyle = g;
    c.beginPath(); c.arc(31, 15, 10, 0, 7); c.fill(); c.fillRect(20, 25, 22, 4);
    c.beginPath(); c.moveTo(26, 30); c.quadraticCurveTo(26, 43, 16, 48); c.lineTo(46, 48); c.quadraticCurveTo(36, 43, 36, 30); c.fill(); c.fillRect(11, 50, 40, 7);
  },
  treas(c) { // trois piles de pièces
    const g = c.createLinearGradient(6, 0, 56, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#777"); c.fillStyle = g;
    [[6, 3], [23, 5], [40, 7]].forEach(([x, n]) => { for (let i = 0; i < n; i++) { c.beginPath(); c.roundRect(x, 49 - i * 7, 16, 5, 2); c.fill(); } });
  },
  tuteur(c) { // une bulle de dialogue, trois points de suspension
    const g = c.createLinearGradient(6, 0, 56, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#777"); c.fillStyle = g;
    c.beginPath(); c.roundRect(5, 10, 52, 34, 10); c.moveTo(16, 43); c.lineTo(12, 56); c.lineTo(28, 43); c.fill();
    c.fillStyle = "#000"; for (const x of [19, 31, 43]) { c.beginPath(); c.arc(x, 27, 3.5, 0, 7); c.fill(); }
  },
  turf(c) { // un fer à cheval
    const g = c.createLinearGradient(6, 0, 56, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#666"); c.strokeStyle = g; c.lineWidth = 11;
    c.beginPath(); c.moveTo(17, 55); c.bezierCurveTo(4, 30, 8, 9, 31, 9); c.bezierCurveTo(54, 9, 58, 30, 45, 55); c.stroke();
    c.fillStyle = "#000"; for (const [x, y] of [[13, 41], [10, 29], [15, 17], [47, 17], [52, 29], [49, 41]]) c.fillRect(x - 1.5, y - 1.5, 3, 3);
  },
  musique(c) {
    const o = [8, 16, 30, 22, 44, 56, 36, 50, 28, 40, 18, 26, 12]; c.lineCap = "round"; c.lineWidth = 2.6;
    o.forEach((h, i) => { c.strokeStyle = i % 3 ? "#fff" : "#aaa"; c.beginPath(); c.moveTo(4 + i * 4.5, 31 - h / 2); c.lineTo(4 + i * 4.5, 31 + h / 2); c.stroke(); });
  },
};
const cellules = {};
for (const f in FORMES) {
  const k = document.createElement("canvas"); k.width = k.height = T; const c = k.getContext("2d", { willReadFrequently: true });
  c.fillStyle = "#000"; c.fillRect(0, 0, T, T); FORMES[f](c);
  const d = c.getImageData(0, 0, T, T).data, l = [];
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const v = d[(y * T + x) * 4] / 255; if (v > .12) l.push([(x + .5) / T, (y + .5) / T, .2 + .28 * v]); }
  cellules[f] = l;
}
// Version fixe, pour les projets sans image
function vignette(cv, doms) {
  const r = cv.getBoundingClientRect(), k = devicePixelRatio || 1; if (!r.width) return;
  const W = cv.clientWidth, H = cv.clientHeight; cv.width = W * k; cv.height = H * k;
  const c = cv.getContext("2d"); c.scale(k, k); c.fillStyle = getComputedStyle(cv).color;
  const n = Math.min(doms.length, 2), t = Math.min(H * .8, W / n * .86);
  doms.slice(0, n).forEach((d, i) => { const ox = W * (i + .5) / n - t / 2, oy = (H - t) / 2; c.beginPath();
    for (const [x, y, s] of cellules[d] || []) { c.moveTo(ox + x * t, oy + y * t); c.arc(ox + x * t, oy + y * t, s * t / T, 0, 7); } c.fill(); });
}
// Version animée de l'accueil
const toile = $("#trame"), cx = toile.getContext("2d"), N = Math.max(...Object.values(cellules).map(l => l.length));
const pts = Array.from({ length: N }, () => ({ x: 0, y: 0, s: 0, vx: 0, vy: 0, tx: 0, ty: 0, ts: 0 }));
let taille = 0, souris = null, image = 0, cycle = 0;
function forme(f, net) {
  const l = cellules[f];
  pts.forEach((p, i) => { const q = l[Math.floor(i * l.length / N)]; p.tx = q[0]; p.ty = q[1]; p.ts = q[2]; if (net) { p.x = p.tx; p.y = p.ty; p.s = p.ts; p.vx = p.vy = 0; } });
  $$("#formes button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f)); reveil();
}
function reveil() { image ||= requestAnimationFrame(dessin); }
function dessin() {
  image = 0; let bouge = 0; cx.clearRect(0, 0, taille, taille); cx.fillStyle = "#fff"; cx.beginPath();
  for (const p of pts) {
    let ax = (p.tx - p.x) * .035, ay = (p.ty - p.y) * .035;
    if (souris) { const dx = p.x - souris[0], dy = p.y - souris[1], d = Math.hypot(dx, dy) || 1e-3; if (d < .13) { const k = (.13 - d) * .06 / d; ax += dx * k; ay += dy * k; } }
    p.vx = (p.vx + ax) * .82; p.vy = (p.vy + ay) * .82; p.x += p.vx; p.y += p.vy; p.s += (p.ts - p.s) * .1;
    bouge = Math.max(bouge, Math.abs(p.vx) + Math.abs(p.vy), Math.abs(p.ts - p.s) * .01);
    const X = p.x * taille, Y = p.y * taille, r = p.s * taille / T; cx.moveTo(X + r, Y); cx.arc(X, Y, r, 0, 7);
  }
  cx.fill(); if (bouge > 2e-5) reveil(); // au repos, plus aucun calcul
}
const roTrame = new ResizeObserver(() => { const k = Math.min(devicePixelRatio || 1, 2); taille = toile.clientWidth; toile.width = toile.height = taille * k; cx.setTransform(k, 0, 0, k, 0, 0); reveil(); });
roTrame.observe(toile);
const ordre = Object.keys(NOMS); let rang = 2; forme(ordre[rang], true);
if (!calme) {
  cycle = setInterval(() => { if (!document.hidden && scrollY < innerHeight) forme(ordre[rang = (rang + 1) % 4]); }, 4500);
  toile.addEventListener("pointermove", e => { const r = toile.getBoundingClientRect(); souris = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; reveil(); });
  for (const e of ["pointerleave", "pointercancel"]) toile.addEventListener(e, () => { souris = null; reveil(); });
}
$("#formes").onclick = e => { const f = e.target.dataset.f; if (f) { clearInterval(cycle); forme(f, calme); } };

/* ---------- Projets ---------- */
const ordreAnnee = p => typeof p.annee === "number" ? p.annee : p.annee ? 1e4 : 0; // « En cours » d'abord
const PAGE = 10, projets = C.projets.filter(p => C.brouillons || !p.brouillon).sort((a, b) => ordreAnnee(b) - ordreAnnee(a));
const BROUILLON = `<em>Fiche en préparation</em>`;
const etat = { d: "", q: "", t: "", n: PAGE };
const visuel = p => p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : `<canvas data-d="${esc(p.forme || p.domaines.join())}" aria-hidden="true"></canvas>`;
const tracer = () => $$("canvas[data-d]").forEach(c => vignette(c, c.dataset.d.split(",")));
$("#phares").innerHTML = projets.filter(p => p.phare).slice(0, 3).map(p => `<a href="#projet-${esc(p.id)}">${visuel(p)}<div><h3>${esc(p.titre)}</h3><p>${esc(p.resume)}</p><small>${esc(infos(p))}</small></div></a>`).join("");
const roPhares = new ResizeObserver(tracer); roPhares.observe($("#phares"));

$("#domaines").innerHTML = [["", "Tout"], ...Object.entries(NOMS).filter(([d]) => projets.some(p => p.domaines.includes(d)))].map(([d, n]) => `<button type="button" data-d="${d}">${n} (${projets.filter(p => !d || p.domaines.includes(d)).length})</button>`).join("");
const techs = {}; projets.forEach(p => p.tags.forEach(t => techs[t] = (techs[t] || 0) + 1));
$("#techno").innerHTML = `<option value="">Toutes</option>` + Object.keys(techs).sort((a, b) => a.localeCompare(b, "fr")).map(t => `<option value="${esc(t)}">${esc(t)} (${techs[t]})</option>`).join("");

function lister() {
  const mots = plat(etat.q).split(/\s+/).filter(Boolean);
  const l = projets.filter(p => (!etat.d || p.domaines.includes(etat.d)) && (!etat.t || p.tags.includes(etat.t)) &&
    mots.every(m => plat([p.titre, p.resume, p.annee, domaines(p), ...p.tags].join(" ")).includes(m)));
  $("#liste").innerHTML = l.slice(0, etat.n).map(p => `<li><a href="#projet-${esc(p.id)}"><span class="an">${esc(p.annee)}</span><b>${esc(p.titre)}</b><span>${esc(p.resume)}${p.brouillon ? " " + BROUILLON : ""}</span><span class="do">${esc(domaines(p))}</span></a></li>`).join("")
    || `<li class="vide">Aucun projet ne correspond. Essayez un autre mot ou choisissez « Tout ».</li>`;
  $("#compte").textContent = `${l.length} projet${l.length > 1 ? "s" : ""}`;
  $("#plus").hidden = l.length <= etat.n;
  $$("#domaines button").forEach(b => b.setAttribute("aria-pressed", b.dataset.d === etat.d));
}
const filtrer = o => { Object.assign(etat, { n: PAGE }, o); lister(); };
$("#domaines").onclick = e => { const b = e.target.closest("button"); if (b) filtrer({ d: b.dataset.d }); };
$("#recherche").oninput = e => filtrer({ q: e.target.value });
$("#techno").onchange = e => filtrer({ t: e.target.value });
$("#filtres").onsubmit = e => e.preventDefault();
$("#plus").onclick = () => { const i = etat.n; etat.n += PAGE; lister(); $$("#liste a")[i]?.focus(); };
lister();

// Chaque projet a son adresse (#projet-…), donc un lien à partager
const fiche = $("#fiche");
async function lancer(nom, boite) { // chaque démo n'est téléchargée qu'à la demande
  boite.textContent = "Chargement du modèle…";
  try {
    if (!window.DEMOS?.[nom]) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = `demos/${nom}.js`; s.onload = ok; s.onerror = ko; document.head.append(s); });
    await DEMOS[nom](boite);
  } catch { boite.textContent = "La démo n'a pas pu se charger. Rechargez la page pour réessayer."; }
}
function router() {
  const p = projets.find(p => location.hash === "#projet-" + p.id);
  if (!p) { if (fiche.open) fiche.close(); return; }
  fiche.innerHTML = `${visuel(p)}<div><p class="meta">${esc(infos(p))}</p>${p.brouillon ? BROUILLON : ""}<h2 id="ficheTitre">${esc(p.titre)}</h2><p>${esc(p.resume)}</p>${p.demo ? `<div class="demo"><button id="essai" class="bouton" type="button">Essayer la démo</button></div>` : ""}${(p.texte || []).map(t => `<p>${esc(t)}</p>`).join("")}${p.tags.length ? `<p><b>Outils :</b> ${esc(p.tags.join(", "))}</p>` : ""}<p class="actions">${Object.entries(p.liens || {}).map(([n, u]) => `<a class="lien" href="${esc(u)}">${esc(n)}</a>`).join("")}</p></div><button class="x" type="button" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  if (!fiche.open) fiche.showModal(); fiche.scrollTop = 0;
  fiche.querySelectorAll("canvas").forEach(c => vignette(c, c.dataset.d.split(",")));
  const essai = fiche.querySelector("#essai"); if (essai) essai.onclick = () => lancer(p.demo, essai.parentNode);
}
fiche.onclick = e => { if (e.target === fiche || e.target.closest(".x")) fiche.close(); };
fiche.onclose = () => { if (location.hash.startsWith("#projet-")) try { history.replaceState(null, "", "#projets"); } catch { } };
addEventListener("hashchange", router); router();
addEventListener("claude:export", e => e.detail.setRows("#liste", projets.map(p => ({ Année: String(p.annee || ""), Projet: p.titre, Résumé: p.resume, Domaines: domaines(p), Outils: p.tags.join(", "), Liens: Object.values(p.liens || {}).join(" ") }))));

/* ---------- Photos ---------- */
let serie = "", vues = [], vue = 0; const grand = $("#visionneuse");
const series = [...new Set(C.photos.map(p => p.serie).filter(Boolean))];
$("#series").innerHTML = ["", ...series].map(s => `<button type="button" data-s="${esc(s)}">${esc(s || "Toutes")}</button>`).join("");
function exposer() {
  vues = C.photos.filter(p => !serie || p.serie === serie);
  $("#galerie").innerHTML = vues.map((p, i) => `<button type="button" data-i="${i}"><img src="${esc(p.fichier)}" alt="${esc(p.titre)}" loading="lazy"><span aria-hidden="true">${esc(p.titre)}</span></button>`).join("");
  $$("#galerie img").forEach(m => { const f = () => m.naturalWidth && m.parentNode.style.setProperty("--r", m.naturalWidth / m.naturalHeight); m.complete ? f() : m.onload = f; });
  $$("#series button").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === serie));
}
function montrer(i) {
  vue = (i + vues.length) % vues.length; const p = vues[vue], m = grand.querySelector("img");
  m.src = p.fichier; m.alt = p.titre; grand.querySelector("p").textContent = [p.titre, p.serie].filter(Boolean).join(", ") + ` (${vue + 1} sur ${vues.length})`;
  if (!grand.open) grand.showModal();
}
$("#series").onclick = e => { const b = e.target.closest("button"); if (b) { serie = b.dataset.s; exposer(); } };
$("#galerie").onclick = e => { const b = e.target.closest("button"); if (b) montrer(+b.dataset.i); };
grand.onclick = e => { const b = e.target.closest("button"); if (b) +b.dataset.v ? montrer(vue + +b.dataset.v) : grand.close(); };
grand.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); montrer(vue + s); } };
exposer();

/* ---------- Musique ---------- */
const son = new Audio(); son.preload = "metadata"; let piste = -1;
const JOUER = `<svg viewBox="0 0 24 24"><path d="M8 4.5v15l12-7.5z"/></svg>`, PAUSE = `<svg viewBox="0 0 24 24"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>`;
const mn = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "";
const barres = o => [...(o || "1".repeat(90))].map(v => `<i style="--h:${6 + v * 10}"></i>`).join("");
$("#morceaux").innerHTML = C.morceaux.map((m, i) => `<li><button type="button" data-i="${i}"></button><div><h3>${esc(m.titre)}</h3><span>${esc([m.genre, m.annee].filter(Boolean).join(", "))}</span></div><div class="onde"><div style="display:contents">${barres(m.onde)}</div><input type="range" min="0" max="1000" value="0" data-i="${i}" aria-label="Position dans ${esc(m.titre)}"></div><span>${mn(m.duree)}</span></li>`).join("");

async function mesurer(i) { // calcule la forme d'onde si elle n'est pas fournie
  const m = C.morceaux[i]; if (m.onde || !location.protocol.startsWith("http")) return;
  try {
    const b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await (await fetch(m.fichier)).arrayBuffer());
    const d = b.getChannelData(0), n = Math.floor(d.length / 90), v = Array.from({ length: 90 }, (_, k) => { let s = 0; for (let j = k * n; j < (k + 1) * n; j += 8) s += d[j] ** 2; return Math.sqrt(s); });
    const h = Math.max(...v) || 1; m.onde = v.map(x => Math.round(x / h * 9)).join("");
    $$(".onde > div")[i].innerHTML = barres(m.onde); suivre();
  } catch { }
}
function suivre() {
  const f = son.duration ? son.currentTime / son.duration : 0;
  $$("#morceaux li").forEach((li, i) => {
    const ici = i === piste, joue = ici && !son.paused, b = li.querySelector("button");
    if (b.dataset.j !== String(joue)) { b.dataset.j = joue; b.innerHTML = joue ? PAUSE : JOUER; b.setAttribute("aria-label", `${joue ? "Mettre en pause" : "Écouter"} ${C.morceaux[i].titre}`); }
    const l = li.querySelectorAll("i"); l.forEach((e, k) => e.classList.toggle("lu", ici && k < f * l.length));
    li.querySelector("input").value = ici ? f * 1000 : 0;
  });
  $("#lecture").innerHTML = son.paused ? JOUER : PAUSE; $("#lecture").setAttribute("aria-label", son.paused ? "Lecture" : "Pause");
  $("#position").value = f * 1000; $("#temps").textContent = `${mn(son.currentTime)} / ${mn(son.duration)}`;
}
function charger(i) {
  if (i === piste) return; piste = i; son.src = C.morceaux[i].fichier; $("#enCours").textContent = C.morceaux[i].titre;
  $("#lecteur").hidden = false; document.body.classList.add("ecoute"); mesurer(i);
}
const jouer = () => son.play().catch(e => { if (e.name !== "AbortError") $("#enCours").textContent = "Lecture impossible : " + C.morceaux[piste].titre; });
const aller = f => { const g = () => son.currentTime = f * son.duration; son.readyState ? g() : son.addEventListener("loadedmetadata", g, { once: true }); };
$("#morceaux").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i; if (i === piste && !son.paused) son.pause(); else { charger(i); jouer(); } };
$("#morceaux").oninput = e => { const f = e.target.value / 1000; charger(+e.target.dataset.i); aller(f); jouer(); };
$("#lecture").onclick = () => son.paused ? jouer() : son.pause();
$("#position").oninput = e => aller(e.target.value / 1000);
$("#fermer").onclick = () => { son.pause(); piste = -1; $("#lecteur").hidden = true; document.body.classList.remove("ecoute"); suivre(); };
son.onended = () => { if (piste + 1 < C.morceaux.length) { charger(piste + 1); jouer(); } };
for (const e of ["timeupdate", "play", "pause", "loadedmetadata"]) son.addEventListener(e, suivre);
suivre();
}
