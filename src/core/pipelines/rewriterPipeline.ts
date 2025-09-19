// /src/core/pipelines/rewriterPipeline.ts
import { normalizeText } from '@/utils/normalizeText';
import { handleAIError } from '@/utils/errorHandler';

// Déclare la propriété `ai` sur l'objet `navigator` pour TypeScript.
declare global {
  interface Navigator {
    ai: {
      rewriter: {
        rewrite: (input: string, options: { instruction: string }) => Promise<string>;
      };
    };
  }
}

/**
 * Réécrit un texte en utilisant l'API Chrome Rewriter (Gemini Nano).
 * La fonction normalise d'abord le texte d'entrée, puis appelle l'API de réécriture.
 * Elle gère les erreurs potentielles et retourne un message lisible.
 *
 * @param input Le texte original à réécrire.
 * @param instruction L'instruction spécifiant comment le texte doit être réécrit (ex: "Make it more formal").
 * @returns Une promesse qui se résout avec le texte réécrit ou un message d'erreur.
 */
export async function rewriteText(
  input: string,
  instruction: string
): Promise<string> {
  // Vérifie si l'API est disponible dans le navigateur.
  if (!navigator.ai || !navigator.ai.rewriter) {
    return handleAIError(new Error('Chrome AI API not available.'));
  }

  try {
    // Étape 1 : Normaliser le texte avant de l'envoyer à l'API.
    const normalizedInput = normalizeText(input);

    // Étape 2 : Appeler l'API Chrome Rewriter avec le texte et l'instruction.
    // L'API s'occupe de la réécriture en se basant sur le modèle local.
    const result = await navigator.ai.rewriter.rewrite(normalizedInput, {
      instruction,
    });

    return result;
  } catch (error) {
    // Étape 3 : Gérer les erreurs qui pourraient survenir pendant l'appel de l'API.
    return handleAIError(error);
  }
}
