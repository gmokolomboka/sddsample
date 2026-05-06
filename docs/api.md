# Référence API

Référence complète de toutes les fonctions exportées de la bibliothèque TypeScript `fizzbuzz`.

---

## Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Installation](#installation)
- [Fonction : `classify`](#fonction--classify)
- [Fonction : `fizz`](#fonction--fizz)
- [Fonction : `buzz`](#fonction--buzz)
- [Fonction : `fizzBuzz`](#fonction--fizzbuzz)
- [Fonction : `noFizzNoBuzz`](#fonction--nofizznobuzz)
- [Récapitulatif des types](#récapitulatif-des-types)

---

## Vue d'ensemble

Toutes les fonctions sont pures : elles acceptent un `number` et retournent une `string`. Il n'y a aucun effet de bord, aucun état partagé et aucune dépendance externe.

**Import (TypeScript) :**

```typescript
import { classify, fizz, buzz, fizzBuzz, noFizzNoBuzz } from './src/index'
```

**Require (JavaScript compilé) :**

```javascript
const { classify, fizz, buzz, fizzBuzz, noFizzNoBuzz } = require('./dist/index')
```

---

## Fonction : `classify`

**Source :** `src/classify.ts`

Point d'entrée principal. Applique les quatre règles dans un ordre de priorité strict et retourne exactement un résultat pour tout entier.

### Signature

```typescript
function classify(n: number): string
```

### Paramètres

| Paramètre | Type | Description |
|-----------|------|-------------|
| `n` | `number` | L'entier à classifier |

### Retour

`string` — l'une des valeurs `"FizzBuzz"`, `"Fizz"`, `"Buzz"`, ou le nombre converti en chaîne.

### Ordre de priorité

| Priorité | Condition | Valeur retournée |
|----------|-----------|------------------|
| 1 (la plus haute) | `n % 3 === 0 && n % 5 === 0` | `"FizzBuzz"` |
| 2 | `n % 3 === 0` | `"Fizz"` |
| 3 | `n % 5 === 0` | `"Buzz"` |
| 4 (la plus basse) | toujours (repli) | `String(n)` |

### Exemples

```typescript
classify(15)   // "FizzBuzz"  — divisible par 3 et par 5
classify(9)    // "Fizz"      — divisible par 3 uniquement
classify(10)   // "Buzz"      — divisible par 5 uniquement
classify(7)    // "7"         — ni l'un ni l'autre
classify(0)    // "FizzBuzz"  — 0 est divisible par tout entier non nul
classify(-15)  // "FizzBuzz"
classify(-9)   // "Fizz"
classify(-10)  // "Buzz"
classify(-7)   // "-7"
```

### Notes de comportement

- Utilise l'évaluation en court-circuit : la première règle correspondante l'emporte et aucune vérification supplémentaire n'est effectuée.
- `0` satisfait à la fois `n % 3 === 0` et `n % 5 === 0`, il retourne donc `"FizzBuzz"`.
- Les entiers négatifs suivent les mêmes règles de divisibilité que les entiers positifs en JavaScript (ex. `-15 % 3 === 0`).

---

## Fonction : `fizz`

**Source :** `src/fizz.ts`

Implémente la règle Fizz de manière isolée. Retourne `"Fizz"` quand `n` est divisible par 3, sinon retourne `n` en tant que chaîne.

### Signature

```typescript
function fizz(n: number): string
```

### Paramètres

| Paramètre | Type | Description |
|-----------|------|-------------|
| `n` | `number` | L'entier à évaluer |

### Retour

`string` — `"Fizz"` si `n % 3 === 0`, sinon `String(n)`.

### Exemples

```typescript
fizz(3)    // "Fizz"
fizz(6)    // "Fizz"
fizz(9)    // "Fizz"
fizz(0)    // "Fizz"
fizz(1)    // "1"
fizz(4)    // "4"
fizz(-3)   // "Fizz"
fizz(-1)   // "-1"
```

### Notes de comportement

- Ne vérifie **pas** la divisibilité par 5. Appelée directement, `fizz(15)` retourne `"Fizz"` et non `"FizzBuzz"`. Utilisez `classify` pour la composition complète des règles.
- Le diviseur est la constante nommée `FIZZ_DIVISOR = 3` (privée au module).

---

## Fonction : `buzz`

**Source :** `src/buzz.ts`

Implémente la règle Buzz de manière isolée. Retourne `"Buzz"` quand `n` est divisible par 5, sinon retourne `n` en tant que chaîne.

### Signature

```typescript
function buzz(n: number): string
```

### Paramètres

| Paramètre | Type | Description |
|-----------|------|-------------|
| `n` | `number` | L'entier à évaluer |

### Retour

`string` — `"Buzz"` si `n % 5 === 0`, sinon `String(n)`.

### Exemples

```typescript
buzz(5)    // "Buzz"
buzz(10)   // "Buzz"
buzz(25)   // "Buzz"
buzz(0)    // "Buzz"
buzz(1)    // "1"
buzz(3)    // "3"
buzz(-5)   // "Buzz"
buzz(-1)   // "-1"
```

### Notes de comportement

- Ne vérifie **pas** la divisibilité par 3. Appelée directement, `buzz(15)` retourne `"Buzz"` et non `"FizzBuzz"`. Utilisez `classify` pour la composition complète des règles.
- Le diviseur est la constante nommée `BUZZ_DIVISOR = 5` (privée au module).

---

## Fonction : `fizzBuzz`

**Source :** `src/fizzBuzz.ts`

Implémente la règle FizzBuzz combinée de manière isolée. Retourne `"FizzBuzz"` quand `n` est divisible par 3 et par 5, sinon retourne `n` en tant que chaîne.

### Signature

```typescript
function fizzBuzz(n: number): string
```

### Paramètres

| Paramètre | Type | Description |
|-----------|------|-------------|
| `n` | `number` | L'entier à évaluer |

### Retour

`string` — `"FizzBuzz"` si `n % 3 === 0 && n % 5 === 0`, sinon `String(n)`.

### Exemples

```typescript
fizzBuzz(15)   // "FizzBuzz"
fizzBuzz(30)   // "FizzBuzz"
fizzBuzz(0)    // "FizzBuzz"
fizzBuzz(-15)  // "FizzBuzz"
fizzBuzz(3)    // "3"   — divisible par 3 uniquement → pas de correspondance
fizzBuzz(5)    // "5"   — divisible par 5 uniquement → pas de correspondance
fizzBuzz(7)    // "7"   — ni l'un ni l'autre → pas de correspondance
```

### Notes de comportement

- Retourne la chaîne de repli (`String(n)`) pour les nombres divisibles par un seul des deux diviseurs.
- Dans `classify`, cette fonction n'est appelée qu'après que la condition de garde `n % 3 === 0 && n % 5 === 0` a déjà été vérifiée ; la vérification redondante à l'intérieur de `fizzBuzz` est donc sans effet à l'exécution.

---

## Fonction : `noFizzNoBuzz`

**Source :** `src/noFizzNoBuzz.ts`

La règle de repli. Convertit `n` en sa représentation textuelle de manière inconditionnelle. Aucune vérification de divisibilité n'est effectuée.

### Signature

```typescript
function noFizzNoBuzz(n: number): string
```

### Paramètres

| Paramètre | Type | Description |
|-----------|------|-------------|
| `n` | `number` | L'entier à convertir |

### Retour

`string` — `String(n)` pour toute entrée.

### Exemples

```typescript
noFizzNoBuzz(1)    // "1"
noFizzNoBuzz(7)    // "7"
noFizzNoBuzz(11)   // "11"
noFizzNoBuzz(0)    // "0"
noFizzNoBuzz(-1)   // "-1"
noFizzNoBuzz(-4)   // "-4"
```

### Notes de comportement

- Cette fonction ne contient aucune condition. La responsabilité de la garde appartient à l'orchestrateur (`classify`), qui n'appelle `noFizzNoBuzz` que si aucune autre règle ne correspond.
- Appeler `noFizzNoBuzz(15)` directement retourne `"15"`, pas `"FizzBuzz"`.

---

## Récapitulatif des types

| Fonction | Paramètre | Type de retour | Condition |
|----------|-----------|----------------|-----------|
| `classify` | `number` | `string` | Délègue à la première règle correspondante |
| `fizz` | `number` | `string` | `"Fizz"` si `n % 3 === 0` |
| `buzz` | `number` | `string` | `"Buzz"` si `n % 5 === 0` |
| `fizzBuzz` | `number` | `string` | `"FizzBuzz"` si `n % 3 === 0 && n % 5 === 0` |
| `noFizzNoBuzz` | `number` | `string` | Toujours `String(n)` |

Toutes les fonctions sont exportées depuis `src/index.ts` en tant qu'exports nommés.
