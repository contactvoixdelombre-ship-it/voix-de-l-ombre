// Le contenu de l'e-book reste côté serveur : il n'est envoyé qu'après paiement.
const AX = {
  CU: "Culpabilisation",
  CH: "Chantage affectif",
  TS: "Tests de soumission",
  ME: "Qui mène",
  EG: "Ton ego",
  EN: "Ce que tu encaisses",
  CA: "Ton cadre",
  SF: "Sang-froid",
  DE: "Décision"
};

const SEQ1 = "CU CU CU CU CU CH CH CH CH TS TS TS TS ME ME ME ME ME".split(" ");
const SEQ2 = "EG EG EG EG EN EN EN EN CA CA CA CA SF SF SF DE DE".split(" ");

// Par axe : [score < 50 %, score >= 50 %]. Chaque version : [texteComplet, règle]
const T = {
  CU: [
    [
      "Dans ta relation, la culpabilité n'est pas ton réflexe principal : quand tu veux voir tes amis ou avancer sur un projet, tu poses ton choix sans avoir l'impression de devoir payer une amende morale. Pourtant, ne relâche pas ta vigilance. Un couple sans cohabitation peut vite créer des angles morts, et c'est souvent quand tout semble calme qu'on cesse d'observer les petits signaux. Garde cette clarté : tu peux être attentif à ce qu'elle ressent sans accepter de porter la responsabilité de ses émotions à sa place.",
      "La bienveillance ne demande pas que tu t'excuses d'exister."
    ],
    [
      "Ici, le mécanisme est clair : on te fait payer tes choix avec un reproche, un soupir ou un sous-entendu qui te force à te justifier. Tu sors avec tes amis, on te répond que tu laisses l'autre seule ; tu poses une limite, et soudain tu as l'air égoïste. Plus tu te défends, plus tu valides l'idée que tu es en faute. Pour reprendre l'axe, cesse de plaider ton innocence sur des choses saines : dis calmement ce que tu fais, puis tiens le silence au lieu de sur-expliquer.",
      "Ne te justifie jamais pour un choix que tu assumes."
    ]
  ],
  CH: [
    [
      "Les demandes restent relativement directes et un refus n'entraîne pas systématiquement une punition lourde. C'est un terrain sain, mais fragile : le chantage affectif commence rarement par une rupture brutale. Il s'installe quand on comprend qu'un froid, un retrait ou une distance te fait reculer plus vite qu'un débat. Garde la tête froide et observe comment réagit l'autre la prochaine fois que tu dis non.",
      "Un refus calme révèle la solidité réelle d'un lien."
    ],
    [
      "Le chantage affectif te tient par ce que tu crains de perdre : l'affection, la paix, la présence. Quand tu refuses, le climat change, la chaleur se coupe ou la menace plane, et tu finis par céder juste pour faire retomber la pression. Le piège, c'est que chaque concession entraîne l'autre à monter d'un cran. Réponds avec douceur mais fermeté : tu peux aimer quelqu'un sans acheter sa présence au prix de ta dignité.",
      "N'achète jamais une trêve avec ta colonne vertébrale."
    ]
  ],
  TS: [
    [
      "Tu n'es pas constamment mis à l'épreuve sur ton obéissance, et ta parole garde du poids. Quand tu donnes un avis ou fixes un cap, il est encore pris en compte. Reste attentif aux micro-tests du quotidien : une remarque anodine, une petite contradiction devant d'autres, un détail laissé traîner pour voir si tu vas ramasser. Ta constance reste ta meilleure défense.",
      "Ce que tu laisses passer aujourd'hui devient la norme de demain."
    ],
    [
      "On te teste pour mesurer jusqu'où tu plies. Cela peut passer par une pique devant des proches, une consigne changée au dernier moment ou une demande inutile juste pour voir si tu exécutes. À chaque fois que tu obéis contre ton instinct, tu envoies le signal que ton cadre est négociable. Reprends la main sur les petites choses : dis non clairement, sans agressivité, et ne reviens pas dessus.",
      "Un homme qui obéit par peur de déplaire n'est plus libre."
    ]
  ],
  ME: [
    [
      "La direction du couple repose encore sur un échange : tu gardes ta part d'initiative et tu n'as pas besoin de demander la permission pour respirer. Dans une relation à distance ou sans cohabitation, le vrai danger est de laisser le pilotage glisser par paresse ou par confort. Continue de porter tes propres projets, de décider de ton agenda et de garder un espace à toi.",
      "Mener, ce n'est pas dominer ; c'est tenir sa place."
    ],
    [
      "C'est l'autre qui mène, et tu t'en accommodes souvent en appelant ça de la maturité ou de la patience. Tu demandes l'accord, tu ajustes tes plans, tu laisses passer tes envies pour éviter l'accrochage. À force, tu perds l'habitude de trancher et tu ressens une colère sourde que tu n'oses pas exprimer. Reviens au réel : choisis au moins un domaine concret cette semaine et assume-le jusqu'au bout.",
      "Si tu ne tiens pas le gouvernail, quelqu'un d'autre choisit le cap."
    ]
  ],
  EG: [
    [
      "Ton ego ne te pilote pas en aveugle : tu sais encaisser une remarque sans partir en guerre ni te rabaisser. C'est une force rare, à condition de ne pas confondre calme et fermeture. Même quand tu as de l'assurance, garde l'écoute assez ouverte pour distinguer une vraie critique d'une provocation.",
      "La force tranquille n'a pas besoin de prouver qu'elle a raison."
    ],
    [
      "Ton besoin d'approbation ou de validation te rend vulnérable. Dès qu'on te flatte, tu relâches ; dès qu'on te critique ou qu'on te boude, tu cherches à te faire pardonner. Un ego mal réglé te fait soit sur-réagir, soit céder pour qu'on t'aime encore. Apprends à tolérer le déplaisir de l'autre sans renier ce que tu sais être juste.",
      "Celui qui mendie l'accord des autres remet les clés de sa vie."
    ]
  ],
  EN: [
    [
      "Tu poses des limites avant que l'accumulation ne te fasse exploser ou disparaître. Quand quelque chose dépasse ce qui est acceptable, tu le signales au lieu de tout avaler en silence. Garde ce réflexe : c'est lui qui évite les rancœurs qui empoisonnent une relation à retardement.",
      "Parler tôt évite d'avoir à trancher dans la violence."
    ],
    [
      "Tu encaisses trop, trop longtemps, et tu finis par payer la facture en fatigue ou en ressentiment. Tu dis oui quand tu penses non, tu avales les manques de respect, puis tu t'étonnes de ne plus te reconnaître. Encaisser n'est pas du courage quand ça détruit ton respect de toi. Fixe un seuil clair : ce qui abîme le lien se dit avant de se stocker.",
      "Endurer en silence n'est pas du courage, c'est une fuite."
    ]
  ],
  CA: [
    [
      "Tu as des repères personnels et tu sais les défendre sans faire de scandale. Ton temps, ton argent et tes priorités ont une structure lisible. Veille simplement à ne pas durcir ton cadre au point de le rendre sourd : un cadre ferme reste lucide, pas rigide.",
      "Un cadre solide protège la relation au lieu de l'étouffer."
    ],
    [
      "Ton cadre est poreux : tu poses des règles en théorie, mais tu les plies dès que la situation chauffe. Quand tu n'as pas de ligne nette, l'autre finit par imposer la sienne, et tu te retrouves spectateur de ta propre vie. Reviens à l'essentiel : deux ou trois règles simples, non négociables, appliquées avec régularité.",
      "Sans cadre à toi, tu vivras toujours dans le cadre d'un autre."
    ]
  ],
  SF: [
    [
      "Tu gardes ton sang-froid quand la tension monte, ce qui t'évite les décisions impulsives. Attention toutefois à ne pas transformer ce calme en froideur ou en retrait total : dire calmement ce que tu ressens reste indispensable pour que l'autre comprenne où tu en es.",
      "Le calme n'a de valeur que s'il reste vivant."
    ],
    [
      "Sous pression, tu perds l'équilibre : soit tu cèdes trop vite pour éteindre l'incendie, soit tu te fermes complètement. Les cris, les larmes ou le silence lourd ont pris le dessus sur ta lucidité. Ralentis avant de répondre, respire un coup et refuse de trancher sous le coup de l'urgence.",
      "Ne prends jamais une décision définitive au milieu de la tempête."
    ]
  ],
  DE: [
    [
      "Tu sais trancher et assumer les conséquences de tes choix sans rejeter la faute sur le décor. Cette capacité de décision donne de la sécurité autour de toi. Garde la même lucidité dans les moments intimes : décider, ce n'est pas écraser, c'est choisir clairement.",
      "Décider, c'est accepter le prix de son choix."
    ],
    [
      "Tu repousses la décision ou tu la laisses aux autres pour ne pas porter le frottement. À force d'hésiter, tu subis des situations que tu n'as jamais vraiment choisies. Reprends le droit de dire « voilà ce que je fais » : même un choix imparfait vaut mieux qu'une attente qui te ronge.",
      "Ne pas choisir, c'est déjà laisser quelqu'un d'autre décider pour toi."
    ]
  ]
};

