// /src/core/accessibility/accessibilityManager.ts

/**
 * Ce fichier gère les fonctionnalités d'accessibilité côté client.
 * Il fournit des fonctions pour activer/désactiver des modes spécifiques
 * en manipulant les classes CSS sur l'élément `<body>`.
 */

/**
 * Active ou désactive le mode de lecture pour les personnes dyslexiques.
 * Ajoute ou supprime la classe `dyslexia-mode` du body.
 * La police OpenDyslexic doit être chargée par l'application.
 */
export function toggleDyslexiaMode(enable: boolean) {
  document.body.classList.toggle('dyslexia-mode', enable);
}

/**
 * Active ou désactive le mode à fort contraste.
 * Ajoute ou supprime la classe `high-contrast` du body.
 * Les styles correspondants doivent être définis dans `globals.css`.
 */
export function toggleHighContrast(enable: boolean) {
  document.body.classList.toggle('high-contrast', enable);
}

/**
 * Active ou désactive les indicateurs de focus améliorés pour la navigation au clavier.
 * Ajoute ou supprime la classe `keyboard-nav-enabled` du body.
 */
export function enableKeyboardNav(enable: boolean) {
  document.body.classList.toggle('keyboard-nav-enabled', enable);
}

/**
 * STUB: Active la reconnaissance vocale pour les commandes.
 * // TODO: Remplacer par une implémentation complète utilisant webkitSpeechRecognition
 * pour écouter des commandes comme "improve text" et déclencher des actions.
 */
export function enableVoiceCommands(enable: boolean) {
  console.log(`Voice commands ${enable ? 'enabled' : 'disabled'}.`);
  if (enable) {
    if ('webkitSpeechRecognition' in window) {
      alert('Voice commands enabled (stub). Say "improve text" on the Text Improve page.');
      // const recognition = new webkitSpeechRecognition();
      // recognition.continuous = true;
      // recognition.interimResults = false;
      // recognition.lang = 'en-US';
      // recognition.start();
      //
      // recognition.onresult = (event) => {
      //   const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      //   console.log('Voice command heard:', command);
      //   // TODO: Route command to the active page's logic
      // };
      //
      // recognition.onerror = (event) => {
      //   console.error('Speech recognition error', event.error);
      // };
    } else {
      alert('Web Speech API is not supported in this browser.');
    }
  } else {
    // TODO: Stop recognition if it's running.
  }
}
