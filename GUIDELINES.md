# Conventions du dépôt

## Architecture constatée

- La racine du dépôt contient un projet Python 3.12+ (`src/candidatures/`, `tests/`, `pyproject.toml`) et des modèles LaTeX (`templates/`). Ne pas modifier ces éléments pour une intervention web.
- L'application web autonome se trouve dans `web/`. Elle utilise Next.js 15 App Router, React 19 et TypeScript strict. Les pages sont dans `web/app/`, les composants dans `web/components/`, les utilitaires et types dans `web/lib/`.
- `web/app/page.tsx` redirige vers `/fr`; `web/app/[locale]/page.tsx` charge les offres et la disponibilité des documents côté serveur, puis passe les données au tableau de bord client. Les langues admises sont `fr` et `en`.
- Les routes HTTP sont dans `web/app/api/`. Elles gèrent l'authentification, les offres, les tâches et les PDF. Le serveur `worker/server.mjs` exécute les tâches. La refonte d'interface ne doit pas changer leurs contrats, ni la logique métier Python ou les modèles LaTeX.
- Les composants visuels ont un dossier propre avec un fichier `.tsx` et un `*.module.css` colocalisé. `web/app/globals.css` porte les styles et variables globaux. Les imports internes utilisent l'alias `@/*` vers `web/`.

## Dépendances et qualité

- Les dépendances directes sont déclarées dans `web/package.json` et verrouillées dans `web/package-lock.json`. `@tanstack/react-table` sert au tri, `@radix-ui/react-dialog` à l'aperçu PDF, `lucide-react` aux icônes et `zod` aux validations existantes. Éviter d'ajouter une dépendance pour un simple effet visuel.
- Installer avec `npm --prefix web ci`. Vérifier avec `npm --prefix web run lint`, `npm --prefix web run typecheck` et `npm --prefix web run build`. Le développement utilise `npm --prefix web run dev`.
- ESLint étend `next/core-web-vitals` et `next/typescript`; TypeScript active `strict`, `noEmit`, `isolatedModules` et la résolution `bundler`. Prettier est déclaré mais aucun script ni fichier de configuration dédié ne fixe des règles supplémentaires.
- Employer des composants React fonctionnels et des types explicites pour leurs propriétés, comme dans le code existant. Réserver `"use client"` aux composants nécessitant état, effets ou événements; garder le chargement initial dans la page serveur.
- Préserver les parcours existants : filtre et tri des offres, langue des documents, accès par clé privée, lancement et suivi des tâches, génération, aperçu et téléchargement des PDF. Les actions nécessitent `DASHBOARD_TOKEN` et éventuellement `WORKER_URL` sur Vercel.
- Conserver les états clavier, les libellés accessibles, les messages d'état et une mise en page responsive. Aucun secret ne doit être exposé au client; `.env*`, `node_modules/` et `.next/` restent ignorés par Git.
