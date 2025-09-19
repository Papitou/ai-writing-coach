// /src/core/pipelines/imageToPostPipeline.ts
import { normalizeText } from '@/utils/normalizeText';
import { handleAIError } from '@/utils/errorHandler';
import { fallbackOCR } from '@/utils/fallback';

// Déclare les propriétés `ai` sur l'objet `navigator` pour TypeScript.
// Ces APIs sont spéculatives et n'existent pas encore.
declare global {
  interface Navigator {
    ai?: {
      prompt?: {
        generate: (options: { image: Blob, instruction: string }) => Promise<string>;
      };
      writer?: {
        write: (input: string, options: { instruction: string }) => Promise<string[]>;
      };
    };
  }
}

/**
 * Génère des publications pour les réseaux sociaux à partir d'une image.
 *
 * @param imageBlob Le Blob de l'image à analyser.
 * @returns Une promesse qui se résout avec un tableau de publications ou un message d'erreur.
 */
export async function imageToPost(
  imageBlob: Blob
): Promise<string[] | string> {
  
  // Étape 1 : Essayer l'API multimodale (Prompt API) si elle existe.
  // TODO: Remplacer par l'API Chrome AI "Prompt" ou équivalente lorsqu'elle sera disponible.
  if (navigator.ai && navigator.ai.prompt) {
    try {
      const instruction = "Generate 3 alternative short posts for social media based on this image.";
      // Cet appel est un stub, car l'API n'existe pas.
      const result = await navigator.ai.prompt.generate({ image: imageBlob, instruction });
      // On s'attendrait à ce que l'API retourne un JSON ou un texte structuré.
      return JSON.parse(result); 
    } catch (error) {
       // Comme l'API n'existe pas, elle lèvera une erreur.
       // On informe l'utilisateur que la fonctionnalité n'est pas encore implémentée.
       return handleAIError(new Error('Image analysis with Prompt API is not yet available.'));
    }
  }

  // Étape 2 : Si l'API multimodale échoue ou n'existe pas, utiliser un fallback OCR.
  // TODO: Tesseract.js n'est pas intégré, donc `fallbackOCR` est aussi un stub.
  try {
    const ocrText = await fallbackOCR(imageBlob);
    const normalizedText = normalizeText(ocrText);
    
    // Étape 3 : Envoyer le texte extrait à l'API Writer.
    // TODO: Remplacer par l'API Chrome AI "Writer" lorsqu'elle sera disponible.
    if (navigator.ai && navigator.ai.writer) {
      const instruction = "Generate 3 alternative short posts for social media based on this text.";
      // Cet appel est un stub.
      const posts = await navigator.ai.writer.write(normalizedText, { instruction });
      return posts;
    } else {
      // Si l'API Writer n'existe pas, on retourne une erreur claire.
      return handleAIError(new Error('Image analysis (Writer API fallback) is not yet available.'));
    }

  } catch (error) {
    return handleAIError(error);
  }
}
