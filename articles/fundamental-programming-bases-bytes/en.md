---
title: The Complete Guide to Number Systems, Integer & Floating-Point Representation, and Bit-Level Arithmetic
date: 2026-12-02
excerpt: Number Systems, Binary Arithmetic, Two's Complement, Floating Point
---

# How Computers Represent and Process Numbers

### A Complete Guide to Number Systems, Integer & Floating-Point Representation, and Bit-Level Arithmetic

---

## 1. Introduction: Two Kinds of Information

Everything a computer stores falls into one of two broad categories:

| Category | Examples | How it is stored |
|---|---|---|
| **Character (text) data** | `A B ... Z`, `$ # @ !` | Encoded as numbers (ASCII, Unicode) |
| **Numeric data** | `42`, `-7`, `3.14` | Stored directly in binary |

Numeric data itself splits into two families:

- **Integers** — whole numbers, positive or negative (`0`, `17`, `-203`)
- **Floating-point numbers** — numbers with a fractional part (`3.14`, `-0.001`, `6.02 × 10²³`)

Because digital hardware has only two stable states (off/on, low/high voltage), **computers use base 2 (binary)** for all internal representation. This chapter explains how that representation works and how arithmetic is actually performed on bits.

---

## 2. Number Systems (Bases)

### 2.1 Positional Notation in Base 10

In everyday mathematics, a number is interpreted by **positional weights** that are powers of 10:

$$
N = (a_{n-1}a_{n-2}\dots a_1a_0)_{10}
= a_0 \times 10^0 + a_1 \times 10^1 + a_2 \times 10^2 + \dots + a_{n-1} \times 10^{n-1}
$$

**Example:**

$$
(3482)_{10} = 2\times10^0 + 8\times10^1 + 4\times10^2 + 3\times10^3
$$

Base 10 requires **10 digits**: `0` through `9`.

### 2.2 General Base *b*

The same positional idea works for any base *b*:

$$
N = (a_{n-1}\dots a_1a_0)_b
= a_0 \times b^0 + a_1 \times b^1 + \dots + a_{n-1} \times b^{n-1}
$$

In base *b* you need exactly **b digits**: `0` through `b − 1`.

**Example — base 6:** digits are `0,1,2,3,4,5`.
- `(341)₆` is valid ✅
- `(592)₆` is invalid ❌ (digits 5, 9, 2 — 9 does not exist in base 6)

### 2.3 Common Bases at a Glance

| Base | Name | Digits used | Typical use |
|---|---|---|---|
| 2 | Binary | `0 1` | Hardware, all internal storage |
| 8 | Octal | `0–7` | Compact shorthand for binary |
| 10 | Decimal | `0–9` | Human arithmetic |
| 16 | Hexadecimal | `0–9 A–F` | Memory addresses, colors, debugging |

---

## 3. Converting Between Bases

There are three essential techniques. Choose the one that matches the relationship between the source and destination bases.

### 3.1 Base *b* → Base 10: Expand by Positional Weights

Multiply each digit by its positional weight and sum.

**Example:** convert `(4205)₆` to decimal:

$$
(4205)_6 = 5\times6^0 + 0\times6^1 + 2\times6^2 + 4\times6^3
= 5 + 0 + 72 + 864 = (941)_{10}
$$

**Example:** convert `(11001001)₂` to decimal:

$$
\begin{aligned}
(11001001)_2 &= 1\cdot2^0 + 0\cdot2^1 + 0\cdot2^2 + 1\cdot2^3 + 0\cdot2^4 + 0\cdot2^5 + 1\cdot2^6 + 1\cdot2^7 \\
&= 1 + 0 + 0 + 8 + 0 + 0 + 64 + 128 = (201)_{10}
\end{aligned}
$$

### 3.2 Base 10 → Base *b*: Repeated Division (Keep the Remainders)

Divide the number by *b* repeatedly, recording the remainder each time. **Read the remainders bottom-to-top.**

**Example:** convert `(941)₁₀` to base 6:

```
941 ÷ 6 = 156  remainder 5
156 ÷ 6 =  26  remainder 0
 26 ÷ 6 =   4  remainder 2
  4 ÷ 6 =   0  remainder 4
```

Reading remainders **upward**: `4 2 0 5` → **(941)₁₀ = (4205)₆** ✅

**Example:** convert `(486)₁₀` to binary:

