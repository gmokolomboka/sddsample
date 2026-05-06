# Spec Driven Development (SDD)
## Cas d'étude : FizzBuzz

---

# 1. Introduction

FizzBuzz est un exercice simple utilisé pour apprendre :

- le Spec Driven Development
- la traduction de règles métier en code

---

## 2. Règles du jeu

On prend un nombre et on applique les règles suivantes :

- Si le nombre est divisible par 3 → "Fizz"
- Si le nombre est divisible par 5 → "Buzz"
- Si le nombre est divisible par 3 et 5 → "FizzBuzz"
- Sinon → retourner le nombre

### Exemple

| Nombre | Résultat |
|--------|---------|
| 1      | 1       |
| 3      | Fizz    |
| 5      | Buzz    |
| 15     | FizzBuzz|

---

## 3. Spécifications (Gherkin)

```gherkin
Feature: FizzBuzz

Scenario: Nombre normal
  Given un nombre 1
  When je calcule FizzBuzz
  Then le résultat est "1"

Scenario: Multiple de 3
  Given un nombre 3
  When je calcule FizzBuzz
  Then le résultat est "Fizz"

Scenario: Multiple de 5
  Given un nombre 5
  When je calcule FizzBuzz
  Then le résultat est "Buzz"

Scenario: Multiple de 3 et 5
  Given un nombre 15
  When je calcule FizzBuzz
  Then le résultat est "FizzBuzz"
```

---

## 4. Règles métier

- divisible par 3 → "Fizz"
- divisible par 5 → "Buzz"
- divisible par 3 et 5 → "FizzBuzz"
- sinon → nombre

Priorité : tester "3 et 5" en premier.

---

## 5. Implémentation TypeScript

```ts
export function fizzBuzz(n: number): string {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return n.toString();
}
```

---

## 6. Tests (Jest)

```ts
import { fizzBuzz } from "./fizzBuzz";

describe("FizzBuzz", () => {
  it("returns number", () => {
    expect(fizzBuzz(1)).toBe("1");
  });

  it("returns Fizz", () => {
    expect(fizzBuzz(3)).toBe("Fizz");
  });

  it("returns Buzz", () => {
    expect(fizzBuzz(5)).toBe("Buzz");
  });

  it("returns FizzBuzz", () => {
    expect(fizzBuzz(15)).toBe("FizzBuzz");
  });
});
```

---

## 7. Version évolutive (SDD avancé)

```ts
type Rule = {
  divisor: number;
  word: string;
};

const rules: Rule[] = [
  { divisor: 3, word: "Fizz" },
  { divisor: 5, word: "Buzz" },
];

export function fizzBuzz(n: number): string {
  const result = rules
    .filter(rule => n % rule.divisor === 0)
    .map(rule => rule.word)
    .join("");

  return result || n.toString();
}
```

---

## 8. Ce que tu apprends

- Écrire des spécifications avant le code
- Traduire des règles métier en logique
- Prioriser les règles
- Rendre le code évolutif

---

## 9. Évolutions possibles

- Générer une liste de 1 à N
- Ajouter de nouvelles règles (ex: 7 → "Bazz")
- Rendre les règles dynamiques (JSON / config)

---

**Auteur : Ghislain**

