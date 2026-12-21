// Le contenu de l'e-book reste côté serveur : il n'est envoyé qu'après paiement.
const AX={CU:"Culpabilisation",CH:"Chantage affectif",TS:"Tests de soumission",ME:"Qui mène",EG:"Ton ego",EN:"Ce que tu encaisses",CA:"Ton cadre",SF:"Ton sang-froid",DE:"Ta décision"};
// Axe de chaque question, dans l'ordre des deux quiz du front
const SEQ1="CU CU CU CU CU CH CH CH CH TS TS TS TS ME ME ME ME ME".split(" ");
const SEQ2="EG EG EG EG EN EN EN EN CA CA CA CA SF SF SF DE DE DE".split(" ");

// Par axe : [score < 50 %, score >= 50 %]. Chaque version : [sens, faiblesse, [3 actions], règle]
const T={
CU:[["Elle ne te fait pas payer tes choix. Exemple : tu sors, elle dit « amuse-toi bien ».","Tu peux te détendre trop. Ça ne dure que si tu continues à poser tes choix calmement.",["Dis ce que tu fais ce week-end, sans demander l'avis.","Repère la prochaine culpabilisation, même petite.","Dis merci quand elle respecte tes sorties."],"Un choix assumé n'a pas besoin d'excuse."],
["Elle te rend coupable pour te faire céder. Exemple : tu veux voir tes amis, elle dit « tu me laisses seule » et tu restes.","Tu confonds culpabilité et faute. Tu paies pour des choses que tu n'as pas faites.",["Réponds : « Je t'ai entendue, ma décision reste la même. »","Sors une fois sans te justifier.","Écris 3 reproches récents et demande-toi s'ils sont vrais."],"Se sentir coupable ne prouve pas qu'on a tort."]],
CH:[["Elle demande clairement et accepte un non. Exemple : tu refuses, on en parle.","Tu peux baisser la garde. Le chantage commence toujours petit.",["Dis un non simple cette semaine et regarde sa réaction.","Note si le silence sert de punition.","Dis ce que tu veux en une phrase, sans l'emballer."],"Un non respecté rend un oui vrai."],
["Elle utilise le silence, la menace de partir ou l'affection pour que tu cèdes. Exemple : tu refuses, elle ne te parle plus jusqu'à ce que tu cèdes.","Tu cèdes pour retrouver la paix. Elle apprend que ça marche, donc elle recommence.",["Quand elle boude pour obtenir quelque chose, ne cède pas ce jour-là.","Dis calmement : « On en parle quand tu veux, sans silence. »","Ne cours pas après elle après une punition."],"Ce qu'on récompense revient."]],
TS:[["Tu n'es pas testé en permanence. Exemple : ton avis est écouté, tes plans comptent.","Tu peux accepter une petite coupure sans la voir. Garde l'œil ouvert.",["Finis ta phrase la prochaine fois qu'on te coupe.","Propose le plan du week-end.","Note qui parle le plus dans vos discussions."],"Un avis qu'on ne finit pas devient un avis qu'on ne donne plus."],
["Elle teste jusqu'où tu obéis. Exemple : elle te corrige devant les autres et tu ne dis rien.","Chaque fois que tu obéis, tu confirmes. Le test devient une habitude.",["Dis calmement : « Pas devant les autres. On en parle ensuite. »","Refuse une demande inutile cette semaine.","Donne ton avis en entier, sans te laisser couper."],"Un test réussi revient plus fort."]],
ME:[["Tu mènes avec elle, pas contre elle. Exemple : budget et projets décidés à deux.","Tu peux lâcher la main peu à peu. Garde ta place.",["Décide seul d'une petite chose et dis-le.","Fixe avec elle qui décide de quoi.","Garde un projet à toi."],"Mener, ce n'est pas dominer. C'est tenir sa place."],
["C'est elle qui mène. Exemple : tu demandes la permission pour sortir, dépenser ou lancer un projet.","Tu appelles ça « la paix ». C'est de la soumission. Le jour où tu veux changer, tu ne sais plus comment.",["Décide seul d'une chose cette semaine et annonce-la au lieu de demander.","Reprends la gestion d'une dépense ou d'un horaire.","Ne reviens pas le premier après une dispute où tu n'as rien fait de mal."],"Demande un avis, pas une permission."]],
EG:[["Ton ego tient. Les moqueries et les compliments ne te dirigent pas.","Un ego calme peut devenir fermé. Écoute quand même les critiques.",["Demande un retour critique à quelqu'un.","Garde ce qui est vrai, jette le reste.","Dis merci sans minimiser."],"Écoute tout, garde ce qui est vrai."],
["Tu as besoin d'être aimé de tout le monde. Exemple : on se moque de toi et tu ris avec eux.","Un homme qui a besoin d'approbation se laisse mener. C'est une faiblesse, pas une fatalité.",["Passe une journée sans chercher l'approbation de personne.","Ne ris pas à une blague qui te rabaisse.","Fais une chose qui te plaît, sans le dire."],"Ce que tu demandes aux autres, ils te le font payer."]],
EN:[["Tu ne laisses pas passer. Exemple : on te parle mal, tu le dis tout de suite.","Reprendre tout le monde use. Choisis tes combats.",["Garde tes remarques pour ce qui compte.","Reprends sans élever la voix.","Dis merci à quelqu'un qui te respecte."],"Poser une limite, pas une guerre."],
["Tu encaisses trop sans broncher. Exemple : un ami ne rembourse pas, un collègue te parle mal, et tu ne dis rien.","Ce que tu avales n'est jamais oublié. Les gens voient que ça passe, donc ils continuent.",["Réclame ce qu'on te doit cette semaine, par message.","Reprends calmement quelqu'un qui te parle mal.","Écris ce que tu avales chaque jour."],"Ce que tu laisses passer, tu l'autorises."]],
CA:[["Tu as des règles et tu les tiens. Exemple : ton argent et tes horaires sont à toi.","Un cadre trop dur isole. Reste ouvert aux vrais ajustements.",["Écris tes 3 règles principales.","Dis-en une à quelqu'un.","Révise une règle qui ne sert plus."],"Un cadre protège, il ne punit pas."],
["Tu n'as pas de cadre solide. Exemple : tu dis non, puis tu finis par dire oui.","Sans cadre à toi, quelqu'un en pose un pour toi. Souvent, c'est elle.",["Écris 3 règles à toi (argent, temps, respect).","Tiens-en une pendant 7 jours, quoi qu'on dise.","Dis non une fois sans te justifier."],"Pas de cadre à toi, tu vis dans celui des autres."]],
SF:[["Tu restes calme sous pression. Exemple : on te provoque, tu réponds net.","Ton calme peut passer pour de la froideur. Dis aussi ce que tu ressens.",["Respire 4 secondes avant une réponse tendue.","Dis une émotion simple à voix haute.","Gère un désaccord sans lever la voix."],"Calme ne veut pas dire muet."],
["Tu perds vite le contrôle ou tu cèdes. Exemple : elle crie ou pleure, tu cèdes pour que ça s'arrête.","Les cris et les larmes marchent sur toi. Elle l'a appris.",["Quand ça monte, dis « Je réponds dans dix minutes » et sors.","Respire lentement pendant une minute avant de répondre.","Ne change pas ta décision pendant une crise."],"Pas de décision sous pression."]],
DE:[["Tu tranches et tu assumes. Exemple : tu écoutes, puis tu choisis.","Trancher seul trop souvent blesse. Montre que tu as écouté.",["Prends aujourd'hui une décision qui traîne.","Explique ton choix en une phrase.","Écoute un avis contraire avant de choisir."],"Écoute, puis tranche."],
["Tu laisses les autres choisir. Exemple : elle décide, tu suis, puis tu te plains.","Ne pas choisir, c'est laisser l'autre choisir. Et tu le lui reproches ensuite.",["Choisis le resto ou le programme ce week-end.","Donne-toi 24 heures pour une décision en attente.","Ne change pas un choix après une simple protestation."],"Si tu ne choisis pas, quelqu'un le fait pour toi."]]
};
const TIER=["Peu de manipulation visible : équilibré.","Quelques tensions : sous pression.","Manipulé régulièrement : soumis souvent.","Dominé dans le couple."];
const PROF=["plutôt alpha","cadre fragile","glissement vers le bêta","profil bêta"];

