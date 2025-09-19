// /src/core/context/contextManager.ts
import { detectPageContext, PageContext } from '@/utils/detectPageContext';

/**
 * Récupère le ton et la longueur suggérés en fonction de l'URL de la page.
 * Utilise la fonction detectPageContext pour identifier la plateforme et
 * retourne les attributs de communication correspondants.
 *
 * @param url L'URL de la page actuelle.
 * @returns Un objet contenant le ton (`tone`) et la longueur (`length`) suggérés.
 */
export function getSuggestedToneAndLength(
  url: string
): Omit<PageContext, 'context'> {
  const { tone, length } = detectPageContext(url);
  return { tone, length };
}
