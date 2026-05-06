# Guide de contribution

Ce document couvre tout ce qui est nécessaire pour développer, tester et étendre la bibliothèque TypeScript FizzBuzz.

---

## Table des matières

- [Prérequis](#prérequis)
- [Installation](#installation)
- [Structure du projet](#structure-du-projet)
- [Workflow de développement](#workflow-de-développement)
- [Exécuter les tests](#exécuter-les-tests)
- [Compiler le projet](#compiler-le-projet)
- [Ajouter une nouvelle règle](#ajouter-une-nouvelle-règle)
- [Conventions de code](#conventions-de-code)
- [Workflow spec-driven](#workflow-spec-driven)
- [Conventions de commit](#conventions-de-commit)

---

## Prérequis

| Outil | Version |
|-------|---------|
| Node.js | LTS (≥ 18) |
| npm | inclus avec Node.js |
| TypeScript | ≥ 5.0 (installé en dépendance de développement) |
| Git | toute version récente |

---

## Installation

```bash
git clone https://github.com/gmokolomboka/sddsample.git
cd sddsample
npm install
```

Vérifier l'environnement :

```bash
npm test        # les 54 tests doivent passer
npm run build   # doit produire dist/ sans erreur
```

---

## Structure du projet

```
sddsample/
├── src/                  Modules sources TypeScript
├── tests/                Suites de tests unitaires Jest
├── dist/                 Sortie JavaScript compilée (générée, non versionnée)
├── docs/                 Documentation du projet
├── .claude/
│   ├── specs/            Spécifications des fonctionnalités (exigences, conception, tâches)
│   ├── steering/         Contexte persistant du projet
│   ├── agents/           Agents de validation Claude Code
│   ├── commands/         Commandes slash pour le workflow spec-driven
│   └── templates/        Modèles de documents
├── package.json
├── tsconfig.json
├── jest.config.ts
└── fbSample.js           Script de smoke-test rapide (JS compilé)
```

---

## Workflow de développement

Le workflow recommandé pour toute nouvelle fonctionnalité ou règle suit le processus de **développement piloté par les spécifications** :

1. **Créer une spec** avec `/spec-create` — rédiger les exigences, la conception et la liste des tâches avant de toucher au code.
2. **Implémenter les tâches** avec `/spec-execute` — l'exécuteur de spec implémente chaque tâche de manière atomique.
3. **Valider** avec `/spec-status` — confirmer que toutes les tâches sont terminées.

Pour une correction de bug :

1. **Créer un rapport de bug** avec `/bug-create`.
2. **Analyser la cause racine** avec `/bug-analyze`.
3. **Corriger** avec `/bug-fix`.
4. **Vérifier** avec `/bug-verify`.

Il est possible de travailler sans le workflow spec-driven pour les modifications triviales, mais le développement piloté par les spécifications est la convention pour tout ce qui est non trivial.

---

## Exécuter les tests

```bash
npm test
```

Exécute les 54 tests avec Jest + ts-jest. Exemple de sortie :

```
Test Suites: 5 passed, 5 total
Tests:       54 passed, 54 total
Snapshots:   0 total
Time:        ~2s
```

Exécuter un seul fichier de test :

```bash
npx jest tests/classify.test.ts
```

Exécuter les tests en mode watch :

```bash
npx jest --watch
```

Afficher la couverture :

```bash
npx jest --coverage
```

---

## Compiler le projet

```bash
npm run build
```

Compile `src/*.ts` → `dist/*.js` avec `tsc`. Le répertoire `dist/` n'est pas versionné dans le dépôt.

Nettoyer la sortie avant de recompiler :

```bash
rm -rf dist && npm run build
```

Vérifier la sortie compilée manuellement :

```bash
node fbSample.js
# FizzBuzz
# Fizz
# Buzz
# 1
```

---

## Ajouter une nouvelle règle

Voici les étapes pour ajouter une nouvelle règle de classification (ex. une règle `Bazz` pour les multiples de 7) :

### 1. Créer le module feuille

`src/bazz.ts` :

```typescript
const BAZZ_DIVISOR = 7;

/**
 * Retourne "Bazz" pour les entiers divisibles par 7, sinon retourne String(n).
 *
 * @param n - L'entier à évaluer
 * @returns "Bazz" si n est divisible par 7, sinon la représentation textuelle de n
 */
export function bazz(n: number): string {
  if (n % BAZZ_DIVISOR === 0) {
    return "Bazz";
  }
  return String(n);
}
```

### 2. Ajouter les tests unitaires

`tests/bazz.test.ts` :

```typescript
import { bazz } from '../src/bazz';

describe('bazz', () => {
  describe('retourne "Bazz" pour les multiples de 7', () => {
    it('retourne "Bazz" pour 7',  () => expect(bazz(7)).toBe('Bazz'));
    it('retourne "Bazz" pour 14', () => expect(bazz(14)).toBe('Bazz'));
    it('retourne "Bazz" pour 0',  () => expect(bazz(0)).toBe('Bazz'));
  });

  describe('retourne le nombre en chaîne pour les non-multiples de 7', () => {
    it('retourne "1" pour 1',  () => expect(bazz(1)).toBe('1'));
    it('retourne "2" pour 2',  () => expect(bazz(2)).toBe('2'));
  });
});
```

### 3. Enregistrer l'export dans le barrel

`src/index.ts` :

```typescript
export { bazz } from './bazz';
```

### 4. Intégrer dans l'orchestrateur (si nécessaire)

Mettre à jour `src/classify.ts` pour ajouter la nouvelle règle au niveau de priorité approprié. Ajuster les commentaires de priorité existants en conséquence.

### 5. Exécuter la suite de tests complète

```bash
npm test
```

Tous les tests existants doivent continuer à passer.

---

## Conventions de code

### Nommage des fichiers

| Artefact | Convention | Exemple |
|----------|------------|---------|
| Module source | camelCase | `noFizzNoBuzz.ts` |
| Fichier de test | `[nom].test.ts` | `noFizzNoBuzz.test.ts` |
| Répertoire de spec | kebab-case | `no-fizz-no-buzz/` |
| Documentation | kebab-case | `contributing.md` |

### Style de code

| Règle | Valeur |
|-------|--------|
| Identifiants | camelCase pour les fonctions et variables |
| Constantes | `UPPER_SNAKE_CASE` |
| Types / Interfaces | PascalCase |
| Taille maximale d'un fichier | ~50 lignes |
| Taille maximale d'une fonction | ~10 lignes |
| Profondeur d'imbrication maximale | 2 niveaux |

### Structure d'une fonction

Chaque fichier source suit ce pattern :

```typescript
// 1. Constantes nommées (le cas échéant)
const SOME_DIVISOR = n;

// 2. Commentaire JSDoc
/**
 * Résumé en une ligne.
 *
 * @param n - description
 * @returns description
 */
// 3. Fonction exportée
export function maRegle(n: number): string {
  // implémentation
}
```

### Ordre des imports

1. Modules intégrés Node.js
2. Paquets externes (npm)
3. Modules internes du projet (chemin absolu)
4. Imports relatifs

### Tests

- Un bloc `describe` par fonction.
- Des blocs `describe` imbriqués regroupent les critères d'acceptation liés.
- Un `it` par critère d'acceptation.
- Utiliser `toBe` pour les assertions d'égalité sur les chaînes.

---

## Workflow spec-driven

Chaque fonctionnalité de ce projet dispose d'un répertoire de spec correspondant sous `.claude/specs/` contenant trois documents :

| Document | Rôle |
|----------|------|
| `requirements.md` | User stories et critères d'acceptation (format EARS) |
| `design.md` | Architecture, interfaces et stratégie de test |
| `tasks.md` | Étapes d'implémentation atomiques et exécutables |

La spec doit être rédigée et validée avant le début de l'implémentation. Utilisez les commandes slash de Claude Code pour gérer le workflow :

| Commande | Action |
|---------|--------|
| `/spec-create` | Démarrer une nouvelle spec de fonctionnalité |
| `/spec-list` | Lister toutes les specs et leur statut |
| `/spec-execute` | Implémenter les tâches d'une spec |
| `/spec-status` | Vérifier l'état d'avancement |
| `/bug-create` | Documenter un nouveau bug |
| `/bug-analyze` | Analyser la cause racine |
| `/bug-fix` | Implémenter la correction |
| `/bug-verify` | Confirmer la correction |

---

## Conventions de commit

Les messages de commit suivent un résumé court à l'impératif :

```
<verbe à l'impératif> <ce qui a changé>
```

Exemples :

```
Add bazz rule for multiples of 7
Fix off-by-one in classify priority order
Update tests to cover negative multiples
```

- Pas de point final.
- Garder la ligne de sujet sous 72 caractères.
- Utiliser le corps du message (séparé par une ligne vide) pour expliquer le *pourquoi*, pas le *quoi*, pour les modifications non triviales.
