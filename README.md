# Linge Express Quartier

Application Next.js pour le réseau de pressings de quartier.

## Fonctionnalités incluses

- Accueil responsive et navigation premium
- Annuaire dynamique des pressings
- Pages vitrines par slug
- Composer une commande avec quantités et récapitulatif
- Suivi visuel d’une commande
- Tableau de bord pressing
- Interface agent mobile
- Vue super administration
- Notifications internes
- Jeu de données de démonstration
- Migration PostgreSQL avec RLS pour Supabase
- Connecteurs Supabase côté navigateur et serveur

## Prérequis

- Node.js 20 ou supérieur
- Compte Supabase
- npm

## Installation locale

```powershell
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Ouvrir `http://localhost:3000`.

Les écrans de démonstration sont utilisables sans Supabase. Renseignez `.env.local` pour activer l’authentification et les données réelles.

## Configuration Supabase

1. Créer un projet sur https://supabase.com.
2. Dans SQL Editor, exécuter `supabase/migrations/20261227000000_initial.sql`.
3. Ajouter dans `.env.local` :

```text
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-cle-publique
SUPABASE_SERVICE_ROLE_KEY=reserve-au-serveur
```

Ne jamais publier la clé `SUPABASE_SERVICE_ROLE_KEY` dans le frontend.

## Mobile Money

L’intégration réelle n’est pas activée sans fournisseur. Configurez les variables du `.env.example`. Les paiements sont laissés en état `pending` ou `processing` jusqu’à confirmation vérifiée côté serveur. Aucun paiement réel n’est simulé comme réussi.

## État actuel

- Interface publique, vitrines dynamiques et recherche locale : opérationnelles.
- Démonstration clairement identifiée : les pressings, avis et commandes visibles sont fictifs.
- Supabase : migration préparée, authentification et lectures configurables.
- Création de commande, paiement réel, confirmation de suivi et fonctions administratives : non disponibles tant que Supabase et les API serveur ne sont pas configurés.
- Première zone commerciale préparée : Hêvié Dodji, avec calendrier `Africa/Porto-Novo`.

## Commandes

```powershell
npm.cmd run build
npm.cmd run test
npm.cmd run lint
```