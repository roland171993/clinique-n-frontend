/** Codes de langue supportés */
export type CodeLangue = 'fr' | 'en' | 'ar';

/** Langue par défaut de l'application */
export const LANGUE_DEFAUT: CodeLangue = 'fr';

/** Liste des langues supportées */
export const LANGUES_SUPPORTEES: Array<{
  code: CodeLangue;
  nom: string;
  direction: 'ltr' | 'rtl';
  drapeau: string;
}> = [
  { code: 'fr', nom: 'Français', direction: 'ltr', drapeau: '🇫🇷' },
  { code: 'en', nom: 'English', direction: 'ltr', drapeau: '🇬🇧' },
  { code: 'ar', nom: 'العربية', direction: 'rtl', drapeau: '🇸🇦' },
];
