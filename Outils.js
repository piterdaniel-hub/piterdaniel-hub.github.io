(function () {
"use strict";
const $ = id => document.getElementById(id);
const txt = (id, t) => { $(id).textContent = t; };
const on = (id, ev, f) => $(id).addEventListener(ev, f);
const nombre = s => { const v = String(s).replace(/\s/g, "").replace(",", "."); return v === "" ? NaN : Number(v); };
const fmt = x => x.toLocaleString("fr-FR", { maximumFractionDigits: 6 });

function copier(texte, btn) {
  if (!texte) return;
  const avant = btn.textContent;
  navigator.clipboard.writeText(texte)
    .then(() => { btn.textContent = "Copié ✓"; }, () => { btn.textContent = "Copie impossible"; })
    .finally(() => setTimeout(() => { btn.textContent = avant; }, 1500));
}
function bouton(zone, nom, action) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "mini-btn"; b.textContent = nom;
  b.onclick = () => action(b);
  zone.append(b);
  return b;
}
function lignes(id, liste) {
  $(id).replaceChildren(...liste.map(([nom, valeur]) => {
    const d = document.createElement("div"); d.className = "ligne-copie";
    const s = document.createElement("span"); s.textContent = nom + " : ";
    const c = document.createElement("code"); c.textContent = valeur;
    d.append(s, c);
    bouton(d, "Copier", b => copier(String(valeur), b));
    return d;
  }));
}
/* Chaque outil est protégé : une erreur n'arrête pas les autres */
function essayer(nom, f) { try { f(); } catch (e) { console.error(nom, e); } }

function alea(n) {
  const t = new Uint32Array(1), limite = Math.floor(4294967296 / n) * n;
  do { crypto.getRandomValues(t); } while (t[0] >= limite);
  return t[0] % n;
}
function force(barre, bits) {
  const [nom, couleur] = bits < 40 ? ["faible", "#d93025"] : bits < 60 ? ["moyenne", "#ff8a00"] : bits < 80 ? ["forte", "#9acd32"] : ["très forte", "#2ea043"];
  $(barre).style.width = Math.min(bits, 100) + "%";
  $(barre).style.background = couleur;
  return "Force " + nom + " (environ " + Math.round(bits) + " bits)";
}

/* 1. Générateur de mot de passe */
essayer("mdp", () => {
  const generer = () => {
    const pin = $("mdp-mode").value === "pin";
    let jeux = pin ? ["0123456789"] : [["mdp-maj","ABCDEFGHIJKLMNOPQRSTUVWXYZ"],["mdp-min","abcdefghijklmnopqrstuvwxyz"],["mdp-chi","0123456789"],["mdp-sym","!@#$%&*?-_+="]].filter(x => $(x[0]).checked).map(x => x[1]);
    if (!pin && $("mdp-amb").checked) jeux = jeux.map(j => j.replace(/[Il1O0]/g, ""));
    txt("mdp-erreur", jeux.length ? "" : "Coche au moins un type de caractère.");
    if (!jeux.length) { $("mdp-sortie").replaceChildren(); return; }
    const long = Number($("mdp-long").value), tout = jeux.join("");
    const creer = () => {
      const r = jeux.map(j => j[alea(j.length)]);
      while (r.length < long) r.push(tout[alea(tout.length)]);
      for (let i = r.length - 1; i > 0; i--) { const k = alea(i + 1); [r[i], r[k]] = [r[k], r[i]]; }
      return r.join("");
    };
    lignes("mdp-sortie", Array.from({ length: Number($("mdp-nb").value) }, (_, i) => [String(i + 1), creer()]));
    txt("mdp-force", force("mdp-barre", long * Math.log2(tout.length)));
  };
  on("mdp-long", "input", () => txt("mdp-long-val", $("mdp-long").value));
  on("mdp-generer", "click", generer);
});

/* 2. Testeur */
essayer("test", () => {
  on("test-voir", "change", () => { $("test-mdp").type = $("test-voir").checked ? "text" : "password"; });
  on("test-mdp", "input", () => {
    const m = $("test-mdp").value;
    let choix = 0; const conseils = [];
    [[/[a-z]/,26,"minuscules"],[/[A-Z]/,26,"majuscules"],[/\d/,10,"chiffres"],[/[^a-zA-Z0-9]/,32,"symboles"]].forEach(([r, n, nom]) => {
      if (r.test(m)) choix += n; else conseils.push("Ajoute des " + nom);
    });
    if (m.length < 14) conseils.push("Utilise au moins 14 caractères");
    let bits = m ? m.length * Math.log2(choix) : 0;
    if (/password|motdepasse|123456|azerty|qwerty|admin/i.test(m)) { bits = Math.min(bits, 20); conseils.unshift("Évite les mots très connus"); }
    const t = force("test-barre", bits);
    txt("test-niveau", m ? t : "");
    $("test-conseils").replaceChildren(...(m ? conseils : []).map(c => { const li = document.createElement("li"); li.textContent = c; return li; }));
  });
});

/* 3. Empreintes SHA */
essayer("hash", () => {
  let tour = 0;
  on("hash-texte", "input", async () => {
    const t = $("hash-texte").value, moi = ++tour, res = [];
    try {
      for (const a of ["SHA-1", "SHA-256", "SHA-512"]) {
        const h = await crypto.subtle.digest(a, new TextEncoder().encode(t));
        res.push([a, Array.from(new Uint8Array(h), o => o.toString(16).padStart(2, "0")).join("")]);
      }
      if (moi === tour) lignes("hash-sortie", t ? res : []);
    } catch (e) { txt("hash-erreur", "Calcul impossible sur ce navigateur."); }
  });
});

/* 4. Octets */
essayer("conv", () => {
  const unites = ["octets", "Ko", "Mo", "Go", "To"];
  unites.forEach((u, i) => $("conv-unite").add(new Option(u, i)));
  const calc = () => {
    const v = nombre($("conv-valeur").value), base = Number($("conv-base").value);
    const o = v * base ** Number($("conv-unite").value);
    lignes("conv-sortie", v >= 0 ? unites.map((u, i) => [base === 1024 && i ? u[0] + "io" : u, fmt(o / base ** i)]) : []);
  };
  ["conv-valeur", "conv-unite", "conv-base"].forEach(id => on(id, "input", calc));
  calc();
});

/* 5. Réseau IPv4 */
essayer("cidr", () => {
  const ip = n => [24, 16, 8, 0].map(d => (n >>> d) & 255).join(".");
  on("cidr-calculer", "click", () => {
    const m = $("cidr-entree").value.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/);
    const ok = m && m.slice(1, 5).every(x => x <= 255) && m[5] <= 32;
    txt("cidr-erreur", ok ? "" : "Écris par exemple 192.168.1.10/24");
    if (!ok) { lignes("cidr-sortie", []); return; }
    const p = Number(m[5]), adr = m.slice(1, 5).reduce((a, x) => a * 256 + Number(x), 0);
    const masque = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0;
    const reseau = (adr & masque) >>> 0, diff = (reseau | ~masque) >>> 0;
    lignes("cidr-sortie", [["Masque", ip(masque)], ["Réseau", ip(reseau)], ["Diffusion", ip(diff)],
      ["Hôtes utilisables", p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2]]);
  });
});

