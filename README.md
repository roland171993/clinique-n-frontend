# 🏥 Clinique N - Frontend (React.js)

Applications web frontend pour le système de gestion de clinique médicale numérique.

## 🚀 Technologies

- **Framework** : Next.js 15 avec React 19
- **Langage** : TypeScript 5.7
- **Gestion d'état** : Zustand 5.0
- **Styles** : Tailwind CSS 4.0
- **UI Components** : Radix UI + shadcn/ui
- **Architecture** : Turborepo (Monorepo)
- **Gestionnaire de paquets** : pnpm 9.x

## 📁 Structure du Projet (Monorepo)

```
frontend/
├── apps/
│   ├── admin/              # Application admin (super-admin + admin clinique)
│   ├── medecin/            # Application médecin
│   ├── receptionniste/     # Application réceptionniste
│   └── public/             # Site web public + portail patient
├── packages/
│   ├── @clinique-n/ui/     # Composants UI partagés
│   ├── @clinique-n/config/ # Configurations partagées
│   └── @clinique-n/types/  # Types TypeScript partagés
├── turbo.json              # Configuration Turborepo
├── pnpm-workspace.yaml     # Configuration workspace pnpm
└── package.json

```

## 🎯 Applications

### 1. Admin (Port 3000)
Interface d'administration pour :
- **Super Admin** : Gestion globale de la plateforme
- **Admin Clinique** : Gestion de leur clinique

**Fonctionnalités** :
- Gestion des cliniques et catégories
- Gestion des médecins et staff
- Configuration des services et tarifs
- Gestion des abonnements
- Statistiques et rapports
- Configuration système

### 2. Médecin (Port 3001)
Interface pour les professionnels de santé :
- Tableau de bord avec agenda
- Gestion des rendez-vous
- Consultations médicales
- Dossiers patients
- Prescriptions et ordonnances
- Factures et paiements
- Statistiques personnelles

### 3. Réceptionniste (Port 3002)
Interface de gestion du front office :
- Accueil et enregistrement patients
- Gestion des rendez-vous
- Paiements et facturation
- Gestion de la file d'attente
- Communication avec patients

### 4. Public (Port 3003)
Site web public et portail patient :
- Présentation de la plateforme
- Recherche de cliniques et médecins
- Prise de rendez-vous en ligne
- Portail patient (dossier médical)
- Blog et actualités
- FAQ

## 🛠️ Installation et Démarrage

### Prérequis
- Node.js 20.x ou supérieur
- pnpm 9.x ou supérieur

### Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-organisation/clinique-n-frontend.git
cd clinique-n-frontend

# 2. Installer pnpm (si nécessaire)
npm install -g pnpm

# 3. Installer les dépendances
pnpm install

# 4. Copier les fichiers d'environnement
cp .env.example .env
```

### Démarrage

```bash
# Démarrer toutes les applications en mode développement
pnpm dev

# Démarrer une application spécifique
pnpm dev --filter=@clinique-n/admin
pnpm dev --filter=@clinique-n/medecin
pnpm dev --filter=@clinique-n/receptionniste
pnpm dev --filter=@clinique-n/public

# Build de production
pnpm build

# Lancer en production
pnpm start
```

## 🌐 URLs de Développement

| Application | URL | Port |
|-------------|-----|------|
| Admin | http://localhost:3000 | 3000 |
| Médecin | http://localhost:3001 | 3001 |
| Réceptionniste | http://localhost:3002 | 3002 |
| Public | http://localhost:3003 | 3003 |

## 🧪 Tests

```bash
# Lancer tous les tests
pnpm test

# Tests avec couverture
pnpm test:coverage

# Tests d'une application spécifique
pnpm test --filter=@clinique-n/admin

# Tests E2E
pnpm test:e2e
```

## 🔧 Scripts Disponibles

```bash
# Développement
pnpm dev              # Démarrer en mode dev
pnpm build            # Build de production
pnpm start            # Démarrer en production
pnpm lint             # Linter ESLint
pnpm format           # Formater avec Prettier
pnpm type-check       # Vérification TypeScript

# Gestion des packages
pnpm add <package>    # Ajouter une dépendance
pnpm clean            # Nettoyer node_modules et builds
```

## 📦 Packages Partagés

### @clinique-n/ui
Bibliothèque de composants UI réutilisables :
- Boutons, formulaires, modales
- Composants métier (CardPatient, CardRendezVous, etc.)
- Hooks personnalisés
- Utilitaires UI

### @clinique-n/config
Configurations partagées :
- ESLint
- TypeScript
- Tailwind CSS
- Prettier

### @clinique-n/types
Types TypeScript partagés :
- Modèles de données
- Types d'API
- Types de contexte

## 🎨 Design System

Le projet utilise un design system basé sur :
- **shadcn/ui** : Composants de base
- **Radix UI** : Composants accessibles
- **Tailwind CSS** : Utility-first CSS
- **Lucide Icons** : Icônes

Variables de design dans `packages/@clinique-n/ui/src/styles/globals.css`

## 🔐 Authentification

Système d'authentification NextAuth.js avec :
- JWT tokens
- OAuth2 (Google, Facebook)
- 2FA (TOTP)
- Gestion des sessions
- Protection des routes

## 🌍 Configuration Environnement

Variables dans `.env` :

```env
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# OAuth Providers
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=
```

## 📊 Architecture

### Structure d'une application

```
apps/admin/
├── src/
│   ├── app/              # App Router Next.js
│   │   ├── (auth)/       # Routes authentifiées
│   │   ├── api/          # API Routes
│   │   └── layout.tsx
│   ├── composants/       # Composants spécifiques
│   ├── hooks/            # Hooks personnalisés
│   ├── lib/              # Utilitaires
│   ├── store/            # State management Zustand
│   └── auth.ts           # Configuration NextAuth
├── public/               # Assets statiques
└── package.json
```

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
pnpm add -g vercel

# Déployer
vercel
```

### Docker

```bash
# Build les images
docker build -f apps/admin/Dockerfile -t clinique-n-admin .

# Run
docker run -p 3000:3000 clinique-n-admin
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📝 Conventions

- **Langue du code** : Français (variables, fonctions, commentaires)
- **Style** : ESLint + Prettier
- **Composants** : PascalCase
- **Fichiers** : kebab-case
- **Types** : PascalCase avec suffixe (ex: `UtilisateurType`)

## 🔄 CI/CD

GitHub Actions configuré pour :
- Linting automatique
- Tests automatiques
- Build de validation
- Déploiement automatique (Vercel)

Voir `.github/workflows/` pour les configurations.

## 📄 Licence

Propriétaire - Tous droits réservés © 2026 Clinique N

## 👥 Équipe

- **Architecture** : Équipe Frontend Clinique N
- **UI/UX Design** : Designers Clinique N
- **Développement** : Contributeurs Clinique N

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contact : support@clinique-n.com

---

**Version** : 0.1.0  
**Dernière mise à jour** : Juin 2026