```
486 ÷ 2 = 243  r 0
243 ÷ 2 = 121  r 1
121 ÷ 2 =  60  r 1
 60 ÷ 2 =  30  r 0
 30 ÷ 2 =  15  r 0
 15 ÷ 2 =   7  r 1
  7 ÷ 2 =   3  r 1
  3 ÷ 2 =   1  r 1
  1 ÷ 2 =   0  r 1
```

Reading upward: **(486)₁₀ = (111100110)₂** ✅

> 🔑 **Key idea:** Division by *b* separates the least-significant digit first. That is why the answer is read in reverse.

### 3.3 Bases Related by a Power of 2: Group or Expand Digits

This is the shortcut. If one base is a power of the other — i.e. **B = bᵏ** — then:

- **One digit in base B ↔ k digits in base b**
- **Going to the higher base:** group *k* bits together → one digit
- **Going to the lower base:** expand each digit into *k* bits

| Conversion | k | Grouping |
|---|---|---|
| Binary ↔ Octal | 3 | 3 bits = 1 octal digit |
| Binary ↔ Hexadecimal | 4 | 4 bits = 1 hex digit |

**Binary → Octal** (group 3 bits from the right, pad left with zeros):

```
(10 101 110)₂  →  010 | 101 | 110  →  2 5 6  →  (256)₈
```

**Octal → Binary** (expand each digit into 3 bits):

```
(2 7 1)₈  →  010 111 001  →  (010111001)₂
```

**Binary → Hexadecimal** (group 4 bits from the right):

```
(110 1011 1001)₂  →  0110 | 1011 | 1001  →  6 B 9  →  (6B9)₁₆
```

**Hexadecimal → Binary** (expand each digit into 4 bits):

```
(A 3 E)₁₆  →  1010 0011 1110  →  (101000111110)₂
```

> 💡 **Why hex is popular:** an 8-bit byte becomes exactly 2 hex digits, and a 16-bit word becomes exactly 4. Hex is compact, easy to read, and trivially converts to binary.

### 3.4 Bases Not Directly Related: Go Through Base 10

If neither the “divide by *b*” trick alone nor the power-of-2 grouping applies (e.g. base 6 → base 8), use this two-step route:

```
Source base ──(expand weights)──► Base 10 ──(repeated division)──► Destination base
```

**Example:** convert `(341)₆` to base 8.

1. To decimal: `3·36 + 4·6 + 1 = 108 + 24 + 1 = 133`
2. To octal: `133 ÷ 8 = 16 r 5`, `16 ÷ 8 = 2 r 0`, `2 ÷ 8 = 0 r 2` → `(205)₈`

**Result: (341)₆ = (205)₈** ✅

---

## 4. Representing Integers in Bits

### 4.1 Unsigned Integers

With **n bits**, an unsigned integer can represent:

$$
\boxed{\text{range} = 0 \;\text{to}\; 2^n - 1}
$$

| Bits | Range | Typical use |
|---|---|---|
| 8 | 0 – 255 | byte, small counters |
| 16 | 0 – 65,535 | unsigned short |
| 32 | 0 – 4,294,967,295 | unsigned int |
| 64 | 0 – 1.8 × 10¹⁹ | unsigned long long |

**Example:** 1 byte = 8 bits → max value = `2⁸ − 1 = 255`.

But unsigned integers cannot represent negatives. To handle negative numbers, three schemes were developed.

### 4.2 Sign-Magnitude

- The **leftmost bit is the sign bit**: `0` = positive, `1` = negative.
- The remaining *n − 1* bits hold the magnitude.

**8-bit example:**

```
0 1010011  →  +83
1 1010011  →  −83
```

**Range with 8 bits:** `−127 … +127`

**Problems:**
1. **Two zeros**: `00000000` (+0) and `10000000` (−0) both exist.
2. **Addition and subtraction need separate circuits** (the sign must be handled manually).

### 4.3 One’s Complement

- Positive numbers are stored normally.
- To store a negative number: write the positive magnitude, then **flip every bit** (0→1, 1→0).

**Example — represent −83 in 8 bits:**

```
+83  =  01010011
flip →  10101100  =  −83
```

**Range with 8 bits:** `−127 … +127` (the leftmost bit must be 0 for positives).

**Problems:**
1. **Still two zeros**: `00000000` (+0) and `11111111` (−0).
2. Addition works with one circuit — a big improvement — but the double-zero issue remains.

### 4.4 Two’s Complement ⭐ (the standard today)

- Positive numbers are stored normally.
- To store a negative number: **take the one’s complement, then add 1**.

