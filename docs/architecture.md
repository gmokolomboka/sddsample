# Architecture

Ce document décrit les décisions de conception, la structure des modules et les patterns architecturaux de la bibliothèque TypeScript FizzBuzz.

---

## Table des matières

- [Objectifs de conception](#objectifs-de-conception)
- [Structure des modules](#structure-des-modules)
- [Graphe de dépendances](#graphe-de-dépendances)
- [Flux de classification](#flux-de-classification)
- [Pattern fonctionnel pur](#pattern-fonctionnel-pur)
- [Priorité et évaluation en court-circuit](#priorité-et-évaluation-en-court-circuit)
- [Pattern barrel export](#pattern-barrel-export)
- [Architecture des tests](#architecture-des-tests)
- [Pipeline de build](#pipeline-de-build)
- [Contraintes](#contraintes)

---

## Objectifs de conception

1. **Une responsabilité par module** — chaque fichier implémente exactement une règle.
2. **Pas de dépendances croisées dans les modules feuilles** — `fizz`, `buzz`, `fizzBuzz` et `noFizzNoBuzz` sont indépendants les uns des autres.
3. **Déterminisme** — des entrées identiques produisent toujours des sorties identiques.
4. **Zéro dépendance d'exécution** — la bibliothèque ne livre aucun paquet tiers à l'exécution.
5. **Traçabilité complète spec → code** — chaque fonction correspond à une spec dans `.claude/specs/`.

---

## Structure des modules

```
src/
├── fizz.ts          Module feuille — divisibilité par 3
├── buzz.ts          Module feuille — divisibilité par 5
├── fizzBuzz.ts      Module feuille — divisibilité par 3 et par 5
├── noFizzNoBuzz.ts  Module feuille — repli inconditionnel
├── classify.ts      Orchestrateur — compose les quatre modules feuilles
└── index.ts         Barrel export — surface de l'API publique
```

Chaque module feuille (`fizz`, `buzz`, `fizzBuzz`, `noFizzNoBuzz`) est autonome :
- Déclare une constante nommée pour son ou ses diviseurs
- Exporte une seule fonction pure
- Ne contient aucun import vers d'autres fichiers du projet

`classify.ts` est le seul module qui importe depuis d'autres fichiers du projet. C'est l'unique orchestrateur.

`index.ts` ré-exporte les cinq fonctions et est le seul fichier depuis lequel les consommateurs doivent importer.

---

## Graphe de dépendances

```
index.ts
├── fizz.ts           (aucun import interne)
├── buzz.ts           (aucun import interne)
├── fizzBuzz.ts       (aucun import interne)
├── noFizzNoBuzz.ts   (aucun import interne)
└── classify.ts
    ├── fizz.ts
    ├── buzz.ts
    ├── fizzBuzz.ts
    └── noFizzNoBuzz.ts
```

Les modules feuilles n'ont aucune dépendance interne. Le flux de dépendances est strictement unidirectionnel : `classify` → modules feuilles. Il n'existe aucune dépendance circulaire.

---

## Flux de classification

```
Entrée : entier n
         │
         ▼
  n % 3 === 0 ET n % 5 === 0 ?
  ├── OUI → fizzBuzz(n) → "FizzBuzz"  ◄ Priorité 1
  └── NON
         │
         ▼
  n % 3 === 0 ?
  ├── OUI → fizz(n) → "Fizz"          ◄ Priorité 2
  └── NON
         │
         ▼
  n % 5 === 0 ?
  ├── OUI → buzz(n) → "Buzz"          ◄ Priorité 3
  └── NON
         │
         ▼
  noFizzNoBuzz(n) → String(n)         ◄ Priorité 4 (repli)
```

Chaque chemin à travers le classificateur se termine par exactement une chaîne de sortie.

---

## Pattern fonctionnel pur

Les cinq fonctions exportées sont des fonctions pures :

- **Pas d'effets de bord** — pas d'entrées/sorties, pas de journalisation, pas de mutation d'état externe.
- **Pas d'état partagé** — pas de variables mutables au niveau du module.
- **Transparence référentielle** — un appel peut être remplacé par sa valeur de retour sans modifier le comportement du programme.

Conséquences de cette conception :

| Propriété | Bénéfice |
|-----------|---------|
| Testabilité | Chaque fonction est testable de manière isolée, sans mock ni setup |
| Composabilité | Les fonctions peuvent être librement combinées |
| Prévisibilité | Aucun état caché ne peut affecter la sortie |
| Performance | O(1) en temps, O(1) en espace — au plus 3 opérations modulo par classification |

---

## Priorité et évaluation en court-circuit

`classify` utilise des instructions `if` séquentielles avec des retours anticipés. Cela garantit :

1. La vérification FizzBuzz est toujours évaluée en premier.
2. La vérification Fizz n'est atteinte que si la vérification FizzBuzz échoue.
3. La vérification Buzz n'est atteinte que si les deux vérifications précédentes échouent.
4. Le repli n'est atteint que si les trois vérifications échouent.

Aucune combinaison d'entrées ne peut déclencher plus d'une instruction `return`. Cela élimine toute ambiguïté sur la règle qui l'emporte lorsque plusieurs conditions sont vraies (ex. les multiples de 15).

---

## Pattern barrel export

`src/index.ts` ré-exporte toutes les fonctions en tant qu'exports nommés :

```typescript
export { fizz }          from './fizz';
export { buzz }          from './buzz';
export { fizzBuzz }      from './fizzBuzz';
export { noFizzNoBuzz }  from './noFizzNoBuzz';
export { classify }      from './classify';
```

Avantages :

- Les consommateurs importent depuis un seul point d'entrée (`./src/index` ou `./dist/index`).
- L'organisation interne des fichiers peut évoluer sans casser l'API publique.
- Les outils de tree-shaking peuvent quand même éliminer les fonctions non utilisées car les exports sont nommés.

---

## Architecture des tests

Les fichiers de test reflètent la structure des sources :

```
tests/
├── fizz.test.ts           miroir de src/fizz.ts
├── buzz.test.ts           miroir de src/buzz.ts
├── fizzBuzz.test.ts       miroir de src/fizzBuzz.ts
├── noFizzNoBuzz.test.ts   miroir de src/noFizzNoBuzz.ts
└── classify.test.ts       miroir de src/classify.ts
```

Chaque fichier de test suit le pattern :

```
describe('<nomDeLaFonction>')
  describe('<groupe de critères>')
    it('<critère d'acceptation>')   ← un test par critère
```

**Stratégie de couverture :**

| Scénario | Couverture |
|----------|------------|
| Multiples positifs du diviseur | Testé |
| Non-multiples positifs | Testé |
| Zéro | Testé comme cas particulier |
| Multiples négatifs | Testé |
| Non-multiples négatifs | Testé |

Total : **54 tests** répartis sur 5 suites, tous passants.

---

## Pipeline de build

```
Sources TypeScript (src/*.ts)
        │
        │  tsc (tsconfig.json)
        ▼
Sortie compilée (dist/*.js + dist/*.d.ts)
```

**Points clés de tsconfig.json :**

| Option | Valeur | Raison |
|--------|--------|--------|
| `strict` | `true` | Sécurité de type statique maximale |
| `target` | `ES2020` | Syntaxe moderne, compatible Node.js LTS |
| `module` | `CommonJS` | Requis pour Jest + ts-jest |
| `rootDir` | `src` | Maintient dist/ propre |
| `outDir` | `dist` | Sépare les sources de la sortie compilée |

Les tests sont exclus de la compilation (`"exclude": ["tests"]`). Ils sont exécutés directement via `ts-jest`, qui transpile à la volée.

---

## Contraintes

| Contrainte | Justification |
|------------|---------------|
| Entrée entiers uniquement | FizzBuzz est défini pour les entiers ; aucune gestion des flottants n'est implémentée |
| Pas de dépendances d'exécution | Maintient la bibliothèque portable et sans dépendances |
| Format de module CommonJS | Requis pour la compatibilité avec Jest dans la configuration actuelle |
| Maximum 2 niveaux d'imbrication | Maintient les fonctions lisibles et évite les arbres conditionnels profonds |
| Max ~50 lignes par fichier | Applique la responsabilité unique et décourage l'accumulation de fonctionnalités |
