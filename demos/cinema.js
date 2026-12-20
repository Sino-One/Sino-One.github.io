/* Démo Notes de cinéma : TF-IDF + régression logistique, entraînés sur les critiques IMDB (en anglais). */
window.DEMOS = window.DEMOS || {};
DEMOS.cinema = async boite => {
  if (!window.CINEMA) await new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "demos/cinema-modele.js"; s.onload = ok; s.onerror = ko; document.head.append(s); });
  const index = new Map(CINEMA.m.split(" ").map((m, i) => [m, i]));
  const EXEMPLES = { "Enthousiaste": "A beautiful, moving film. The acting is superb and I loved every minute.", "Déçu": "The plot is boring, the dialogue is awful and I almost fell asleep.", "Partagé": "Great actors, but the script is weak and the ending disappointing." };
  boite.innerHTML = `<label for="critique">Votre critique, en anglais</label><textarea id="critique" rows="3"></textarea>
    <div class="choix">${Object.keys(EXEMPLES).map(n => `<button type="button" class="puce">${n}</button>`).join("")}</div>
    <p class="etat" aria-live="polite"></p><div class="jauge" aria-hidden="true"><i></i></div>
    <p class="mots"></p><p class="aide">Surligné en bleu : les mots qui tirent vers le positif. En rose : vers le négatif. Le texte reste sur votre appareil.</p>`;
  const q = s => boite.querySelector(s), champ = q("textarea");
  function lire() {
    const texte = champ.value, n = new Map();
    for (const m of texte.toLowerCase().match(/[a-z]{2,}/g) || []) if (index.has(m)) n.set(m, (n.get(m) || 0) + 1);
    const poids = new Map([...n].map(([m, k]) => [m, (1 + Math.log(k)) * CINEMA.i[index.get(m)]]));
    const norme = Math.hypot(...poids.values()) || 1; let s = CINEMA.b; const effet = new Map();
    for (const [m, p] of poids) { const e = p / norme * CINEMA.c[index.get(m)]; effet.set(m, e); s += e; }
    const p = Math.min(99, Math.max(1, Math.round(100 / (1 + Math.exp(-s)))));
    boite.dataset.p = p;
    q(".etat").textContent = !n.size ? "Écrivez quelques mots en anglais pour lancer l'analyse." : p >= 60 ? `Critique positive, à ${p} %` : p <= 40 ? `Critique négative, à ${100 - p} %` : `Critique partagée : ${p} % positive`;
    q(".jauge i").style.width = (n.size ? p : 0) + "%";
    q(".mots").replaceChildren(...texte.split(/([a-zA-Z]{2,})/).map(t => { const e = effet.get(t.toLowerCase()); if (!e || Math.abs(e) < .25) return t; const k = document.createElement("mark"); k.className = e > 0 ? "" : "non"; k.textContent = t; return k; }));
  }
  champ.oninput = lire;
  boite.querySelectorAll(".puce").forEach(b => b.onclick = () => { champ.value = EXEMPLES[b.textContent]; lire(); });
  champ.value = EXEMPLES["Enthousiaste"]; lire();
};