**Encoding −90 in 8 bits:**

```
  +90  =  01011010
  flip →  10100101   (one's complement)
  + 1  →  10100110   (two's complement)  =  −90
```

**Range with 8 bits:**

$$
\boxed{-2^{n-1} \;\text{to}\; 2^{n-1} - 1}
$$

For n = 8: `−128 … +127`.

**Why two’s complement wins:**
1. **Only one zero** (`00000000`).
2. **Subtraction becomes addition**: `a − b = a + (−b)`, so one adder circuit handles both operations.
3. The carry out of the MSB can simply be discarded for in-range results.

**Decoding two’s complement back to a number:**

| MSB | Meaning | Procedure |
|---|---|---|
| `0` | Positive | Read bits as ordinary binary |
| `1` | Negative | Invert all bits, add 1 → that is the magnitude; prepend `−` |

**Example:** decode `10100110` (8 bits).

```
invert → 01011001
+1     → 01011010 = 90
⇒ value = −90
```

**Worked subtraction examples (from the source material):**

$$
53 - 22 = 53 + (-22) = 31
$$
$$
(00110101)_2 - (00010110)_2 = (00110101)_2 + (11101010)_2 = \mathbf{1}(00011111)_2
$$
The leading carry `1` is discarded → result `00011111` = **31** ✅

$$
38 - 60 = 38 + (-60) = -22
$$
$$
(00100110)_2 - (00111100)_2 = (00100110)_2 + (11000100)_2 = (11101010)_2
$$
`11101010` is negative; invert + 1 → `00010110` = 22 → **−22** ✅

---

## 5. Carry, Carry-Out, and Overflow

These three terms are often confused. They are related but **not identical**.

| Term | Meaning |
|---|---|
| **Carry** | A `1` propagated from one column to the next-higher column during addition. |
| **Carry-out** | The carry that leaves the **most-significant bit** of the word. |
| **Overflow** | The true mathematical result cannot fit in the available bits — the stored value is wrong. |

**Important distinction:** carry-out does **not** always mean overflow. In two’s complement, adding a positive and a negative number can produce a carry-out while the result is perfectly correct (the carry is simply discarded). Conversely, overflow can occur **without** a carry-out.

### 5.1 Unsigned Overflow: Result = Sum mod 2ⁿ

For **n-bit unsigned** integers:

$$
\text{range} = [0,\; 2^n - 1]
$$

If the true sum `S ≥ 2ⁿ`, overflow occurs. The stored result is:

$$
\boxed{\text{stored} = S \bmod 2^n}
$$

**Example (4-bit unsigned, range 0–15):**

```
   1001   (9)
 + 1000   (8)
 ------
 1 0001   → carry-out = 1, stored = 0001 = 1
```

True sum = 17, which exceeds 15. Stored result = `17 mod 16 = 1` ✅

### 5.2 Signed Overflow: Result = (S − min) mod 2ⁿ + min

For **n-bit signed two’s complement**:

$$
\text{range} = [\,-2^{n-1},\; 2^{n-1} - 1\,]
$$

If the true sum `S` falls outside this range, overflow occurs. The stored result is:

$$
\boxed{\text{stored} = (S - \text{min}) \bmod 2^n + \text{min}}
$$

where `min = −2ⁿ⁻¹`.

**Example 1 — 4-bit signed (range −8 … +7): 5 + 4**

True sum = 9 → overflow (9 > 7).

$$
\text{stored} = (9 - (-8)) \bmod 16 + (-8) = 17 \bmod 16 - 8 = 1 - 8 = -7
$$

Binary check:

```
  0101   (+5)
+ 0100   (+4)
------
  1001   → in 4-bit two's complement this is −7 ✅
```

**Example 2 — 4-bit signed: −6 + (−5)**

True sum = −11 → overflow (−11 < −8).

$$
\text{stored} = (-11 + 8) \bmod 16 - 8 = (-3) \bmod 16 - 8 = 13 - 8 = 5
$$

Binary:

```
  1010   (−6)
+ 1011   (−5)
------
 10101   → discard carry, stored = 0101 = +5 ✅
```

**Example 3 — 4-bit signed: 7 + 1**

True sum = 8 → overflow (8 > 7).

$$
\text{stored} = (8 + 8) \bmod 16 - 8 = 16 \bmod 16 - 8 = -8
$$

Binary: `0111 + 0001 = 1000` = **−8** in 4-bit two’s complement ✅

**Example 4 — 4-bit signed: −8 + (−1)**

