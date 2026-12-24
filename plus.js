articles.push(
["Les titres HTML","Les titres organisent la page.","h1 pour le titre principal|h2 pour les parties|h3 pour les détails",`<h2>Mes cours</h2>`],
["Les tableaux HTML","Un tableau range des données en lignes et colonnes.","table crée le tableau|tr crée une ligne|td crée une case",`<table><tr><td>HTML</td><td>Facile</td></tr></table>`],
["Les formulaires","Un formulaire recueille des réponses. Pour les envoyer, il faut un service ou un serveur.","input est un champ|label explique le champ|button valide",`<label>Nom <input type="text"></label>`],
["Les commentaires HTML","Un commentaire explique le code sans s'afficher.","Utile pour se repérer|Reste visible dans le code source|N'y mets aucun secret",`<!-- Menu principal -->`],
["Le menu de navigation","Un menu aide le visiteur à trouver les pages.","nav entoure le menu|Garde des noms courts|Teste chaque lien",`<nav><a href="index.html">Accueil</a> <a href="articles.html">Articles</a></nav>`],
["Les polices en CSS","La police change le style du texte.","Choisis une police lisible|Prévois une police de secours|Évite d'en mélanger trop",`body { font-family: Arial, sans-serif; }`],
["Les classes CSS","Une classe donne le même style à plusieurs éléments.","class dans le HTML|Un point dans le CSS|Réutilisable",`.titre { color: orange; }`],
["Flexbox","Flexbox aligne les éléments facilement.","display:flex active Flexbox|gap ajoute un espace|flex-wrap passe à la ligne",`.menu { display: flex; gap: 10px; flex-wrap: wrap; }`],
["Les coins arrondis","Des coins arrondis adoucissent les boîtes.","border-radius règle l'arrondi|Fonctionne sur les images|50% donne un cercle sur un carré",`img { border-radius: 12px; }`],
["Lire un champ en JavaScript","JavaScript peut lire ce que le visiteur écrit.","getElementById trouve le champ|value lit le texte|textContent affiche sans risque",`const nom = document.getElementById("nom").value;`],
["Les tableaux JavaScript","Un tableau garde plusieurs valeurs.","Le premier numéro est 0|push ajoute|length compte",`const langages = ["HTML", "CSS"];
langages.push("JS");`],
["Les objets JavaScript","Un objet regroupe les informations d'une chose.","Des paires nom et valeur|Le point lit une valeur|Les virgules séparent",`const eleve = { nom: "Sara", note: 15 };`],
["La console du navigateur","La console montre les messages et les erreurs.","Sur ordinateur : touche F12|console.log aide à vérifier|Lis la ligne indiquée",`console.log("Test");`],
["Les variables Python","Python crée une variable avec le signe égal.","Choisis un nom clair|Pas d'espace dans le nom|Majuscules et minuscules comptent",`prix = 10
print(prix * 3)`],
["Les conditions Python","if permet de décider.","Deux-points à la fin|Décale le bloc|else gère l'autre cas",`if note >= 10:
    print("Réussi")`],
["Les boucles Python","for répète des instructions.","range donne des nombres|Il commence à 0|Le bloc est décalé",`for i in range(3):
    print(i)`],
["Les listes Python","Une liste range plusieurs éléments.","Crochets|append ajoute|len compte",`fruits = ["mangue", "banane"]
fruits.append("ananas")`],
["Comprendre Git","Git garde l'historique d'un projet.","commit enregistre une version|push envoie en ligne|pull récupère",`git add .
git commit -m "Ajout article"`],
["Le binaire","L'ordinateur représente les données avec des 0 et des 1.","Un bit vaut 0 ou 1|8 bits font un octet|101 vaut 5",`101 = 4 + 0 + 1 = 5`],
["Les systèmes d'exploitation","Le système fait fonctionner l'appareil et les applications.","Android et iOS sur téléphone|Windows, macOS et Linux sur ordinateur|Les mises à jour corrigent des failles",`Paramètres > À propos du téléphone`],
["Les extensions de fichiers","L'extension indique souvent le type de fichier.","jpg est une image|pdf est un document|apk est une application Android",`photo.jpg.apk est une application, pas une photo`],
["Compresser des fichiers","Un fichier zip regroupe plusieurs fichiers.","Facilite l'envoi|Peut réduire la taille|Méfie-toi des zip inconnus",`cours.zip`],
["Les permissions Android","Une application demande accès à certaines fonctions.","Refuse ce qui est inutile|Vérifie régulièrement|Supprime les applications suspectes",`Une lampe torche n'a pas besoin de tes contacts`],
["Que faire après un vol de téléphone","Agis vite pour protéger tes comptes.","Localise ou verrouille à distance|Fais bloquer la SIM|Change tes mots de passe",`google.com/android/find`],
["Sécuriser son argent mobile","Protège ton code comme de l'argent liquide.","Ne partage jamais ton PIN|Vérifie le solde toi-même|Contrôle le numéro avant d'envoyer",`Un SMS de dépôt peut être faux`],
["Les mises à jour","Elles corrigent des erreurs et des failles.","Installe-les depuis les paramètres|Sauvegarde avant une grosse mise à jour|Garde assez de batterie",`Paramètres > Mise à jour`],
["Écrire un e-mail professionnel","Un message clair obtient plus facilement une réponse.","Objet précis|Salutation polie|Signature avec ton nom",`Objet : Demande de devis pour un site web`],
["Trouver une information fiable","Tout ce qui est en ligne n'est pas vrai.","Cherche la source d'origine|Regarde la date|Compare plusieurs sources",`Qui le dit ? Quand ? Avec quelle preuve ?`],
["Créer un portfolio","Un portfolio montre ce que tu sais faire.","Présente 3 projets|Explique ton rôle|Ajoute un contact",`Projet : site d'articles en HTML et JavaScript`],
["Préparer un site client","Avant de coder, comprends le besoin.","Demande le but du site|Fixe le prix et le délai par écrit|Fais valider une maquette",`Pages : Accueil, Services, Contact`]
);
afficher();
