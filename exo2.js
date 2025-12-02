function genererMatchs(joueurs) {
  const liste = [...joueurs];

  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }

  const matchs = [];

  for (let i = 0; i < liste.length - 1; i += 2) {
    matchs.push([liste[i], liste[i + 1]]);
  }

  if (liste.length % 2 !== 0) {
    const joueurExempt = liste[liste.length - 1];
    matchs.push({ exempt: joueurExempt });
  }

  return matchs;
}

const joueurs1 = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
const joueurs2 = ["Alice", "Bob", "Charlie", "David", "Eve"];

function afficherMatchs(matchs) {
  console.log("=== Résultats des matchs ===");

  let numero = 1;
  for (let i = 0; i < matchs.length; i++) {
    const element = matchs[i];

    if (Array.isArray(element)) {
      console.log(`Match ${numero} : ${element[0]} vs ${element[1]}`);
      numero++;
    } else {
      console.log(`Joueur exempt : ${element.exempt}`);
    }
  }

  console.log("============================\n");
}

const resultat1 = genererMatchs(joueurs1);
afficherMatchs(resultat1);

const resultat2 = genererMatchs(joueurs2);
afficherMatchs(resultat2);