True sum = −9 → overflow.

$$
\text{stored} = (-9 + 8) \bmod 16 - 8 = (-1) \bmod 16 - 8 = 15 - 8 = 7
$$

Binary: `1000 + 1111 = 10111` → stored `0111` = **+7** ✅

### 5.3 Detecting Signed Overflow in Hardware

For two’s complement addition, overflow occurs **if and only if**:

$$
\text{overflow} = (\text{carry into MSB}) \oplus (\text{carry out of MSB})
$$

Equivalently: **adding two numbers of the same sign produces a result of the opposite sign** ⇒ overflow.

---

## 6. Integer Arithmetic at the Bit Level

### 6.1 Addition — Vertical Examples

**Base 10 (familiar reference):**

```
   ¹ ¹
   3 4 8 2
 + 1 2 3 4
 -----------
   4 7 1 6
```

**Base 2, unsigned:**

```
  carry: ¹ ¹ ¹ ¹
          1 1 0 1   (13)
        + 1 0 1 1   (11)
        -----------
        1 1 0 0 0   (24)
```

**Base 2, two’s complement (signed):**

```
  carry: ¹ ¹ ¹ ¹ ¹
          0 0 1 1   (+3)
        + 1 1 1 0   (−2)
        -----------
        1 0 0 0 1   → discard carry-out → 0001 = +1 ✅
```

**Base 6:** same digits as `4205 + 1234`, but carries occur at 6:

```
   ¹
   4 2 0 5
 + 1 2 3 4
 -----------
   5 4 4 3
```

Check: `5+4 = 9 = 1·6 + 3` → write `3`, carry `1`; `0+3+1 = 4`; `2+2 = 4`; `4+1 = 5`.

**Base 8:** same digits, carries at 8:

```
   ¹
   4 2 0 5
 + 1 2 3 4
 -----------
   5 4 4 1
```

Check: `5+4 = 9 = 1·8 + 1` → write `1`, carry `1`; `0+3+1 = 4`; `2+2 = 4`; `4+1 = 5`.

> 🔍 **Notice:** The identical digit pattern gives `5443` in base 6 but `5441` in base 8 — because the carry threshold differs. This is the whole essence of base arithmetic.

**Base 16:**

```
   ¹
   A 3 E
 + 1 B 5
 -----------
   B F 3
```

Check: `E + 5 = 14 + 5 = 19 = 1·16 + 3` → write `3`, carry `1`; `3 + B + 1 = 3 + 11 + 1 = 15 = F`; `A + 1 = B`.

### 6.2 Subtraction — Via Two’s Complement

Hardware does **not** have a separate subtractor. Subtraction is performed as `A − B = A + (−B)`:

1. Take the two’s complement of `B` (invert all bits, add 1).
2. Add to `A` using the normal adder.
3. Discard any final carry-out.

**Example — 8-bit: 53 − 22 = 31**

```
   00110101   (53)
 + 11101010   (−22 in two's complement)
 -----------
 1 00011111   → discard carry → 00011111 = 31 ✅
```

**Example — 8-bit: 38 − 60 = −22**

```
   00100110   (38)
 + 11000100   (−60)
 -----------
  11101010   = −22 ✅
```

### 6.3 Multiplication — Shift and Add

**Unsigned:** multiply by each bit of the multiplier; if the bit is `1`, add a shifted copy of the multiplicand; if `0`, add zero.

**Example — 13 × 11 = 143 in binary:**

```
        1 1 0 1     (13)
      × 1 0 1 1     (11)
      -----------
        1 1 0 1     (×1)
      1 1 0 1       (×1, shifted 1)
    0 0 0 0         (×0, shifted 2)
  1 1 0 1           (×1, shifted 3)
  -----------
1 0 0 0 1 1 1 1     = 143 ✅
```

**Algorithmic form:**

```
product = 0
for i = 0 to n-1:
    if multiplier[i] == 1:
        product += multiplicand << i
```

**Signed multiplication:**
- Compute `|A| × |B|` using the unsigned method.
- Set the sign of the result to `sign(A) XOR sign(B)`.
- Apply two’s complement if negative.
- (Advanced: **Booth’s algorithm** does this in one pass without separate sign handling.)

### 6.4 Division — Shift and Subtract (Restoring Division)

Unsigned division processes the dividend from MSB to LSB, maintaining a running remainder:

```
remainder = 0
for i = n-1 downto 0:
    remainder = (remainder << 1) | dividend[i]
    if remainder >= divisor:
        remainder -= divisor
        quotient[i] = 1
    else:
        quotient[i] = 0
```

