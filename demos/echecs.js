/* Démo EasyChess : le CNN entraîné avec PyTorch, exécuté ici en JavaScript pur.
   Image 384 × 384 → 64 cases de 48 × 48 → 13 classes (vide + 12 pièces) → FEN. */
window.DEMOS = window.DEMOS || {};
DEMOS.echecs = async boite => {
  const CLASSES = ".PNBRQKpnbrqk", GLYPHES = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const NOMS = { p: "pion", n: "cavalier", b: "fou", r: "tour", q: "dame", k: "roi" };
  if (!window.ECHECS) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "demos/echecs-modele.js"; s.onload = ok; s.onerror = ko; document.head.append(s); });

  // Poids : pour chaque couche, une échelle par ligne, les biais, puis les entiers 8 bits
  const octets = Uint8Array.from(atob(ECHECS.poids), c => c.charCodeAt(0)).buffer; let o = 0;
  const [C1, C2, F1, F2] = ECHECS.formes.map(([n, m]) => {
    const e = new Float32Array(octets, o, n), b = new Float32Array(octets, o + 4 * n, n), q = new Int8Array(octets, o + 8 * n, n * m);
    o += 8 * n + n * m; o += (4 - o % 4) % 4;
    return { n, m, b, w: Float32Array.from(q, (v, i) => v * e[Math.floor(i / m)]) };
  });
  // Convolution 3 × 3, ReLU, puis max-pooling 2 × 2
  const conv = (x, T, { n, m, b, w }) => {
    const P = T * T, c = m / 9, s = new Float32Array(n * P), H = T / 2, r = new Float32Array(n * H * H);
    for (let k = 0; k < n; k++) {
      s.fill(b[k], k * P, (k + 1) * P);
      for (let i = 0; i < m; i++) {
        const v = w[k * m + i], a = Math.floor(i / 9) * P, dy = Math.floor(i % 9 / 3) - 1, dx = i % 3 - 1;
        for (let y = Math.max(0, -dy); y < Math.min(T, T - dy); y++) {
          const l = k * P + y * T, e = a + (y + dy) * T + dx;
          for (let z = Math.max(0, -dx); z < Math.min(T, T - dx); z++) s[l + z] += v * x[e + z];
        }
      }
      for (let y = 0; y < H; y++) for (let z = 0; z < H; z++) { const j = k * P + 2 * y * T + 2 * z; r[k * H * H + y * H + z] = Math.max(0, s[j], s[j + 1], s[j + T], s[j + T + 1]); }
    }
    return r;
  };
  const dense = (x, { n, m, b, w }) => Array.from({ length: n }, (_, k) => { let s = b[k]; for (let i = 0; i < m; i++) s += w[k * m + i] * x[i]; return s; });
  const lireCase = (px, r, c) => {
    const x = new Float32Array(3 * 2304);
    for (let y = 0; y < 48; y++) for (let z = 0; z < 48; z++) { const j = ((r * 48 + y) * 384 + c * 48 + z) * 4; for (let k = 0; k < 3; k++) x[k * 2304 + y * 48 + z] = px[j + k] / 127.5 - 1; }
    const s = dense(dense(conv(conv(x, 48, C1), 24, C2), F1).map(v => Math.max(0, v)), F2), h = Math.max(...s);
    return [CLASSES[s.indexOf(h)], 1 / s.reduce((t, v) => t + Math.exp(v - h), 0)];
  };

  boite.innerHTML = `<div class="choix" role="group" aria-label="Choisir une image">${ECHECS.exemples.map((u, i) => `<button type="button" data-e="${i}" aria-label="Exemple ${i + 1}"><img src="${u}" alt=""></button>`).join("")}
    <label class="bouton">Choisir une image<input id="echiquierImage" type="file" accept="image/*"></label></div>
    <p class="aide">Image recadrée au bord de l'échiquier, en vue de dessus. Elle reste sur votre appareil.</p>
    <div class="duo"><figure><canvas width="384" height="384" role="img" aria-label="Image analysée"></canvas><figcaption>L'image</figcaption></figure>
    <figure><div class="lu" role="img" aria-label="Échiquier lu par le modèle"></div><figcaption>Ce que lit le modèle</figcaption></figure></div>
    <p class="etat" aria-live="polite"></p>
    <div class="suite" hidden><label for="fen">Position au format FEN</label><input id="fen" readonly>
    <p><label>Trait <select id="trait"><option value="w">aux blancs</option><option value="b">aux noirs</option></select></label> <a class="lien">Analyser sur Lichess</a></p></div>`;
  const q = s => boite.querySelector(s), toile = q("canvas"), cx = toile.getContext("2d", { willReadFrequently: true });
  const lu = q(".lu"), etat = q(".etat"), fen = q("#fen"), trait = q("#trait"); let tour = 0, rangs = "";
  lu.innerHTML = Array.from({ length: 64 }, (_, i) => `<i class="${(i + (i >> 3)) % 2 ? "f" : ""}"></i>`).join("");
  const ecrire = () => { fen.value = `${rangs} ${trait.value} - - 0 1`; q(".suite a").href = "https://lichess.org/analysis/standard/" + fen.value.replace(/ /g, "_"); };
  trait.onchange = ecrire;

  async function analyser(source) {
    const moi = ++tour, im = new Image(); q(".suite").hidden = true;
    try { im.src = source; await im.decode(); } catch { etat.textContent = "Cette image ne peut pas être lue. Essayez un PNG ou un JPEG."; return; }
    if (moi !== tour) return;
    cx.fillStyle = "#fff"; cx.fillRect(0, 0, 384, 384); cx.imageSmoothingQuality = "high"; cx.drawImage(im, 0, 0, 384, 384);
    const px = cx.getImageData(0, 0, 384, 384).data, cases = [...lu.children], vu = [], t0 = performance.now();
    cases.forEach(c => { c.textContent = ""; c.classList.remove("doute", "b"); });
    for (let i = 0; i < 64; i++) {
      const [p, s] = lireCase(px, i >> 3, i % 8); vu.push([p, s]);
      cases[i].textContent = p === "." ? "" : GLYPHES[p.toLowerCase()] + "\uFE0E"; cases[i].classList.toggle("b", p < "a" && p !== "."); cases[i].classList.toggle("doute", s < .6);
      if (i % 4 === 3) { etat.textContent = `Lecture : ${i + 1} cases sur 64`; await new Promise(r => setTimeout(r)); if (moi !== tour) return; }
    }
    // Même règle que l'outil d'origine : la couleur majoritaire parmi les pions du bas donne le sens
    const bas = vu.slice(40).map(v => v[0]), noirsEnBas = bas.filter(p => p === "p").length > bas.filter(p => p === "P").length;
    const l = vu.map(v => v[0]); if (noirsEnBas) l.reverse();
    rangs = Array.from({ length: 8 }, (_, r) => l.slice(r * 8, r * 8 + 8).join("").replace(/\.+/g, m => m.length)).join("/");
    trait.value = noirsEnBas ? "b" : "w"; ecrire();
    const pieces = l.filter(p => p !== ".").length, doute = vu.filter(v => v[1] < .6).length, rois = ["K", "k"].every(k => l.filter(p => p === k).length === 1);
    etat.textContent = `${pieces} pièces reconnues en ${((performance.now() - t0) / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} s, ${noirsEnBas ? "noirs" : "blancs"} en bas.`
      + (doute ? ` ${doute} case${doute > 1 ? "s" : ""} incertaine${doute > 1 ? "s" : ""}, en bleu.` : "") + (rois ? "" : " Il manque un roi ou il y en a trop : vérifiez le cadrage de l'image.");
    lu.setAttribute("aria-label", "Échiquier lu : " + l.map((p, i) => p === "." ? "" : `${NOMS[p.toLowerCase()]} ${p < "a" ? "blanc" : "noir"} ${"abcdefgh"[i % 8]}${8 - (i >> 3)}`).filter(Boolean).join(", "));
    q(".suite").hidden = !rois;
  }
  boite.querySelectorAll("[data-e]").forEach(b => b.onclick = () => analyser(ECHECS.exemples[b.dataset.e]));
  q("#echiquierImage").onchange = e => { const f = e.target.files[0]; if (f) { const u = URL.createObjectURL(f); analyser(u).finally(() => URL.revokeObjectURL(u)); e.target.value = ""; } };
  analyser(ECHECS.exemples[0]);
};
