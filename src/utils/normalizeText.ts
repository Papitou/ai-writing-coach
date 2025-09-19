/**
 * Nettoie et normalise une chaîne de caractères.
 * - Supprime les espaces de début et de fin.
 * - Réduit les espaces multiples à un seul.
 * - Convertit le texte en minuscules, en essayant de préserver les noms propres (mots commençant par une majuscule).
 *
 * @param text Le texte à normaliser.
 * @returns Le texte normalisé.
 */
export function normalizeText(text: string): string {
  if (!text) {
    return '';
  }

  const trimmedText = text.trim();
  const collapsedWhitespace = trimmedText.replace(/\s+/g, ' ');

  // Sépare le texte en phrases pour gérer la capitalisation.
  const sentences = collapsedWhitespace.split(/(?<=[.?!])\s+/);

  const normalizedSentences = sentences.map(sentence => {
    // Sépare la phrase en mots.
    const words = sentence.split(' ');
    const normalizedWords = words.map((word, index) => {
      // Le premier mot de la phrase est traité séparément.
      if (index === 0) {
        return word.toLowerCase();
      }
      // Si le mot commence par une majuscule (et n'est pas juste une majuscule seule comme "I"),
      // on suppose que c'est un nom propre et on ne le modifie pas.
      if (word.length > 1 && word[0] === word[0].toUpperCase()) {
        return word;
      }
      return word.toLowerCase();
    });
    // Reconstruit la phrase.
    let rebuiltSentence = normalizedWords.join(' ');
    // Restaure la première lettre en majuscule si la phrase n'est pas vide.
    if (rebuiltSentence.length > 0) {
      rebuiltSentence = rebuiltSentence.charAt(0).toUpperCase() + rebuiltSentence.slice(1);
    }
    return rebuiltSentence;
  });

  // Reconstruit le texte final.
  return normalizedSentences.join(' ');
}
