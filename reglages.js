// Applique la taille choisie (1 = normale)
function appliquer(taille) {
  document.documentElement.style.zoom = taille;
}
function choisir(taille) {
  try { localStorage.setItem("taille", taille); } catch (e) {}
  appliquer(taille);
}
try { appliquer(localStorage.getItem("taille") || 1); } catch (e) {}
