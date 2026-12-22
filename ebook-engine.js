function buildEbookBlueprint({ code = "VO-TEST", answers = {} }) {
  const cadre = Number(answers.cadre ?? 35);
  const controle = Number(answers.controle ?? 35);
  const standards = Number(answers.standards ?? 35);
  const score = Math.round((cadre + controle + standards) / 3);

  const archetype =
    score < 45 ? "BETA_REACTIF" : score < 72 ? "HYBRIDE_EN_TRANSITION" : "ALPHA_CADRE";

  const axes = [
    { id: "cadre", label: "Cadre & leadership", val: cadre },
    { id: "controle", label: "Sang-froid & non-réactivité", val: controle },
    { id: "standards", label: "Standards & sélection", val: standards }
  ].sort((a, b) => a.val - b.val);

  const scenarios = [
    {
      titre: "Silence de 12h après un message",
      avant: "Double texto : « Tu m'as vu ? Ça va ? J'ai dit un truc qu'il fallait pas ? »",
      apres: "Rien pendant 24h. Si elle revient : « Salut, je suis en plein bouclage, on en reparle jeudi. »",
      pourquoi: "L'anxiété signale un manque d'options ; le calme maintient la tension."
    },
    {
      titre: "Test de jalousie ou pique",
      avant: "Justification longue pour prouver qu'on ne regarde personne d'autre.",
      apres: "Réponse courte et posée : « Je sais ce que je veux, pas besoin de me justifier. »",
      pourquoi: "Se défendre abaisse ton statut ; trancher sans émotion le protège."
    },
    {
      titre: "Proposition de rendez-vous",
      avant: "« Dis-moi quand t'es libre, je m'adapte à ton emploi du temps. »",
      apres: "« Jeudi 19h30 à [Lieu]. Si t'es prise, dis-moi juste si on reporte à la semaine pro. »",
      pourquoi: "Un homme qui mène propose un cadre clair au lieu de quémander."
    }
  ];

  const protocol30Days = [
    { semaine: "Semaine 1 — Couper la fuite", focus: "Zéro double texto, sommeil/entraînement fixes, audit écran." },
    { semaine: "Semaine 2 — Poser le cadre", focus: "Réponses courtes, limites claires, refus sans excuse." },
    { semaine: "Semaine 3 — Tension & sélection", focus: "Propositions datées, observer la réciprocité, couper les boucles stériles." },
    { semaine: "Semaine 4 — Consolidation", focus: "Projets au centre, posture en situation réelle, réévaluer le score." }
  ];

  return {
    code,
    score,
    archetype,
    axes,
    priorityAxis: axes[0],
    chapters: [
      { num: 1, titre: "Radiographie brutale de ton profil", modules: ["Score", "Pertes de terrain", "Biais de validation"] },
      { num: 2, titre: "Déconstruire le réflexe bêta", modules: ["Sur-disponibilité", "Quête d'approbation", "Gentillesse passive"] },
      { num: 3, titre: "Architecture d'un cadre alpha", modules: ["Autorité calme", "Rareté assumée", "Standards"] },
      { num: 4, titre: "Messages, tests & dynamique", modules: ["Avant/après", "Silences", "Clôture propre"] },
      { num: 5, titre: "Protocole 30 jours", modules: ["Plan hebdo", "Checklists", "Signaux d'alerte"] }
    ],
    scenarios,
    protocol30Days
  };
}

module.exports = { buildEbookBlueprint };