/* 6. Bases */
essayer("bases", () => {
  const calc = () => {
    const base = Number($("base-de").value), t = $("base-val").value.trim().toLowerCase();
    const chiffres = "0123456789abcdef".slice(0, base);
    const ok = t !== "" && [...t].every(c => chiffres.includes(c));
    txt("base-erreur", ok || !t ? "" : "Chiffre interdit dans ce système.");
    let n = 0n;
    if (ok) for (const c of t) n = n * BigInt(base) + BigInt(chiffres.indexOf(c));
    lignes("base-sortie", ok ? [["Décimal", n.toString()], ["Binaire", n.toString(2)], ["Octal", n.toString(8)], ["Hexadécimal", n.toString(16).toUpperCase()]] : []);
  };
  on("base-val", "input", calc); on("base-de", "change", calc); calc();
});

/* 7. Base64 et URL */
essayer("b64", () => {
  const ajouter = (nom, f) => bouton($("b64-boutons"), nom, () => {
    try { $("b64-sortie").value = f($("b64-entree").value); txt("b64-erreur", ""); }
    catch (e) { txt("b64-erreur", "Texte impossible à décoder."); }
  });
  ajouter("Encoder Base64", t => btoa(Array.from(new TextEncoder().encode(t), o => String.fromCharCode(o)).join("")));
  ajouter("Décoder Base64", t => new TextDecoder().decode(Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0))));
  ajouter("Encoder URL", encodeURIComponent);
  ajouter("Décoder URL", decodeURIComponent);
  on("b64-copier", "click", () => copier($("b64-sortie").value, $("b64-copier")));
});

/* 8. JSON */
essayer("json", () => {
  const ajouter = (nom, espaces) => bouton($("json-boutons"), nom, () => {
    try { $("json-sortie").value = JSON.stringify(JSON.parse($("json-entree").value), null, espaces); txt("json-msg", "JSON valide ✓"); }
    catch (e) { $("json-sortie").value = ""; txt("json-msg", "JSON invalide : " + e.message); }
  });
  ajouter("Formater", 2); ajouter("Minifier", 0);
  on("json-copier", "click", () => copier($("json-sortie").value, $("json-copier")));
});

/* 9. Couleurs */
essayer("couleur", () => {
  const montrer = hex => {
    const ok = /^#[0-9a-f]{6}$/i.test(hex);
    txt("col-erreur", ok ? "" : "Format attendu : #ffa500");
    if (!ok) return;
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255, d = max - min, l = (max + min) / 2;
    let h = 0;
    if (d) h = max === r / 255 ? ((g - b) / 255 / d + 6) % 6 : max === g / 255 ? (b - r) / 255 / d + 2 : (r - g) / 255 / d + 4;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    $("col-apercu").style.background = hex; $("col-pick").value = hex.toLowerCase();
    lignes("col-sortie", [["HEX", hex], ["RGB", "rgb(" + r + ", " + g + ", " + b + ")"], ["HSL", "hsl(" + Math.round(h * 60) + ", " + Math.round(s * 100) + "%, " + Math.round(l * 100) + "%)"]]);
  };
  on("col-pick", "input", () => { $("col-hex").value = $("col-pick").value; montrer($("col-pick").value); });
  on("col-hex", "input", () => montrer($("col-hex").value.trim()));
  montrer($("col-hex").value);
});

