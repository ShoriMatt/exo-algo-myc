function trouverMeilleurUtilisateur(utilisateurs, seuil) {
  const totauxUtilisateurs = calculerTotaux(utilisateurs, seuil);

  const utilisateursTrier = trierParTotal(totauxUtilisateurs);

  const meilleurUtilisateur = utilisateursTrier.length > 0 ? utilisateursTrier[0].nom : null;

  console.log("Utilisateur avec le meilleur score :", meilleurUtilisateur);
  return meilleurUtilisateur;
}

function calculerTotaux(utilisateurs, seuil) {
  const resultats = [];
  for (const utilisateur of utilisateurs) {
    let total = 0;

    for (const score of utilisateur.scores) {
      if (score >= seuil) {
        total += score;
      }
    }

    if (total > 0) {
      resultats.push({ nom: utilisateur.nom, total });
    }
  }
  return resultats;
}

function trierParTotal(utilisateurs) {
  return utilisateurs.sort((a, b) => b.total - a.total);
}

const utilisateurs = [
  { nom: "Alice", scores: [50, 120, 80] },
  { nom: "Bob", scores: [200, 90, 300] },
  { nom: "Charlie", scores: [10, 20, 30] },
];

const seuil = 100;
const meilleur = trouverMeilleurUtilisateur(utilisateurs, seuil);
console.log("Résultat retourné :", meilleur);
