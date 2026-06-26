'use client';

// ============================================================
// Zone d'affichage des notifications toast — App Admin
// ============================================================

import { useStoreNotifications } from '@/store/notification';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import type { TypeNotification } from '@/store/notification';

const configsIcones: Record<TypeNotification, { icone: React.ElementType; classes: string }> = {
  succes: { icone: CheckCircle, classes: 'bg-green-50 border-green-200 text-green-800' },
  erreur: { icone: AlertCircle, classes: 'bg-red-50 border-red-200 text-red-800' },
  avertissement: { icone: AlertTriangle, classes: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
  info: { icone: Info, classes: 'bg-blue-50 border-blue-200 text-blue-800' },
};

/** Zone d'affichage des notifications en bas à droite */
export function ZoneNotifications() {
  const { notifications, supprimerNotification } = useStoreNotifications();

  if (notifications.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80"
      role="region"
      aria-label="Notifications"
    >
      {notifications.map((notif) => {
        const config = configsIcones[notif.type];
        const Icone = config.icone;

        return (
          <div
            key={notif.id}
            className={`flex items-start gap-3 rounded-lg border p-4 shadow-lg animate-in slide-in-from-right-2 ${config.classes}`}
            role="alert"
          >
            <Icone className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{notif.titre}</p>
              {notif.message && (
                <p className="text-xs mt-0.5 opacity-80">{notif.message}</p>
              )}
            </div>
            <button
              onClick={() => supprimerNotification(notif.id)}
              className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
              aria-label="Fermer la notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