/* 10. Calculatrice (sans eval) */
function calculer(t) {
  const m = t.match(/\d+(\.\d*)?|\.\d+|./g) || [];
  let i = 0;
  const prendre = c => m[i] === c && ++i > 0;
  const somme = () => { let v = produit(); for (;;) { if (prendre("+")) v += produit(); else if (prendre("-")) v -= produit(); else return v; } };
  const produit = () => { let v = valeur(); for (;;) { if (prendre("×")) v *= valeur(); else if (prendre("÷")) v /= valeur(); else return v; } };
  const valeur = () => {
    if (prendre("-")) return -valeur();
    let v;
    if (prendre("(")) { v = somme(); if (!prendre(")")) throw Error(); }
    else { v = Number(m[i++]); }
    while (prendre("%")) v /= 100;
    return v;
  };
  const r = somme();
  if (i < m.length || !Number.isFinite(r)) throw Error();
  return Number(r.toPrecision(12));
}
essayer("calc", () => {
  const g = $("calc-grille");
  g.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0";
  let e = "";
  ["C","(",")","÷","7","8","9","×","4","5","6","-","1","2","3","+","0",".","%","=","⌫"].forEach(k => bouton(g, k, () => {
    if (k === "=") {
      try { const r = String(calculer(e)); txt("calc-sous", e + " ="); e = r; }
      catch (x) { txt("calc-sous", "Calcul impossible"); }
    } else if (k === "C") { e = ""; txt("calc-sous", ""); }
    else if (k === "⌫") e = e.slice(0, -1);
    else e += k;
    txt("calc-ecran", e || "0");
  }));
});

/* 11. Pourcentages */
essayer("pct", () => {
  const calc = () => {
    const a = nombre($("pct-a").value), b = nombre($("pct-b").value);
    lignes("pct-sortie", isNaN(a) || isNaN(b) ? [] : [[a + " % de " + b, fmt(b * a / 100)], [b + " + " + a + " %", fmt(b * (1 + a / 100))],
      [b + " - " + a + " %", fmt(b * (1 - a / 100))], [a + " sur " + b, b ? fmt(a / b * 100) + " %" : "impossible"]]);
  };
  on("pct-a", "input", calc); on("pct-b", "input", calc); calc();
});

/* 12. Bloc-notes */
essayer("notes", () => {
  const n = $("notes");
  const stats = () => txt("notes-stats", n.value.length + " caractères");
  const garder = () => { try { localStorage.setItem("rts-notes", n.value); } catch (e) {} stats(); };
  try { n.value = localStorage.getItem("rts-notes") || ""; } catch (e) {}
  stats();
  on("notes", "input", garder);
  on("notes-copier", "click", () => copier(n.value, $("notes-copier")));
  on("notes-effacer", "click", () => { if (confirm("Effacer les notes ?")) { n.value = ""; garder(); } });
  on("notes-telecharger", "click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([n.value], { type: "text/plain" }));
    a.download = "notes.txt"; a.click();
  });
});

/* 13. Texte */
essayer("texte", () => {
  const entree = $("txt-entree"), sortie = $("txt-sortie");
  const sansAccents = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  [["MAJUSCULES", t => t.toUpperCase()], ["minuscules", t => t.toLowerCase()], ["Sans accents", sansAccents],
   ["Slug", t => sansAccents(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")],
   ["Inverser", t => [...t].reverse().join("")]].forEach(([nom, f]) => bouton($("txt-boutons"), nom, () => { sortie.value = f(entree.value); }));
  on("txt-entree", "input", () => { const t = entree.value.trim(); txt("txt-stats", (t ? t.split(/\s+/).length : 0) + " mots, " + entree.value.length + " caractères"); });
  on("txt-copier", "click", () => copier(sortie.value, $("txt-copier")));
  on("txt-reprendre", "click", () => { entree.value = sortie.value; });
});

/* Recherche, filtres, informations */
essayer("recherche", () => {
  const outils = [...document.querySelectorAll(".outil")];
  const n = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let cat = "Tous";
  const filtrer = () => {
    const q = n($("rech-outil").value);
    let total = 0;
    outils.forEach(o => {
      const ok = (cat === "Tous" || o.dataset.cat === cat) && n(o.querySelector("summary").textContent + " " + o.dataset.mots).includes(q);
      o.hidden = !ok; if (ok) total++;
    });
    txt("compteur-outils", total + " outil(s)");
  };
  ["Tous", ...new Set(outils.map(o => o.dataset.cat))].forEach(c => bouton($("filtres-outils"), c, () => { cat = c; filtrer(); }));
  on("rech-outil", "input", filtrer);
  filtrer();
});
essayer("infos", () => txt("infos-texte", "Version : outils v16\nNavigateur : " + navigator.userAgent));
})();
