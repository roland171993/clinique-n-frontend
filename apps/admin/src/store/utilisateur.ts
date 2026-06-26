// ============================================================
// Store Zustand — Utilisateur Admin connecté
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RoleUtilisateur } from '@clinique-n/types';

interface EtatUtilisateurAdmin {
  /** Données de l'utilisateur connecté */
  utilisateur: {
    id: number;
    email: string;
    nom: string;
    prenom: string;
    role: RoleUtilisateur;
  } | null;

  /** Préférences UI */
  barreLatéraleOuverte: boolean;
  themeSombre: boolean;

  /** Actions */
  definirUtilisateur: (utilisateur: EtatUtilisateurAdmin['utilisateur']) => void;
  deconnecter: () => void;
  basculerBarreLaterale: () => void;
  basculerTheme: () => void;
}

/** Store principal de l'app Admin */
export const useStoreAdmin = create<EtatUtilisateurAdmin>()(
  persist(
    (set) => ({
      utilisateur: null,
      barreLatéraleOuverte: true,
      themeSombre: false,

      definirUtilisateur: (utilisateur) => set({ utilisateur }),

      deconnecter: () => set({ utilisateur: null }),

      basculerBarreLaterale: () =>
        set((etat) => ({ barreLatéraleOuverte: !etat.barreLatéraleOuverte })),

      basculerTheme: () =>
        set((etat) => ({ themeSombre: !etat.themeSombre })),
    }),
    {
      name: 'clinique-n-admin-store',
      partialize: (etat) => ({
        barreLatéraleOuverte: etat.barreLatéraleOuverte,
        themeSombre: etat.themeSombre,
      }),
    },
  ),
);
