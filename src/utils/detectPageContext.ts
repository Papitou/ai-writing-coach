/**
 * Représente le contexte de la page détecté.
 */
export interface PageContext {
  /** Le nom de la plateforme ou du contexte (ex: "LinkedIn", "Twitter"). */
  context: string;
  /** Le ton suggéré pour le contenu (ex: "professional", "casual"). */
  tone: string;
  /** La longueur suggérée pour le contenu (ex: "short", "medium"). */
  length: string;
}

/**
 * Détecte le contexte de la page en fonction de l'URL fournie.
 * Retourne des suggestions de ton et de longueur adaptées à la plateforme.
 *
 * @param url L'URL de la page actuelle (optionnelle).
 * @returns Un objet PageContext avec le contexte, le ton et la longueur.
 */
export function detectPageContext(url?: string): PageContext {
  const defaultContext: PageContext = {
    context: 'Generic',
    tone: 'neutral',
    length: 'medium',
  };

  if (!url) {
    return defaultContext;
  }

  if (url.includes('linkedin.com')) {
    return {
      context: 'LinkedIn',
      tone: 'professional',
      length: 'medium',
    };
  }

  if (url.includes('twitter.com') || url.includes('x.com')) {
    return {
      context: 'Twitter',
      tone: 'casual',
      length: 'short',
    };
  }

  if (url.includes('gmail.com') || url.includes('mail.google.com')) {
    return {
      context: 'Gmail',
      tone: 'formal',
      length: 'long',
    };
  }

  return defaultContext;
}
