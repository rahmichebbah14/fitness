// Le même fichier est chargé dans les quatre pages.
// Les conditions évitent d'agir sur un élément absent de la page.

// 1. ACTIVITÉS : filtrer les cartes avec des boutons.
const boutonsFiltres = document.querySelectorAll('[data-filtre]');
const cartesActivites = document.querySelectorAll('[data-categorie]');
for (const bouton of boutonsFiltres) {
  bouton.addEventListener('click', function () {
    const categorie = bouton.dataset.filtre;
    let nombre = 0;
    for (const carte of cartesActivites) {
      carte.hidden = categorie !== 'tous' && carte.dataset.categorie !== categorie;
      if (!carte.hidden) nombre++;
    }
    for (const autreBouton of boutonsFiltres) {
      const selectionne = autreBouton === bouton;
      autreBouton.classList.toggle('actif', selectionne);
      autreBouton.setAttribute('aria-pressed', String(selectionne));
    }
    document.querySelector('#resultat-filtre').textContent = nombre + ' activité(s) affichée(s).';
  });
}

// 2. ABONNEMENTS : multiplier le tarif par le nombre de mois.
const formuleCalcul = document.querySelector('#formule-calcul');
const duree = document.querySelector('#duree');
function calculerTotal() {
  const total = Number(formuleCalcul.value) * Number(duree.value);
  document.querySelector('#total').textContent = total + ' €';
}
if (formuleCalcul && duree) {
  formuleCalcul.addEventListener('change', calculerTotal);
  duree.addEventListener('change', calculerTotal);
  calculerTotal();
}

// 3. CONTACT : récupérer le choix fait dans une autre page.
const formulaire = document.querySelector('#contact-form');
if (formulaire) {
  const parametres = new URLSearchParams(window.location.search);
  const formule = document.querySelector('#formule');
  const activite = document.querySelector('#activite');
  // Une liste autorisée empêche de présélectionner une valeur inconnue.
  const formules = ['essentiel', 'energie', 'premium'];
  const activites = ['musculation', 'cardio', 'fitness'];
  if (formules.includes(parametres.get('formule'))) formule.value = parametres.get('formule');
  if (activites.includes(parametres.get('activite'))) activite.value = parametres.get('activite');

  // 4. Vérifier les champs, sans envoyer de données sur Internet.
  formulaire.addEventListener('submit', function (evenement) {
    evenement.preventDefault();
    const nom = document.querySelector('#nom');
    const email = document.querySelector('#email');
    const message = document.querySelector('#message');
    const accord = document.querySelector('#accord');
    const retour = document.querySelector('#retour');
    let erreur = '';
    let champInvalide = null;
    if (nom.value.trim().length < 2) {
      erreur = 'Indique un nom d’au moins 2 caractères.'; champInvalide = nom;
    } else if (!email.value.trim() || !email.validity.valid) {
      erreur = 'Indique une adresse e-mail valide.'; champInvalide = email;
    } else if (!formule.value) {
      erreur = 'Choisis une formule.'; champInvalide = formule;
    } else if (message.value.trim().length < 10) {
      erreur = 'Écris un message d’au moins 10 caractères.'; champInvalide = message;
    } else if (!accord.checked) {
      erreur = 'Coche la case pour confirmer que tu comprends le fonctionnement de cette démonstration.';
      champInvalide = accord;
    }
    for (const champ of formulaire.querySelectorAll('input, select, textarea')) {
      champ.removeAttribute('aria-invalid');
      champ.removeAttribute('aria-describedby');
    }
    if (erreur) {
      retour.className = 'erreur';
      retour.textContent = erreur;
      champInvalide.setAttribute('aria-invalid', 'true');
      champInvalide.setAttribute('aria-describedby', 'retour');
      champInvalide.focus();
      return;
    }
    retour.className = 'succes';
    // textContent permet d'afficher le nom sans interpréter de code HTML.
    retour.textContent = 'Merci ' + nom.value.trim() + ' ! Le formulaire est valide. Démonstration terminée : aucune demande envoyée et aucune donnée enregistrée.';
    retour.focus();
  });
}
