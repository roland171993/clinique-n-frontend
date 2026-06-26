// ============================================================
// Store Zustand — Médecin connecté
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RoleUtilisateur } from '@clinique-n/types';

interface EtatUtilisateurMedecin {
  utilisateur: {
    id: number;
    email: string;
    nom: string;
    prenom: string;
    role: RoleUtilisateur;
    specialite?: string;
    photo_profil?: string;
  } | null;
  dateAgendaSelectionnee: string;
  themeSombre: boolean;
  definirUtilisateur: (u: EtatUtilisateurMedecin['utilisateur']) => void;
  deconnecter: () => void;
  definirDateAgenda: (date: string) => void;
  basculerTheme: () => void;
}

export const useStoreMedecin = create<EtatUtilisateurMedecin>()(
  persist(
    (set) => ({
      utilisateur: null,
      dateAgendaSelectionnee: new Date().toISOString().split('T')[0] ?? new Date().toISOString(),
      themeSombre: false,
      definirUtilisateur: (utilisateur) => set({ utilisateur }),
      deconnecter: () => set({ utilisateur: null }),
      definirDateAgenda: (date) => set({ dateAgendaSelectionnee: date }),
      basculerTheme: () => set((etat) => ({ themeSombre: !etat.themeSombre })),
    }),
    {
      name: 'clinique-n-medecin-store',
      partialize: (etat) => ({ themeSombre: etat.themeSombre }),
    },
  ),
);