**Example — 143 ÷ 13 (8-bit):**

Dividend `10001111`, divisor `00001101`.

| Step | bit | remainder | ≥ 13? | quotient bit |
|---|---|---|---|---|
| 1 | 1 | 1 | no | 0 |
| 2 | 0 | 2 | no | 0 |
| 3 | 0 | 4 | no | 0 |
| 4 | 0 | 8 | no | 0 |
| 5 | 1 | 17 → 4 | yes | 1 |
| 6 | 1 | 9 | no | 0 |
| 7 | 1 | 19 → 6 | yes | 1 |
| 8 | 1 | 13 → 0 | yes | 1 |

Quotient bits: `0000 1011` = **11**, remainder **0** ✅

**Signed division:** divide absolute values, then set the quotient sign by XOR of operand signs; the remainder takes the sign of the dividend (or follows language convention).

---

## 7. Floating-Point Numbers

### 7.1 Why Floating Point?

Integers cannot represent `3.14` or `0.001`. Fixed-point formats (e.g. always 4 fractional bits) waste range on very large or very small values. **Floating point** solves this by storing the number in **scientific notation in base 2**:

$$
\text{value} = (-1)^{s} \times 1.m \times 2^{E}
$$

- `s` — sign bit
- `m` — mantissa (fractional bits after the implicit leading 1)
- `E` — exponent, stored with a **bias** so it can be negative without a sign bit

### 7.2 The Three Fields

| Field | Purpose |
|---|---|
| **Sign** (1 bit) | 0 = positive, 1 = negative |
| **Exponent** (e bits) | Stores `E + bias`; bias = `2^(e−1) − 1` |
| **Mantissa / Fraction** (m bits) | Stores the fractional part; the leading `1` is implicit in normalized numbers |

### 7.3 A Concrete 8-Bit Floating-Point Format

For teaching, use a simplified layout:

```
 ┌─┬─────┬───────┐
 │S│ E E E│M M M M│
 └─┴─────┴───────┘
  1   3      4     bits
```

- **Sign:** 1 bit
- **Exponent:** 3 bits, **bias = 3** → actual exponent `E = e − 3`, range `−3 … +4`
- **Mantissa:** 4 bits, representing `1.M`

$$
\text{value} = (-1)^s \times 1.M \times 2^{(e-3)}
$$

**Encoding examples:**

| Number | Binary form | s | e (biased) | M | 8-bit storage |
|---|---|---|---|---|---|
| `6.5` | `110.1 = 1.101 × 2²` | 0 | `2+3 = 5 = 101` | `1010` | `0 101 1010` |
| `−0.75` | `−0.11 = −1.1 × 2⁻¹` | 1 | `−1+3 = 2 = 010` | `1000` | `1 010 1000` |
| `1.0` | `1.0 × 2⁰` | 0 | `0+3 = 3 = 011` | `0000` | `0 011 0000` |
| `0` | special case | 0 | `000` | `0000` | `0 000 0000` |

**Decoding example:** `0 101 1010`

- s = 0 → positive
- e = `101` = 5 → E = `5 − 3 = 2`
- M = `1010` → significand = `1.1010`
- value = `+1.1010 × 2² = 110.10 = 6.5` ✅

### 7.4 IEEE 754 (Real-World Format)

The industry standard generalizes the same layout:

| Format | Total bits | Sign | Exponent | Mantissa | Bias |
|---|---|---|---|---|---|
| **Single precision** (float) | 32 | 1 | 8 | 23 | 127 |
| **Double precision** (double) | 64 | 1 | 11 | 52 | 1023 |

For single precision:

$$
\text{value} = (-1)^s \times 1.M \times 2^{(e-127)}
$$

Special exponent values:

| Exponent field | Meaning |
|---|---|
| all zeros | Zero (if M = 0) or **subnormal** (no implicit 1) |
| all ones | Infinity (if M = 0) or **NaN** (if M ≠ 0) |
| otherwise | Normalized number |

---

## 8. Floating-Point Arithmetic

### 8.1 Addition and Subtraction

1. **Align exponents** — shift the mantissa of the smaller-exponent operand right until the exponents match (this can lose low-order bits → rounding).
2. **Add or subtract mantissas.**
3. **Normalize** — shift the result so exactly one `1` sits before the binary point; adjust the exponent.
4. **Round** to the available mantissa width.
5. **Re-check for overflow/underflow** of the exponent.

