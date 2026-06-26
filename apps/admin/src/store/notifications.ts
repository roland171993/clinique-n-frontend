// ============================================================
// Store Zustand — Notifications Admin (toasts)
// ============================================================

import { create } from 'zustand';

type TypeNotification = 'succes' | 'erreur' | 'avertissement' | 'info';

interface Notification {
  id: string;
  type: TypeNotification;
  titre: string;
  message?: string;
  dureeMs?: number;
}

interface EtatNotifications {
  notifications: Notification[];
  ajouterNotification: (notification: Omit<Notification, 'id'>) => void;
  supprimerNotification: (id: string) => void;
  toutEffacer: () => void;
}

/** Store de notifications / toasts */
export const useStoreNotifications = create<EtatNotifications>((set) => ({
  notifications: [],

  ajouterNotification: (notification) => {
    const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const nouvelleNotification: Notification = { id, dureeMs: 5000, ...notification };

    set((etat) => ({
      notifications: [...etat.notifications, nouvelleNotification],
    }));

    // Auto-suppression après la durée définie
    if (nouvelleNotification.dureeMs && nouvelleNotification.dureeMs > 0) {
      setTimeout(() => {
        set((etat) => ({
          notifications: etat.notifications.filter((n) => n.id !== id),
        }));
      }, nouvelleNotification.dureeMs);
    }
  },

  supprimerNotification: (id) =>
    set((etat) => ({
      notifications: etat.notifications.filter((n) => n.id !== id),
    })),

  toutEffacer: () => set({ notifications: [] }),
}));

/** Raccourcis pratiques pour les notifications */
export const notifier = {
  succes: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'succes', titre, message }),
  erreur: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'erreur', titre, message, dureeMs: 8000 }),
  info: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'info', titre, message }),
  avertissement: (titre: string, message?: string) =>
    useStoreNotifications.getState().ajouterNotification({ type: 'avertissement', titre, message }),
};
