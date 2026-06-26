'use client';

import { Bell, Search, LogOut } from 'lucide-react';
import { Bouton } from '@clinique-n/ui';

/** En-tête du dashboard avec barre de recherche et actions */
export default function EnTeteTableauDeBord() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-6">
      {/* Barre de recherche */}
      <div className="flex flex-1 items-center gap-2 rounded-lg border bg-background px-3 py-2 max-w-md">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          placeholder="Rechercher un patient, médecin..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Actions de droite */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Notifications */}
        <Bouton variante="fantome" taille="icone" className="relative">
          <Bell className="h-5 w-5" />
          {/* Badge notification */}
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] text-destructive-foreground flex items-center justify-center font-bold">
            3
          </span>
        </Bouton>

        {/* Avatar utilisateur */}
        <div className="flex items-center gap-2 rounded-lg px-3 py-1.5 hover:bg-accent cursor-pointer">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
            AD
          </div>
          <span className="text-sm font-medium">Administrateur</span>
        </div>

        {/* Déconnexion */}
        <Bouton variante="fantome" taille="icone" title="Déconnexion">
          <LogOut className="h-4 w-4" />
        </Bouton>
      </div>
    </header>
  );
}
