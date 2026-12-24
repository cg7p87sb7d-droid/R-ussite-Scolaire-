/* ============================================
   RÉUSSITE SCOLAIRE — Banque de quiz BEPC
   Mathématiques et Français — niveau BEPC (Bénin)
   Contenu 100% original.
   ============================================ */

"use strict";

const SECTIONS = [
  {
    id: "francais",
    icon: "📝",
    titre: "Français BEPC",
    sousTitre: "Grammaire, orthographe, vocabulaire",
    couleur: "#ffd700",
    premium: false,
    questions: [
      { q: "Conjugue au présent : « Elle ___ (finir) ses devoirs. »", options: ["finis", "finit", "finissent", "finissant"], answer: 1, explanation: "Avec « elle » à la 3e personne du singulier : elle finit." },
      { q: "Choisis le bon homophone : « Il ___ un nouveau livre. »", options: ["a", "à", "as", "ah"], answer: 0, explanation: "« a » est le verbe avoir (3e personne) ; « à » est une préposition." },
      { q: "Choisis le bon homophone : « Il va ___ l'école. »", options: ["a", "à", "as", "ah"], answer: 1, explanation: "« à » introduit le lieu : aller à l'école." },
      { q: "Accorde le verbe : « Les fleurs ___ très belles. » (être)", options: ["est", "sont", "étant", "été"], answer: 1, explanation: "Sujet pluriel « les fleurs » → sont." },
      { q: "Quel est le synonyme de « content » ?", options: ["triste", "heureux", "colère", "fatigué"], answer: 1, explanation: "Content = heureux, joyeux." },
      { q: "Quel est l'antonyme de « grand » ?", options: ["immense", "petit", "haut", "gros"], answer: 1, explanation: "Grand (en taille) → contraire : petit." },
      { q: "Quelle est la nature de « rapidement » ?", options: ["nom", "verbe", "adverbe", "adjectif"], answer: 2, explanation: "« rapidement » précise le verbe : c'est un adverbe." },
      { q: "Conjugue à l'imparfait : « Nous ___ contents. » (être)", options: ["sommes", "étions", "serons", "fus"], answer: 1, explanation: "Imparfait de être avec nous : nous étions." },
      { q: "Choisis l'orthographe correcte : « Il a ___ ses clés. »", options: ["pris", "prit", "pri", "prins"], answer: 0, explanation: "Participe passé de prendre : pris (avec s)." },
      { q: "Dans « Le chat dort sur le tapis », que représente « sur le tapis » ?", options: ["sujet", "complément de lieu", "verbe", "adjectif"], answer: 1, explanation: "« sur le tapis » indique le lieu : c'est un complément de lieu (CIR)." },
      { q: "Conjugue au futur : « Tu ___ demain. » (venir)", options: ["viens", "viendras", "venais", "veni"], answer: 1, explanation: "Futur simple de venir avec tu : tu viendras." },
      { q: "Choisis le bon homophone : « ___ cheval est rapide. »", options: ["Ce", "Se", "Ces", "S'est"], answer: 0, explanation: "« Ce cheval » : ce est un déterminant démonstratif." },
      { q: "Choisis le bon homophone : « ___ laver les mains. »", options: ["Ce", "Se", "Ces", "Seu"], answer: 1, explanation: "« se laver » : se est un pronom réfléchi." },
      { q: "Quel est le synonyme de « facile » ?", options: ["difficile", "aisé", "complexe", "lourd"], answer: 1, explanation: "Facile = aisé, simple." },
      { q: "Quel est l'antonyme de « arriver » ?", options: ["venir", "partir", "entrer", "rester"], answer: 1, explanation: "Arriver → contraire : partir." },
      { q: "Conjugue au passé composé : « Elle ___ ses devoirs. » (manger)", options: ["a mangé", "avait mangé", "mangera", "mangeait"], answer: 0, explanation: "Passé composé : elle a mangé (auxiliaire avoir + participe)." },
      { q: "Accorde le participe : « Les lettres que j'ai ___ . » (écrire)", options: ["écrit", "écrits", "écrites", "écrite"], answer: 2, explanation: "COD « les lettres » placé avant → accord au féminin pluriel : écrites." },
      { q: "Quelle est la nature de « et » ?", options: ["prépation", "conjonction de coordination", "adverbe", "article"], answer: 1, explanation: "« et » relie deux éléments : conjonction de coordination." },
      { q: "Conjugue au conditionnel présent : « Je ___ venir. » (pouvoir)", options: ["peux", "pourrai", "pourrais", "pu"], answer: 2, explanation: "Conditionnel présent de pouvoir avec je : je pourrais." },
      { q: "Choisis la forme correcte : « ___ il fait beau aujourd'hui. »", options: ["S'il", "Cil", "C'est", "S'il"], answer: 0, explanation: "« S'il » = si + il (élision)." },
      { q: "Quel est le synonyme de « commencer » ?", options: ["finir", "débuter", "terminer", "arrêter"], answer: 1, explanation: "Commencer = débuter." }
    ]
  },
  {
    id: "maths",
    icon: "➗",
    titre: "Mathématiques BEPC",
    sousTitre: "Calcul, géométrie, résolution",
    couleur: "#4fd1ff",
    premium: true,
    questions: [
      { q: "Calcule : 25 % de 200.", options: ["40", "50", "60", "75"], answer: 1, explanation: "25 % de 200 = 200 × 25/100 = 50." },
      { q: "Résous l'équation : x + 5 = 12.", options: ["x = 5", "x = 7", "x = 17", "x = 60"], answer: 1, explanation: "x = 12 − 5 = 7." },
      { q: "Calcule : 3/4 + 1/4.", options: ["4/8", "1", "2/4", "3/8"], answer: 1, explanation: "Même dénominateur : 3/4 + 1/4 = 4/4 = 1." },
      { q: "Quel est le périmètre d'un carré de côté 5 cm ?", options: ["10 cm", "15 cm", "20 cm", "25 cm"], answer: 2, explanation: "Périmètre d'un carré = 4 × côté = 4 × 5 = 20 cm." },
      { q: "Quelle est l'aire d'un rectangle de 8 cm sur 3 cm ?", options: ["11 cm²", "16 cm²", "24 cm²", "22 cm²"], answer: 2, explanation: "Aire = longueur × largeur = 8 × 3 = 24 cm²." },
      { q: "Triangle rectangle de côtés 3 cm et 4 cm : quelle est l'hypoténuse ?", options: ["5 cm", "6 cm", "7 cm", "12 cm"], answer: 0, explanation: "Pythagore : 3² + 4² = 9 + 16 = 25 → √25 = 5 cm." },
      { q: "Calcule en respectant les priorités : 15 + 25 × 2.", options: ["80", "65", "90", "55"], answer: 1, explanation: "Priorité à la multiplication : 25 × 2 = 50, puis 15 + 50 = 65." },
      { q: "Simplifie la fraction 12/18.", options: ["2/3", "3/2", "6/9", "4/6"], answer: 0, explanation: "12/18 : on divise numérateur et dénominateur par 6 → 2/3." },
      { q: "Un article coûte 2 000 FCFA avec 10 % de remise. Quel est le prix final ?", options: ["1 800 FCFA", "1 900 FCFA", "2 200 FCFA", "1 500 FCFA"], answer: 0, explanation: "Remise = 10 % de 2 000 = 200 FCFA → 2 000 − 200 = 1 800 FCFA." },
      { q: "Calcule : (−3) × (−4).", options: ["−12", "12", "−7", "7"], answer: 1, explanation: "Moins × moins = plus : (−3) × (−4) = 12." },
      { q: "Résous : 2x = 14.", options: ["x = 7", "x = 12", "x = 16", "x = 28"], answer: 0, explanation: "x = 14 ÷ 2 = 7." },
      { q: "Quelle est l'aire d'un triangle de base 10 cm et de hauteur 6 cm ?", options: ["60 cm²", "30 cm²", "16 cm²", "45 cm²"], answer: 1, explanation: "Aire = (base × hauteur) ÷ 2 = (10 × 6) ÷ 2 = 30 cm²." },
      { q: "Calcule : 2³.", options: ["6", "8", "9", "12"], answer: 1, explanation: "2³ = 2 × 2 × 2 = 8." },
      { q: "Quel est le PGCD de 12 et 18 ?", options: ["2", "3", "6", "12"], answer: 2, explanation: "Diviseurs communs : 1, 2, 3, 6 → le plus grand est 6." },
      { q: "Calcule : 100 − 25 %.", options: ["25", "75", "80", "25 %"], answer: 1, explanation: "25 % de 100 = 25 → 100 − 25 = 75." },
      { q: "Un triangle a deux angles de 90° et 45°. Que mesure le troisième ?", options: ["30°", "45°", "60°", "90°"], answer: 1, explanation: "Somme des angles = 180° → 180 − 90 − 45 = 45°." },
      { q: "Calcule : 7 × 8.", options: ["54", "56", "64", "48"], answer: 1, explanation: "7 × 8 = 56 (table de 7)." },
      { q: "Résous : x/3 = 5.", options: ["x = 2", "x = 8", "x = 15", "x = 18"], answer: 2, explanation: "x = 5 × 3 = 15." },
      { q: "Calcule : 1/2 + 1/3.", options: ["2/5", "5/6", "1/6", "3/5"], answer: 1, explanation: "PPCM de 2 et 3 = 6 : 3/6 + 2/6 = 5/6." },
      { q: "Un carré a une aire de 64 cm². Que mesure son côté ?", options: ["4 cm", "8 cm", "16 cm", "32 cm"], answer: 1, explanation: "Côté = √64 = 8 cm." }
    ]
  }
];
