// ============================================================
// Store Zustand — Patient connecté (app public)
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface EtatUtilisateurPublic {
  nomAffichage: string | null;
  photoUrl: string | null;
  estConnecte: boolean;
  definirProfil: (nom: string, photo?: string) => void;
  definirConnecte: (connecte: boolean) => void;
  reinitialiser: () => void;
}

export const useStorePublic = create<EtatUtilisateurPublic>()(
  persist(
    (set) => ({
      nomAffichage: null,
      photoUrl: null,
      estConnecte: false,
      definirProfil: (nom, photo) => set({ nomAffichage: nom, photoUrl: photo ?? null }),
      definirConnecte: (estConnecte) => set({ estConnecte }),
      reinitialiser: () => set({ nomAffichage: null, photoUrl: null, estConnecte: false }),
    }),
    { name: 'clinique-n-public-store' },
  ),
);
