# PULSE FIT — Mini-projet HTML, CSS et JavaScript

## Ouvrir le site
1. Extraire entièrement Projet_Pulse_Fit.zip.
2. Ouvrir le dossier pulse-fit.
3. Double-cliquer sur index.html.
4. Utiliser le menu pour passer d'une page à l'autre.

Le site fonctionne sans installation, sans connexion Internet et sans compte.
Les fichiers doivent rester ensemble dans le même dossier.

## Les quatre pages
| Fichier | Rôle | Interaction |
| --- | --- | --- |
| index.html | Accueil et présentation de la salle | Navigation vers les autres pages |
| activites.html | Musculation, cardio, fitness et planning | Filtrer les activités |
| abonnements.html | Trois formules et leurs prix | Calculer le prix selon la durée |
| contact.html | Formulaire de demande d'information | Choix présélectionné et validation des champs |

style.css est commun aux quatre pages. script.js contient les interactions.
La salle, les horaires et les tarifs sont fictifs. Le formulaire n'envoie rien,
ne crée pas d'abonnement et ne sauvegarde aucune donnée.

## Lien avec les cours fournis dans c1.zip
- Introduction et HTML5 : squelette HTML, liens relatifs, titres, paragraphes et formulaires.
- Semaine 2 : header, nav, main, section, article, aside, footer et tableau avec en-têtes.
- Semaine 3 : CSS3, sélecteurs, variables CSS, Flexbox, hover, transitions et media queries.
- Semaine 4 : viewport, adaptation au mobile, navigation au clavier et styles de focus.
- Semaine 5 : effets graphiques CSS. L'haltère est dessiné en CSS ; aucune vidéo n'est incluse.
- Initiation JavaScript : variables, conditions, boucles, tableaux, fonctions, DOM et formulaires.
- Semaine 6 : événements click, change et submit avec du JavaScript natif.

Le projet applique une sélection de notions des cours. Il n'utilise pas jQuery.
URLSearchParams (présélection depuis une autre page) est une petite extension
expliquée ci-dessous. Pas de framework ni de serveur nécessaires.

## Explication du HTML
Chaque page possède une partie head pour le titre, l'encodage et les fichiers
CSS/JavaScript. body contient les éléments visibles. nav contient les liens.
main contient le contenu propre à la page. footer contient le pied de page.
Le lien CSS utilise link et le JavaScript est chargé avec script et defer.
Les label sont associés aux champs par les attributs for et id.
aria-current="page" indique la page active dans le menu.

## Explication du CSS
Les variables de :root définissent les couleurs. La classe conteneur limite
la largeur. display:flex aligne les cartes et les colonnes. gap ajoute de
l'espace entre les éléments. border-radius arrondit les angles.
:hover change l'apparence au survol et transition adoucit ce changement.
La règle @media(max-width:760px) empile les colonnes sur petit écran.
:focus-visible rend la navigation au clavier visible.

## Explication du JavaScript
1. querySelector sélectionne un élément ; querySelectorAll en sélectionne plusieurs.
2. addEventListener lance une fonction quand un événement se produit.
3. data-filtre et data-categorie stockent la catégorie d'activité dans le HTML.
4. Une boucle for...of parcourt les cartes. hidden masque les cartes non retenues.
5. classList.toggle modifie l'apparence du filtre actif.
6. Number convertit les valeurs des listes en nombres pour calculer prix × durée.
7. Un lien comme contact.html?formule=energie transmet un choix dans l'adresse.
8. URLSearchParams lit ce choix. includes vérifie qu'il fait partie des valeurs autorisées.
9. submit intercepte la validation du formulaire ; preventDefault évite le rechargement.
10. trim retire les espaces au début et à la fin. Les conditions contrôlent les champs.
11. validity.valid exploite la validation du navigateur pour l'adresse e-mail.
12. textContent affiche le résultat comme du texte, sans exécuter du HTML saisi.

## Scénario pour présenter le projet
1. Ouvrir index.html et présenter les trois technologies.
2. Aller sur Activités ; cliquer sur Force, puis Tout voir.
3. Aller sur Abonnements ; choisir Énergie et 6 mois : le total affiche 174 €.
4. Cliquer sur Choisir Premium : Premium est sélectionné dans Contact.
5. Soumettre le formulaire vide : un message indique le premier champ à corriger.
6. Compléter les champs et cocher la case : une confirmation de démonstration apparaît.
7. Réduire la fenêtre pour montrer l'affichage mobile.

## Exemple de présentation orale
« J'ai créé Pulse Fit, un site fictif de salle de sport composé de quatre pages.
HTML structure les contenus et les formulaires. CSS définit l'apparence et
adapte la disposition au téléphone avec Flexbox et les media queries.
JavaScript filtre les activités, calcule un tarif et vérifie le formulaire.
Les pages sont reliées par des liens relatifs. Le site fonctionne localement,
sans base de données et sans envoi réel du formulaire. »

## Personnaliser
- Modifier le nom du club et les textes dans les quatre fichiers HTML.
- Modifier les couleurs dans :root dans style.css.
- Si les tarifs changent, mettre à jour les cartes, les options du calculateur
  et les options du formulaire pour conserver des prix cohérents.
- Ajouter de vraies photos locales avec img et un texte alternatif alt.
- Une vraie inscription demanderait une partie serveur : elle n'est pas incluse.
