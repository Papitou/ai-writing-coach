/**
 * Gère les erreurs provenant des API Chrome AI et retourne un message
 * lisible pour l'utilisateur.
 *
 * @param error L'erreur capturée, de type `unknown`.
 * @returns Une chaîne de caractères contenant le message d'erreur à afficher.
 */
export function handleAIError(error: unknown): string {
  // Scénario 1: L'API n'est pas disponible dans le navigateur.
  if (error instanceof Error && error.message.includes('Chrome AI API not available')) {
    return 'Chrome AI API not available. Please enable experimental features in chrome://flags.';
  }

  // Scénario 2: L'erreur est une instance de Error avec un message spécifique.
  if (error instanceof Error) {
    // Erreur de traitement générique de l'API (ex: modèle occupé, etc.)
    if (error.message.includes('pending') || error.name === 'NotAllowedError') {
        return 'Processing failed. Please retry.';
    }
    // Pourrait être une autre erreur système.
    return `An unexpected error occurred: ${error.message}`;
  }

  // Scénario 3: Erreur inconnue.
  return 'An unknown error occurred. Please check the console for more details.';
}
