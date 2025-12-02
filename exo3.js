function analyserAchats(achats, seuilPrix) {
  const achatsFiltres = filtrerAchats(achats, seuilPrix);

  if (achatsFiltres.length === 0) {
    console.log("Aucun achat ne dépasse le seuil");
    return;
  }

  const moyennePrix = calculerMoyennePrix(achatsFiltres);
  const categorieFrequentée = trouverCategoriePlusFrequentée(achatsFiltres);

  console.log("Prix moyen :", moyennePrix);
  console.log("Catégorie la plus fréquente :", categorieFrequentée);
}

function filtrerAchats(achats, seuilPrix) {
  return achats.filter(average => average.price > seuilPrix);
}

function calculerMoyennePrix(achats) {
  const total = achats.reduce((somme, average) => somme + average.price, 0);
  return total / achats.length;
}

function trouverCategoriePlusFrequentée(achats) {
  const compteur = {};

  for (const achat of achats) {
    const categorie = achat.category;
    compteur[categorie] = (compteur[categorie] || 0) + 1;
  }

  let categorieTop = null;
  let max = 0;

  for (const categorie in compteur) {
    if (compteur[categorie] > max) {
      max = compteur[categorie];
      categorieTop = categorie;
    }
  }

  return categorieTop;
}

analyserAchats(
  [
    { price: 50, category: "tech" },
    { price: 120, category: "clothes" },
    { price: 300, category: "tech" },
    { price: 90, category: "home" },
    { price: 500, category: "tech" },
  ],
  100
);
