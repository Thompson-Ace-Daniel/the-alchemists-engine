# 🧪 THE ALCHEMIST'S ENGINE

An algorithmic engine designed to generate systematic chemical names for inorganic compounds using elemental data, electronegativity, and valence states.

## 📋 Table of Contents

- [Data Structure](#data-structure)
- [Naming Logic Flow](#naming-logic-flow)
- [Binary Covalent Rules](#1-binary-covalent-rules-non-metal--non-metal)
- [Ionic Rules](#2-ionic-rules-metal--non-metal)
- [Acid Rules](#3-acid-rules-hydrogen--anion)
- [Implementation Logic](#-implementation-logic)

---

## 🏗 Data Structure

The system consumes JSON data with the following critical fields:

- **Electronegativity:** Determines naming order (lower EN usually comes first).
- **Common Valence:** An array of possible oxidation states used to balance charges.
- **Anion Suffix:** The modified name of the element when it acts as the negative ion (e.g., "oxide", "nitride").
- **Prefixes:** Greek numerical indicators (mono, di, tri, etc.).

---

## 🔄 Naming Logic Flow

The algorithm should evaluate inputs in the following priority:

1. **Check for Hydrogen First:** If the cation is $H$, trigger **Acid Logic**.
2. **Determine Bond Type:** - **Covalent:** Both elements are non-metals (low electronegativity difference).
   - **Ionic:** One element is a metal (high electronegativity difference).

---

## 1. Binary Covalent Rules (Non-metal + Non-metal)

_Example: $CO_2$, $P_2O_5$_

- **Order:** Element with the **lower electronegativity** is named first.
- **Prefixes (First Element):** Use Greek prefix for subscripts > 1. **Never** use "mono-" for the first element.
- **Prefixes (Second Element):** Always use a Greek prefix (including "mono-").
- **Suffix:** Second element always ends in **"-ide"**.
- **Vowel Elision:** If the prefix ends in **'a'** or **'o'** and the element is **Oxygen**, drop the prefix vowel.
  - _Logic:_ `tetra` + `oxide` = `tetroxide`.

---

## 2. Ionic Rules (Metal + Non-metal)

_Example: $NaCl$, $FeCl_2$_

- **Prefixes:** Do **not** use Greek prefixes. The ratio is determined by charge, not the name.
- **Fixed Charge Metals:** Groups 1, 2, and Al. Simply name the metal and the anion.
- **Variable Charge (Stock System):** For transition metals, the charge must be calculated and displayed as a Roman numeral in parentheses.
  - _Calculation:_ $\text{Metal Charge} = \frac{|\text{Anion Charge} \times \text{Anion Count}|}{\text{Metal Count}}$
  - _Example:_ $Fe_2O_3 \rightarrow$ Iron(III) Oxide.

---

## 3. Acid Rules (Hydrogen + Anion)

_Triggered when the first element is $H$._

| Anion Ending | Acid Prefix | Acid Suffix | Example                                          |
| :----------- | :---------- | :---------- | :----------------------------------------------- |
| **-ide**     | Hydro-      | -ic acid    | $HCl$ (Chloride) $\rightarrow$ Hydrochloric acid |
| **-ate**     | (none)      | -ic acid    | $H_2SO_4$ (Sulfate) $\rightarrow$ Sulfuric acid  |
| **-ite**     | (none)      | -ous acid   | $H_2SO_3$ (Sulfite) $\rightarrow$ Sulfurous acid |

---

## 💻 Implementation Logic

```
