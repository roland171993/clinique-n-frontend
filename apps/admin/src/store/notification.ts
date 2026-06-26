// ============================================================
// Store Zustand — Notifications & Toasts (Admin)
// ============================================================

import { create } from 'zustand';

export type TypeNotification = 'succes' | 'erreur' | 'avertissement' | 'info';

export interface Notification {
  id: string;
  type: TypeNotification;
  titre: string;
  message?: string;
  duree?: number; // ms, défaut 5000
}

interface EtatNotifications {
  notifications: Notification[];
  ajouterNotification: (notif: Omit<Notification, 'id'>) => void;
  supprimerNotification: (id: string) => void;
  toutEffacer: () => void;
}

let compteurId = 0;

/** Store des notifications toast globales */
export const useStoreNotifications = create<EtatNotifications>((set) => ({
  notifications: [],

  ajouterNotification: (notif) => {
    const id = `notif-${++compteurId}`;
    const duree = notif.duree ?? 5000;

    set((etat) => ({
      notifications: [...etat.notifications, { ...notif, id }],
    }));

    // Auto-suppression après la durée définie
    if (duree > 0) {
      setTimeout(() => {
        set((etat) => ({
          notifications: etat.notifications.filter((n) => n.id !== id),
        }));
      }, duree);
    }
  },

  supprimerNotification: (id) =>
    set((etat) => ({
      notifications: etat.notifications.filter((n) => n.id !== id),
    })),

  toutEffacer: () => set({ notifications: [] }),
}));

/** Raccourcis pour créer des notifications rapidement */
export const notifier = {
  succes: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'succes', titre, message }),
  erreur: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'erreur', titre, message, duree: 8000 }),
  info: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'info', titre, message }),
  avertissement: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'avertissement', titre, message }),
};