const pc=(seq,a)=>{const s={},n={};seq.forEach((k,i)=>{s[k]=(s[k]||0)+a[i];n[k]=(n[k]||0)+1});for(const k in s)s[k]=Math.round(s[k]/(3*n[k])*100);return s};
const tier=g=>g<25?0:g<50?1:g<75?2:3;
const mean=(S,ks)=>Math.round(ks.reduce((t,k)=>t+S[k],0)/ks.length);
exports.valid=a=>Array.isArray(a)&&a.length===18&&a.every(v=>Number.isInteger(v)&&v>=0&&v<=3);

exports.build=(a1,a2)=>{
 const S={...pc(SEQ1,a1),...pc(SEQ2,a2)};
 const g1=mean(S,["CU","CH","TS","ME"]),g2=mean(S,["EG","EN","CA","SF","DE"]);
 const d=k=>T[k][S[k]>=50?1:0];
 const bars=ks=>ks.map(k=>`<div class="ax ${S[k]>=50?"hot":""}"><div><span>${AX[k]}</span><span>${S[k]} %</span></div><b><i style="width:${S[k]}%"></i></b></div>`).join("");
 const parts=(sens,fai,act,rule)=>
  `<h4>Ce que ça veut dire</h4><p>${sens}</p>`+
  `<h4>Où tu te fais manipuler, ta faiblesse</h4><p>${fai}</p>`+
  `<h4>Ce que tu fais cette semaine</h4><ol>${act.map(x=>`<li>${x}</li>`).join("")}</ol>`+
  `<div class="rule">Règle : ${rule}</div>`;
 const sec=(k,multi)=>(multi?`<h5>${AX[k]} · ${S[k]} %</h5>`:`<p class="mut">Score : ${S[k]} %</p>`)+parts(...d(k));
 const h=k=>S[k]>=50,X=[];
 if(h("ME")&&h("DE"))X.push("Elle mène et tu ne tranches pas. Ce n'est pas elle qui te prend la place. C'est toi qui la laisses.");
 if(h("CH")&&h("SF"))X.push("Elle fait du chantage et tu cèdes dès que ça monte. Tes réflexes rendent ses méthodes efficaces.");
 if(h("CU")&&h("EG"))X.push("Elle te culpabilise et tu as besoin d'être approuvé. La culpabilité marche parce que tu veux son accord.");
 if(h("TS")&&h("EN"))X.push("On te teste et tu avales. Chaque test réussi t'abaisse un peu plus.");
 if(h("ME")&&h("CA"))X.push("Tu n'as pas de cadre, donc elle pose le sien. Tu vis dans ses règles.");
 if(!X.length)X.push("Tes deux quiz se contredisent peu. Reste vigilant : on ne glisse jamais d'un coup.");
 const worst=Object.keys(S).sort((a,b)=>S[b]-S[a]).slice(0,3),w=worst[0];
 const ch=[["Culpabilisation",sec("CU")],["Chantage affectif",sec("CH")],["Tests de soumission",sec("TS")],["Qui mène vraiment",sec("ME")],
  ["Ton ego",sec("EG")],["Ce que tu encaisses",sec("EN")],["Ton cadre",sec("CA")],["Ton sang-froid et ta décision",sec("SF",1)+sec("DE",1)],
  ["Les deux quiz ensemble",parts(X.join("</p><p>"),d(w)[1],worst.map(k=>`<b>${AX[k]} (${S[k]} %) :</b> ${d(k)[2][0]}`),d(w)[3])+
   `<p>Poser un cadre n'est pas dominer. Ce dossier parle de toi : de ce que tu acceptes et de ce que tu refuses. Pas de ce que tu devrais imposer à elle.</p>`]];
 return `<div data-fig="femme-soumise|Femme tête baissée, rapport de force inversé, ambiance éditoriale sombre|Le rapport de force s inverse"></div>`+
  `<div class="cover"><p class="kick">VOIX DE L'OMBRE · Dossier personnel</p><h1 style="font-size:clamp(2rem,9vw,3.4rem)">Ton dossier</h1>`+
  `<p class="lead">Écrit avec tes réponses, le ${new Date().toLocaleDateString("fr-FR")}. Couple : ${TIER[tier(g1)].toLowerCase()} Toi : ${PROF[tier(g2)]}.</p>`+
  bars(["CU","CH","TS","ME","EG","EN","CA","SF","DE"])+
  `<h2>Table des matières</h2><ol class="toc">${ch.map((c,i)=>`<li><a href="#c${i}">${c[0]}</a></li>`).join("")}</ol></div>`+
  ch.map((c,i)=>`<div class="ch" id="c${i}"><p class="kick">Chapitre ${i+1}</p><h3>${c[0]}</h3>${c[1]}</div>`).join("")+
  `<p class="sig">Si tu veux la mentalité de l'ombre, coupe ce qui te vide, pose une règle et ne demande pas la permission. Tu connais maintenant ta faiblesse. La garder est un choix.</p>`+
  `<p class="mut">Fin du dossier. Ces textes décrivent des tendances à partir de tes réponses. Ce n'est pas un diagnostic.</p>`+
  `<p class="fine">C'est con mais c'est réel : celui qui a peur de perdre a déjà perdu.</p>`;
};
