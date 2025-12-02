function calculerMoyenne(scores) {
  if (!Array.isArray(scores) || scores.length === 0) return null;

  const total = scores.reduce((somme, score) => somme + score, 0);
  return total / scores.length;
}

function evaluerJoueurs(joueurs) {
  const actifs = joueurs
    .filter((j) => j.isActive)
    .map((j) => ({
      name: j.name,
      avg: calculerMoyenne(j.levelScores),
    }))
    .filter((j) => j.avg !== null);

  actifs.sort((a, b) => b.avg - a.avg);

  actifs.forEach((j, index) => {
    j.rank = index + 1;
  });

  return joueurs.map((j) => {
    const info = actifs.find((a) => a.name === j.name);
    return {
      name: j.name,
      rank: info ? info.rank : null,
      avg: info ? info.avg : null,
      active: j.isActive,
    };
  });
}

const joueurs = [
  { name: "Alice", isActive: true, levelScores: [50, 60, 80] },
  { name: "Bob", isActive: false, levelScores: [90, 95, 100] },
  { name: "Charlie", isActive: true, levelScores: [100] },
  { name: "Dylan", isActive: true, levelScores: [] },
];

console.log(JSON.stringify(evaluerJoueurs(joueurs), null, 2));
