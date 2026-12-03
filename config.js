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
    S: '<path d="M11 29a8 8 0 0 1 3-15 10.5 10.5 0 0 1 20 0 8 8 0 0 1 3 15z"/><path d="M24 45V20M24 26l-6-5M24 23l6-5M17 45h14"/>',
    I: '<circle cx="24" cy="24" r="9"/><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9.2 9.2l4.2 4.2M34.6 34.6l4.2 4.2M9.2 38.8l4.2-4.2M34.6 13.4l4.2-4.2"/>'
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
