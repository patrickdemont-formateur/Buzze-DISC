/*
 * BUZZER DISC — configuration unique (à modifier ici, nulle part ailleurs)
 *
 * 1) SCRIPT_URL : adresse de déploiement de l'application Web Apps Script
 *    (se termine par /exec). Voir GUIDE.md, étape 5.
 * 2) PROFILS : libellés, symboles et couleurs des quatre profils.
 * 3) DISPOSITION_MOBILE : ordre des quatre boutons sur le téléphone, lu de gauche
 *    à droite puis de haut en bas (ici : C D / S I, comme votre support).
 * 4) VIBRATION : true / false. Sans effet sur les appareils qui ne la gèrent pas (iPhone).
 * 5) SONDAGE_MS : fréquence d'interrogation du serveur (millisecondes).
 */
(function () {
  var CONFIG = {
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyXM-PgrayDyXtOn37GWc79_iuLBJxRMeZRBhGVw1ZAl86X1wxDilZjb2DgsQiZO1LLEQ/exec",

    PROFILS: [
      { id: "D", nom: "Dominant", dim: "Dominance",  symbole: "Cible",                couleur: "#E5483B", encre: "#FFFFFF" },
      { id: "I", nom: "Influent", dim: "Influence",  symbole: "Soleil et table ronde", couleur: "#E3A400", encre: "#1B1500" },
      { id: "S", nom: "Stable",   dim: "Stabilité",  symbole: "Arbre et écoute",       couleur: "#2E9F63", encre: "#FFFFFF" },
      { id: "C", nom: "Conforme", dim: "Conformité", symbole: "Échiquier",             couleur: "#2F6FE4", encre: "#FFFFFF" }
    ],

    DISPOSITION_MOBILE: ["C", "D", "S", "I"],

    VIBRATION: true,

    SONDAGE_MS: { attente: 3000, vote: 2000, animateur: 1500 }
  };

  // Symboles : dessins au trait (viewBox 48 x 48), colorés par le texte du bouton.
  var DESSINS = {
    D: '<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3.5" fill="currentColor" stroke="none"/>',
    C: '<g fill="currentColor" stroke="none"><rect x="14.5" y="5" width="9.5" height="9.5"/><rect x="33.5" y="5" width="9.5" height="9.5"/>' +
       '<rect x="5" y="14.5" width="9.5" height="9.5"/><rect x="24" y="14.5" width="9.5" height="9.5"/>' +
       '<rect x="14.5" y="24" width="9.5" height="9.5"/><rect x="33.5" y="24" width="9.5" height="9.5"/>' +
       '<rect x="5" y="33.5" width="9.5" height="9.5"/><rect x="24" y="33.5" width="9.5" height="9.5"/></g>' +
       '<rect x="5" y="5" width="38" height="38" rx="2"/>',
    S: '<circle cx="14" cy="16" r="9"/><path d="M14 25v17M14 34l-5-4M14 31l5-4"/>' +
       '<path d="M31 42c-1-9-3-17 3-23 5-5 13-2 12 6-1 6-8 8-8 14 0 4-5 6-7 3"/><path d="M37 25c0-3 4-3 4 0 0 3-3 3-3 6"/>',
    I: '<circle cx="24" cy="13" r="6"/><path d="M24 4V1M24 22v3M33 13h3M15 13h-3M30.4 6.6l2.1-2.1M17.6 6.6l-2.1-2.1M17.6 19.4l-2.1 2.1M30.4 19.4l2.1 2.1"/>' +
       '<ellipse cx="24" cy="33" rx="16" ry="5"/><path d="M24 38v6M17 44h14"/>'
  };
  CONFIG.icone = function (id) {
    return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (DESSINS[id] || "") + "</svg>";
  };

  // Variables CSS dérivées des profils (couleur, encre du texte, ombre du bouton).
  function assombrir(hex, k) {
    var n = parseInt(hex.slice(1), 16);
    function f(v) { return Math.round(v * k).toString(16).padStart(2, "0"); }
    return "#" + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255);
  }
  var root = document.documentElement;
  CONFIG.PROFILS.forEach(function (p) {
    root.style.setProperty("--c-" + p.id, p.couleur);
    root.style.setProperty("--ink-" + p.id, p.encre);
    root.style.setProperty("--cd-" + p.id, assombrir(p.couleur, 0.62));
  });

  window.DISC = CONFIG;
})();
