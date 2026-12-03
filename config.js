/*
 * BUZZER DISC — configuration unique (à modifier ici, nulle part ailleurs)
 *
 * 1) SCRIPT_URL : adresse de déploiement de l'application Web Apps Script
 *    (se termine par /exec). Voir GUIDE.md, étape 5.
 * 2) PROFILS : libellés et couleurs des quatre profils. Les noms ci-dessous suivent
 *    la terminologie courante en français (Dominant, Influent, Stable, Consciencieux).
 *    Vous pouvez les remplacer par ceux de Marston (Dominance, Inducement,
 *    Submission, Compliance) ou par ceux de votre support.
 * 3) SONDAGE_MS : fréquence d'interrogation du serveur (millisecondes).
 */
(function () {
  var CONFIG = {
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwHMu-aDyODtbWnX069dV0O0mAdyiAT_IDLqG00kmOzPMHkrGcUem_0zFEgrNTzI0_LLQ/exec",

    PROFILS: [
      { id: "D", nom: "Dominant",      dim: "Dominance",  couleur: "#E5483B", encre: "#FFFFFF" },
      { id: "I", nom: "Influent",      dim: "Influence",  couleur: "#E3A400", encre: "#1B1500" },
      { id: "S", nom: "Stable",        dim: "Stabilité",  couleur: "#2E9F63", encre: "#FFFFFF" },
      { id: "C", nom: "Consciencieux", dim: "Conformité", couleur: "#2F6FE4", encre: "#FFFFFF" }
    ],

    SONDAGE_MS: { attente: 3000, vote: 2000, animateur: 1500 }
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