**Example in the 8-bit format: 1.5 + 0.25**

```
1.5   = 1.1000 × 2⁰     →  0 011 1000
0.25  = 1.0000 × 2⁻²    →  0 001 0000

Align: shift 0.25's mantissa right by 2 →
        0.0100 × 2⁰

Add:    1.1000
      + 0.0100
      ---------
        1.1100 × 2⁰   =  1.75  ✅
```

### 8.2 Multiplication

1. **Multiply the significands** (including the implicit 1s): `1.M₁ × 1.M₂`.
2. **Add the exponents:** `E = E₁ + E₂`.
3. **Normalize** (the product of two normalized numbers lies in `[1, 4)`, so at most one shift is needed).
4. **Apply the sign:** `s = s₁ XOR s₂`.
5. **Round** and check exponent bounds.

**Example: 1.5 × 0.25 = 0.375**

```
1.1 × 1.0 = 1.10
E = 0 + (−2) = −2
result = 1.10 × 2⁻² = 0.0110 = 0.375 ✅
```

### 8.3 Division

1. **Divide the significands:** `1.M₁ ÷ 1.M₂` (result lies in `(0.5, 2)`).
2. **Subtract the exponents:** `E = E₁ − E₂`.
3. **Normalize** the quotient.
4. **Sign:** `s = s₁ XOR s₂`.
5. **Round** and check bounds.

**Example: 1.5 ÷ 0.25 = 6**

```
1.1 ÷ 1.0 = 1.1
E = 0 − (−2) = 2
result = 1.1 × 2² = 110 = 6 ✅
```

### 8.4 Why Floating-Point Results Are “Inexact”

- The mantissa has finite width → most decimals cannot be represented exactly (`0.1` in binary is a repeating fraction).
- Every alignment shift and normalization shift can drop bits → **rounding error**.
- Consequences: `0.1 + 0.2 ≠ 0.3` in IEEE 754, and comparisons of floats require a tolerance.

---

## 9. Summary Cheat Sheet

### Base conversion

| From → To | Method |
|---|---|
| Base *b* → 10 | Sum of `digit × b^position` |
| 10 → base *b* | Repeated division; read remainders **bottom-up** |
| Binary ↔ Octal | Group/expand **3 bits** |
| Binary ↔ Hex | Group/expand **4 bits** |
| Unrelated bases | Go through base 10 |

### Integer representation

| Scheme | Range (n bits) | Zero count | Add/Sub circuit |
|---|---|---|---|
| Unsigned | `0 … 2ⁿ−1` | 1 | one adder |
| Sign-magnitude | `−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)` | 2 | separate |
| One’s complement | `−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)` | 2 | one adder |
| **Two’s complement** | `−2ⁿ⁻¹ … +2ⁿ⁻¹−1` | **1** | **one adder** ✅ |

### Overflow rules

| Type | Range | Stored result on overflow |
|---|---|---|
| **Unsigned** | `0 … 2ⁿ−1` | `S mod 2ⁿ` |
| **Signed (2’s comp.)** | `−2ⁿ⁻¹ … 2ⁿ⁻¹−1` | `(S − min) mod 2ⁿ + min`, with `min = −2ⁿ⁻¹` |

### Arithmetic at a glance

| Operation | Integers | Floating point |
|---|---|---|
| Add | Ripple-carry adder; discard final carry | Align → add → normalize → round |
| Subtract | Add two’s complement of subtrahend | Align → subtract → normalize → round |
| Multiply | Shift-and-add (or Booth) | Multiply significands, add exponents |
| Divide | Restoring shift-and-subtract | Divide significands, subtract exponents |

### Floating-point fields

| Format | S | E | M | Bias | Value |
|---|---|---|---|---|---|
| 8-bit (teaching) | 1 | 3 | 4 | 3 | `(−1)^s × 1.M × 2^(e−3)` |
| IEEE 754 single | 1 | 8 | 23 | 127 | `(−1)^s × 1.M × 2^(e−127)` |
| IEEE 754 double | 1 | 11 | 52 | 1023 | `(−1)^s × 1.M × 2^(e−1023)` |

---

> ✅ **The big picture:** Every number in a computer is ultimately a pattern of bits. Bases are just different *human-facing* ways of reading the same pattern. Two’s complement makes subtraction free (it reuses the adder). Floating point trades exactness for enormous dynamic range. And overflow is not a bug — it is a precisely defined wraparound behavior that every programmer must understand.