const TIER = [
  "Peu de manipulation visible : équilibré.",
  "Quelques tensions : sous pression.",
  "Manipulé régulièrement : soumis souvent.",
  "Dominé dans le couple : cadre à reconstruire."
];
const PROF = [
  "plutôt alpha",
  "cadre fragile",
  "glissement vers le bêta",
  "profil bêta"
];

const pc = (seq, a) => {
  const s = {}, n = {};
  seq.forEach((k, i) => {
    s[k] = (s[k] || 0) + a[i];
    n[k] = (n[k] || 0) + 1;
  });
  for (const k in s) s[k] = Math.round(s[k] / (3 * n[k]) * 100);
  return s;
};
const tier = g => g < 25 ? 0 : g < 50 ? 1 : g < 75 ? 2 : 3;
const mean = (S, ks) => Math.round(ks.reduce((t, k) => t + S[k], 0) / ks.length);
exports.valid = a => Array.isArray(a) && a.length === 18 && a.every(v => Number.isInteger(v) && v >= 0 && v <= 3);

exports.build = (a1, a2) => {
  const S = { ...pc(SEQ1, a1), ...pc(SEQ2, a2) };
  const g1 = mean(S, ["CU", "CH", "TS", "ME"]);
  const g2 = mean(S, ["EG", "EN", "CA", "SF", "DE"]);
  const d = k => T[k][S[k] >= 50 ? 1 : 0];

  const bars = ks => ks.map(k =>
    `<div class="ax ${S[k] >= 50 ? "hot" : ""}"><div><span>${AX[k]}</span><span>${S[k]} %</span></div><b><i style="width:${S[k]}%"></i></b></div>`
  ).join("");

  const renderChapterText = (texte, regle) =>
    `<p class="ch-body">${texte}</p><div class="rule">Règle : ${regle}</div>`;

  const sec = (k, multi) => {
    const [texte, regle] = d(k);
    const head = multi
      ? `<h5>${AX[k]} · ${S[k]} %</h5>`
      : `<p class="mut">Score : ${S[k]} %</p>`;
    return head + renderChapterText(texte, regle);
  };

  const h = k => S[k] >= 50, X = [];
  if (h("ME") && h("DE")) X.push("Elle mène et tu ne tranches pas. Ce n'est pas elle qui te prend la place : c'est toi qui la laisses.");
  if (h("CH") && h("SF")) X.push("Elle fait du chantage et tu cèdes dès que ça monte. Tes réflexes rendent ses méthodes efficaces.");
  if (h("CU") && h("EG")) X.push("Elle te culpabilise et tu as besoin d'être approuvé. La culpabilité marche parce que tu veux son accord.");
  if (h("TS") && h("EN")) X.push("On te teste et tu avales. Chaque test réussi t'abaisse un peu plus.");
  if (h("ME") && h("CA")) X.push("Tu n'as pas de cadre, donc elle pose le sien. Tu vis dans ses règles.");
  if (!X.length) X.push("Tes deux quiz se contredisent peu. Reste vigilant : on ne glisse jamais d'un coup.");

  const worst = Object.keys(S).sort((a, b) => S[b] - S[a]).slice(0, 3), w = worst[0];
  const ch = [
    ["Culpabilisation", sec("CU")],
    ["Chantage affectif", sec("CH")],
    ["Tests de soumission", sec("TS")],
    ["Qui mène vraiment", sec("ME")],
    ["Ton ego", sec("EG")],
    ["Ce que tu encaisses", sec("EN")],
    ["Ton cadre", sec("CA")],
    ["Ton sang-froid et ta décision", sec("SF", 1) + sec("DE", 1)],
    [
      "Les deux quiz ensemble",
      `<p class="ch-body">${X.join(" ")}</p>` +
      d(w)[0].replace(/^/, `<p class="ch-body">Point prioritaire — <b>${AX[w]} (${S[w]} %)</b> : `) + `</p>` +
      `<div class="rule">Règle : ${d(w)[1]}</div>`
    ]
  ];

  const conclusion =
    `<div class="ch" id="conclusion">` +
    `<p class="kick">Conclusion</p>` +
    `<h3>Tu n'es pas seul face à ce constat</h3>` +
    `<p class="ch-body">Si tu es arrivé jusqu'ici, c'est que tu refuses de te mentir. Comprendre un rapport de force ne te rend pas froid ni dur : cela te rend lucide. Tu n'as pas besoin de tout changer en un jour, ni de prouver quoi que ce soit à qui que ce soit pour exister.</p>` +
    `<p class="ch-body">Voix de l'Ombre reste dans ton coin. Ce dossier n'est pas un verdict définitif, c'est un point d'appui : garde ton calme, protège ton espace, et reviens à ces pages chaque fois que le doute essaie de te faire reculer. On avance ensemble, un cadre à la fois.</p>` +
    `<div class="rule">Règle : Reste droit dans tes bottes — Voix de l'Ombre est avec toi.</div>` +
    `</div>`;

  return (
    `<div data-fig="femme-soumise|Femme tête baissée, rapport de force inversé, ambiance éditoriale sombre|Le rapport de force s'inverse"></div>` +
    `<div class="cover"><p class="kick">VOIX DE L'OMBRE · Dossier personnel</p><h1 style="font-size:clamp(2rem,9vw,3.4rem)">Ton dossier</h1>` +
    `<p class="lead">Écrit avec tes réponses, le ${new Date().toLocaleDateString("fr-FR")}. Couple : ${TIER[tier(g1)].toLowerCase()} Toi : ${PROF[tier(g2)]}.</p>` +
`<h2>Table des matières</h2><ol class="toc">${ch.map((c, i) => `<li><a href="#c${i}">${c[0]}</a></li>`).join("")}<li><a href="#conclusion">Conclusion</a></li></ol></div>` +
    ch.map((c, i) => `<div class="ch" id="c${i}"><p class="kick">Chapitre ${i + 1}</p><h3>${c[0]}</h3>${c[1]}</div>`).join("") +
    conclusion +
    `<p class="sig">Si tu veux la mentalité de l'ombre, coupe ce qui te vide, pose une règle et ne demande pas la permission. Tu connais maintenant ton terrain.</p>` +
    `<p class="mut">Fin du dossier. Ces textes décrivent des tendances à partir de tes réponses. Ce n'est pas un diagnostic.</p>` +
    `<p class="fine">C'est con mais c'est réel : celui qui a peur de perdre a déjà perdu.</p>`
  );
};
const { buildEbookBlueprint } = require("./ebook-engine");

exports.buildBlueprint = (code = "VO-TEST", answers = {}) =>
  buildEbookBlueprint({ code, answers });
