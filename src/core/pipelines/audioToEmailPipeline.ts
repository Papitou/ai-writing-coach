// /src/core/pipelines/audioToEmailPipeline.ts
import { normalizeText } from '@/utils/normalizeText';
import { handleAIError } from '@/utils/errorHandler';

// Déclare la propriété `ai` sur l'objet `navigator` pour TypeScript.
declare global {
  interface Navigator {
    ai: {
      rewriter: {
        rewrite: (input: string, options: { instruction: string }) => Promise<string>;
      };
      speechToText: (options?: any) => Promise<string>;
    };
  }
}

/**
 * Transforme un texte transcrit en un brouillon d'e-mail professionnel.
 *
 * @param transcribedText Le texte brut issu de la transcription vocale.
 * @returns Une promesse qui se résout avec le brouillon de l'e-mail formaté ou un message d'erreur.
 */
export async function audioToEmail(
  transcribedText: string
): Promise<string> {
  // Étape 1: Vérifier si l'API Rewriter est disponible.
  if (!navigator.ai || !navigator.ai.rewriter) {
    return handleAIError(new Error('Chrome AI API not available.'));
  }

  try {
    // Étape 2 : Normaliser le texte transcrit avant de l'envoyer à l'API.
    const normalizedText = normalizeText(transcribedText);

    // Étape 3 : Définir l'instruction pour l'IA.
    const instruction = `"Transform this into a professional email format. Include a relevant subject line, a proper salutation, structure the body, and a closing."`;

    // Étape 4 : Appeler l'API Chrome Rewriter pour transformer le texte en e-mail.
    const result = await navigator.ai.rewriter.rewrite(normalizedText, {
      instruction,
    });

    return result;
  } catch (error) {
    // Étape 5 : Gérer les erreurs potentielles.
    return handleAIError(error);
  }
}

// TODO: Créer un pipeline complet quand l'API speechToText supportera les Blobs audio.
/*
export async function fullAudioToEmailPipeline(audioBlob: Blob): Promise<string> {
  // Étape 1: Vérifier la disponibilité des APIs
  if (!navigator.ai || !navigator.ai.speechToText || !navigator.ai.rewriter) {
    return handleAIError(new Error('Chrome AI API not available.'));
  }

  try {
    // Étape 2: Transcrire l'audio
    // Note: L'API actuelle ne semble pas accepter de Blob. Ceci est une implémentation prospective.
    const transcribedText = await navigator.ai.speechToText({ audio: audioBlob });

    // Étape 3: Transformer en e-mail
    const emailDraft = await audioToEmail(transcribedText);

    return emailDraft;
  } catch (error) {
    return handleAIError(error);
  }
}
*/
