// @ts-nocheck
// TODO: Supprimer @ts-nocheck une fois les types affinés.

/**
 * Ce fichier contient des implémentations de repli (fallback) pour des
 * fonctionnalités qui ne sont pas encore disponibles ou standardisées
 * dans les API Chrome AI, ou pour les navigateurs non compatibles.
 */

/**
 * Initialise la reconnaissance vocale en utilisant l'API Web Speech (webkitSpeechRecognition).
 * C'est une solution de repli pour une éventuelle API Speech-to-Text de Chrome AI.
 *
 * @param onResult Callback exécuté lorsque du texte est reconnu.
 * @param onError Callback exécuté en cas d'erreur.
 * @returns Une fonction pour démarrer l'écoute.
 */
export function initializeFallbackSpeechToText(
  onResult: (transcript: string) => void,
  onError: (error: any) => void
) {
  // TODO: Remplacer par une API Chrome AI dédiée si elle devient disponible.
  const SpeechRecognition =
    window.webkitSpeechRecognition || window.SpeechRecognition;

  if (!SpeechRecognition) {
    console.error('Web Speech API is not supported in this browser.');
    return () => {
      onError(new Error('Speech recognition not supported.'));
    };
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'fr-FR'; // Configurable

  recognition.onresult = (event) => {
    let final_transcript = '';
    let interim_transcript = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        final_transcript += event.results[i][0].transcript;
      } else {
        interim_transcript += event.results[i][0].transcript;
      }
    }
    onResult(final_transcript || interim_transcript);
  };

  recognition.onerror = (event) => {
    onError(event.error);
  };

  return () => {
    recognition.start();
  };
}

/**
 * Stub pour une fonction de reconnaissance optique de caractères (OCR)
 * utilisant Tesseract.js comme solution de repli.
 *
 * @param imageSource La source de l'image (File, Blob, URL, etc.).
 * @returns Une promesse qui se résout avec le texte extrait.
 */
export async function fallbackOCR(
  imageSource: any
): Promise<string> {
  // TODO: Implémenter la logique avec Tesseract.js.
  // Ceci est un stub et nécessite l'ajout de la bibliothèque Tesseract.js au projet.
  // import Tesseract from 'tesseract.js';
  //
  // try {
  //   const { data: { text } } = await Tesseract.recognize(
  //     imageSource,
  //     'eng', // Langue
  //     { logger: m => console.log(m) }
  //   );
  //   return text;
  // } catch (error) {
  //   console.error('Tesseract OCR failed:', error);
  //   throw new Error('OCR processing failed.');
  // }
  console.warn(
    'fallbackOCR is a stub. Implement with Tesseract.js or replace with a native Chrome AI API when available.'
  );
  return Promise.resolve(
    `Text extracted from image "${imageSource.name || 'source'}" (stub).`
  );
}
