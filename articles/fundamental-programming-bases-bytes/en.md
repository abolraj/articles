---
title: A Complete Guide to Number Systems, Integer and Floating-Point Representation, and Bit-Level Arithmetic
date: 2026-11-21
excerpt: Number systems, binary arithmetic, two's complement, overflow and carry-out, floating-point numbers
---

# How Computers Represent and Process Numbers

### A complete guide to number systems, integer and floating-point representation, and bit-level arithmetic

---

## 1. Introduction: Two Main Kinds of Information

Everything a computer stores falls into one of two broad categories:

| Category | Examples | How it is stored |
|---|---|---|
| **Character (text) data** | `A B ... Z`, `$ # @ !` | Encoded as numbers (ASCII, Unicode) |
| **Numeric data** | `42`, `-7`, `3.14` | Stored directly in binary |

Numeric data itself splits into two families:

- **Integers** — whole numbers, positive or negative (`0`, `17`, `-203`)
- **Floating-point numbers** — numbers with a fractional part (`3.14`, `-0.001`, `6.02 × 10²³`)

Because digital hardware has only two stable states (off/on, low/high voltage), **computers use base 2 (binary) for all internal representations**. This article explains how that representation works and how arithmetic is actually carried out on bits.

---

## 2. Number Systems (Bases)

### 2.1 Positional notation in base 10

In everyday mathematics, every number is interpreted using **positional weights** that are powers of 10:

$$
N = (a_{n-1}a_{n-2}\dots a_1a_0)_{10}
= a_{n-1} \times 10^{n-1} + \dots + a_2 \times 10^2 + a_1 \times 10^1 + a_0 \times 10^0
$$

**Example:**

$$
(3482)_{10} = 3\times10^3 + 4\times10^2 + 8\times10^1 + 2\times10^0
$$

Base 10 needs **10 digits**: `0` through `9`.

### 2.2 General base *b*

The same positional idea works for any base *b*:

$$
N = (a_{n-1}\dots a_1a_0)_b
= a_{n-1} \times b^{n-1} + \dots + a_1 \times b^1 + a_0 \times b^0
$$

In base *b* you need exactly **b digits**: `0` through `b − 1`.

**Example — base 6:** the valid digits are `0 1 2 3 4 5`.

- `(341)₆` is valid ✅
- `(592)₆` is invalid ❌ (the digit 9 does not exist in base 6)

### 2.3 Common bases at a glance

| Base | Name | Digits used | Typical use |
|---|---|---|---|
| 2 | Binary | `0 1` | Hardware, all internal storage |
| 8 | Octal | `0–7` | Compact view of binary |
| 10 | Decimal | `0–9` | Human arithmetic |
| 16 | Hexadecimal | `0–9 A–F` | Memory addresses, colors, debugging |

---

## 3. Converting Between Bases

There are three basic techniques. Choose the one that fits the relationship between the source and target bases.

### 3.1 From base *b* to base 10: expand with positional weights

Multiply each digit by its positional weight and add the results. Write the terms **from the highest power down to the lowest**: the leftmost digit starts with the largest power, and the rightmost digit ends with power 0. For example, `(134)₅ = 1×5^2 + 3×5^1 + 4×5^0 = 25 + 15 + 4 = 44`.

**Example:** convert `(4205)₆` to decimal:

$$
(4205)_6 = 4\times6^3 + 2\times6^2 + 0\times6^1 + 5\times6^0
= 864 + 72 + 0 + 5 = (941)_{10}
$$

**Example:** convert `(11001001)₂` to decimal:

$$
\begin{aligned}
(11001001)_2 &= 1\cdot2^7 + 1\cdot2^6 + 0\cdot2^5 + 0\cdot2^4 + 1\cdot2^3 + 0\cdot2^2 + 0\cdot2^1 + 1\cdot2^0 \\
&= 128 + 64 + 0 + 0 + 8 + 0 + 0 + 1 = (201)_{10}
\end{aligned}
$$

### 3.2 From base 10 to base *b*: repeated division

Repeatedly divide the number by *b* and record the remainder each time. **Read the remainders from bottom to top.**

**Example:** convert `(941)₁₀` to base 6:

```text
941 ÷ 6 = 156  remainder 5
156 ÷ 6 =  26  remainder 0
 26 ÷ 6 =   4  remainder 2
  4 ÷ 6 =   0  remainder 4
```

Reading the remainders from bottom to top gives `4 2 0 5`, so **(941)₁₀ = (4205)₆** ✅

**Example:** convert `(486)₁₀` to binary:

```text
486 ÷ 2 = 243  remainder 0
243 ÷ 2 = 121  remainder 1
121 ÷ 2 =  60  remainder 1
 60 ÷ 2 =  30  remainder 0
 30 ÷ 2 =  15  remainder 0
 15 ÷ 2 =   7  remainder 1
  7 ÷ 2 =   3  remainder 1
  3 ÷ 2 =   1  remainder 1
  1 ÷ 2 =   0  remainder 1
```

Reading from bottom to top: **(486)₁₀ = (111100110)₂** ✅

> 🔑 **Key idea:** dividing by *b* peels off the least significant digit first. That is why the answer is read in reverse.

### 3.3 Bases where one is a power of the other: group or expand digits

This is the fastest shortcut. If one base is a power of the other, that is, B = b<sup>k</sup>, then:

- **One digit in base B equals k digits in base b.**
- **Going to the larger base:** group every *k* digits into one digit.
- **Going to the smaller base:** expand each digit into *k* digits.

| Conversion | k | Grouping |
|---|---|---|
| Binary ↔ octal | 3 | 3 bits = 1 octal digit |
| Binary ↔ hexadecimal | 4 | 4 bits = 1 hex digit |

**Binary to octal** (group 3 bits from the right, pad the left with zeros):

```text
(10 101 110)₂  →  010 | 101 | 110  →  2 5 6  →  (256)₈
```

**Octal to binary** (expand each digit to 3 bits):

```text
(2 7 1)₈  →  010 111 001  →  (010111001)₂
```

**Binary to hexadecimal** (group 4 bits from the right):

```text
(110 1011 1001)₂  →  0110 | 1011 | 1001  →  6 B 9  →  (6B9)₁₆
```

**Hexadecimal to binary** (expand each digit to 4 bits):

```text
(A 3 E)₁₆  →  1010 0011 1110  →  (101000111110)₂
```

> 💡 **Why hex is popular:** an 8-bit byte is exactly 2 hex digits and a 16-bit word is exactly 4. Hex is compact, readable, and trivially convertible to binary.

### 3.4 Unrelated bases: go through base 10

If neither base is a power of the other (for example base 6 and base 8), first convert the number to base 10, then convert from base 10 to the target base.

**Example:** convert `(341)₆` to base 8.

1. To decimal: `3×6^2 + 4×6^1 + 1×6^0 = 108 + 24 + 1 = 133`
2. Repeated division by 8 (read the remainders from bottom to top):

```text
133 ÷ 8 = 16  remainder 5
 16 ÷ 8 =  2  remainder 0
  2 ÷ 8 =  0  remainder 2
```

**Result: (341)₆ = (205)₈** ✅

### 3.5 Converting the fractional part (needed for floating-point numbers)

**Fractional part from base 10 to binary:** repeatedly multiply the fraction by 2. Each time, the integer part of the product is one bit, and the remaining fraction carries on. Read the bits **from top to bottom**.

**Example:** convert `0.625` to binary:

```text
0.625 × 2 = 1.25  →  bit 1   (continue with 0.25)
0.25  × 2 = 0.5   →  bit 0
0.5   × 2 = 1.0   →  bit 1   (fraction = 0, stop)

0.625 = (0.101)₂
```

**Fractional part from binary to decimal:** the weights are negative powers of 2:

$$
(0.101)_2 = 1\times2^{-1} + 0\times2^{-2} + 1\times2^{-3} = 0.5 + 0.125 = 0.625
$$

So `6.5 = (110.1)₂`: the integer part is `6 = 110` and the fractional part is `0.5 = 0.1`.

> ⚠️ **Not every fraction terminates.** `0.1` is a repeating fraction in binary: `0.0001100110011…` (the pattern `0011` repeats). This is why `0.1` can never be stored exactly in a floating-point number (see section 8.4).

---

## 4. Representing Integers in Bits

### 4.1 Unsigned integers

With **n bits**, an unsigned integer can represent:

$$
\boxed{\text{range} = 0 \text{ to } 2^n - 1}
$$

| Bits | Range | Typical use |
|---|---|---|
| 8 | `0 … 255` | Byte, small counters |
| 16 | `0 … 65,535` | `unsigned short` |
| 32 | `0 … 4,294,967,295` | `unsigned int` |
| 64 | `0 … 1.8 × 10¹⁹` | `unsigned long long` |

**Example:** 1 byte = 8 bits, so the maximum value is `2⁸ − 1 = 255`.

But unsigned numbers cannot represent negative values. Three schemes were developed to handle negative numbers.

### 4.2 Sign-Magnitude

- **The most significant bit (MSB, the leftmost bit) is the sign bit:** `0` means positive and `1` means negative.
- The remaining *n − 1* bits hold the magnitude.

**8-bit example:**

```text
0 1010011  =  +83
1 1010011  =  −83
```

**Range with 8 bits:** −127 … +127

**Problems:**

1. **Two zeros:** `00000000` (+0) and `10000000` (−0) both exist.
2. **Addition and subtraction need separate circuits** (the signs must be examined separately).

### 4.3 One's Complement

- Positive numbers are stored normally.
- To store a negative number: write the magnitude, then **flip all the bits** (`0→1` and `1→0`).

**Example: representing −83 in 8 bits**

```text
+83  =  01010011
flip →  10101100  =  −83
```

**Range with 8 bits:** −127 … +127 (the sign bit of positive numbers is always `0`).

**Problems:**

1. **Still two zeros:** `00000000` (+0) and `11111111` (−0).
2. Addition works with a single circuit, but **the carry-out must be added back into the least significant bit** (*end-around carry*):

```text
  00000101   (+5)
+ 11111100   (−3)
----------
1 00000001   → carry-out = 1
  00000001 + 1 (end-around carry) = 00000010 = +2 ✓
```

### 4.4 Two's Complement ⭐ (today's standard)

- Positive numbers are stored normally.
- To store a negative number: **take the one's complement, then add 1.**

**Encoding −90 in 8 bits:**

```text
  +90  =  01011010
  flip →  10100101   (one's complement)
  + 1  →  10100110   (two's complement)  =  −90
```

**The weighted view (a second way to read it):** in two's complement, the sign bit has weight −2<sup>n−1</sup> and the other bits have their usual weights:

$$
(10100110)_2 = -1\times2^7 + 0 + 1\times2^5 + 0 + 0 + 1\times2^2 + 1\times2^1 + 0 = -128 + 32 + 4 + 2 = -90
$$

**Range with n bits:**

$$
\boxed{-2^{n-1} \text{ to } 2^{n-1} - 1}
$$

| Bits | Signed range (two's complement) |
|---|---|
| 8 | `−128 … +127` |
| 16 | `−32,768 … +32,767` |
| 32 | `−2,147,483,648 … +2,147,483,647` |
| 64 | `−2⁶³ … +2⁶³−1` |

> ⚠️ **The range is asymmetric:** `−128` has no positive counterpart (`+128` does not fit in 8 bits). As a result, negating the smallest value overflows: the two's complement of `10000000` is `10000000` again.

**Why two's complement wins:**

1. **It has only one zero** (`00000000`).
2. **Subtraction becomes addition:** $a - b = a + (-b)$, so a single adder circuit handles both addition and subtraction.
3. **The same adder works for unsigned and signed numbers**; only the interpretation of the result differs (see section 9).

**Decoding two's complement:**

| Sign bit (MSB) | Meaning | Procedure |
|---|---|---|
| `0` | Positive | Read the bits as ordinary binary |
| `1` | Negative | Flip all bits and add 1 to get the magnitude; then attach a minus sign |

**Example:** decode `10100110` (8-bit):

```text
flip → 01011001
+1   → 01011010 = 90
⇒ value = −90
```

**Sign extension:** to convert a signed number to more bits, **replicate the sign bit on the left**; the value does not change:

```text
+5  (4-bit) 0101      →  (8-bit) 0000 0101
−3  (4-bit) 1101      →  (8-bit) 1111 1101
```

Worked subtraction examples with two's complement appear in section 6.2.

---

## 5. Carry, Carry-Out, and Overflow

These three terms are often confused. They are related, but they are **not the same thing**.

| Term | Meaning |
|---|---|
| **Carry** | A `1` passed from one column to the next higher column during addition. |
| **Carry-out** | The carry that leaves the **most significant bit** of the word. |
| **Overflow** | The true mathematical result does not fit in the available bits; that is, the stored value is wrong. |

**Important distinction:** for **unsigned** numbers, carry-out is the sign of overflow. For **signed** numbers the two are different: an addition can produce a carry-out while the result is perfectly correct, and conversely, overflow can occur **without** a carry-out. The details and the exact detection rule are in section 9.

### 5.1 Unsigned overflow: result = sum mod 2ⁿ

For **n-bit unsigned** integers:

$$
\text{range} = [0,\; 2^n - 1]
$$

If the true sum is `S ≥ 2ⁿ`, overflow has occurred. The stored value is:

$$
\boxed{\text{stored} = S \bmod 2^n}
$$

**Example (4-bit unsigned, range 0 … 15):**

```text
   1001   (9)
 + 1000   (8)
 ------
 1 0001   → carry-out = 1, stored = 0001 = 1
```

The true sum is 17, which exceeds 15. The stored value is `17 mod 16 = 1` ✅

### 5.2 Signed overflow: result = (S − min) mod 2ⁿ + min

For **n-bit signed two's complement** integers:

$$
\text{range} = [\,-2^{n-1},\; 2^{n-1} - 1\,]
$$

If the true sum `S` is outside this range, overflow has occurred. The stored value is:

$$
\boxed{\text{stored} = (S - \text{min}) \bmod 2^n + \text{min}}
$$

where `min = −2ⁿ⁻¹`.

**Example 1 — 4-bit signed (range −8 … +7): 5 + 4**

The true sum is 9, so overflow occurred (9 > 7).

$$
\text{stored} = (9 - (-8)) \bmod 16 + (-8) = 17 \bmod 16 - 8 = 1 - 8 = -7
$$

Binary check:

```text
  0101   (+5)
+ 0100   (+4)
------
  1001   → in 4-bit two's complement this is −7 ✓
```

**Example 2 — 4-bit signed: −6 + (−5)**

The true sum is −11, so overflow occurred (−11 < −8).

$$
\text{stored} = (-11 + 8) \bmod 16 - 8 = (-3) \bmod 16 - 8 = 13 - 8 = 5
$$

Binary:

```text
  1010   (−6)
+ 1011   (−5)
------
 10101   → discard carry-out, stored = 0101 = +5 ✓
```

**Example 3 — 4-bit signed: 7 + 1**

The true sum is 8, so overflow occurred (8 > 7).

$$
\text{stored} = (8 + 8) \bmod 16 - 8 = 16 \bmod 16 - 8 = -8
$$

Binary: `0111 + 0001 = 1000`, which is **−8** in 4-bit two's complement ✅

**Example 4 — 4-bit signed: −8 + (−1)**

The true sum is −9, so overflow occurred.

$$
\text{stored} = (-9 + 8) \bmod 16 - 8 = (-1) \bmod 16 - 8 = 15 - 8 = 7
$$

Binary: `1000 + 1111 = 1 0111`; the stored value `0111` is **+7** ✅

> The same examples are revisited in section 9 with "carry into MSB" and "carry out of MSB" columns, and the hardware detection rule is derived from them.

---

## 6. Integer Arithmetic at the Bit Level

### 6.1 Addition — vertical examples

In the examples below, the `carry` row shows each carry above the column it **enters**.

**Base 10 (the familiar reference):** `3482 + 1234`

```text
carry:   1
         3 4 8 2
       + 1 2 3 4
       ---------
         4 7 1 6
```

There is only one carry: `8 + 3 = 11`, so write 1 and carry 1 into the hundreds column.

**Base 2, unsigned:**

```text
carry:  1 1 1 1
          1 1 0 1   (13)
        + 1 0 1 1   (11)
        ---------
        1 1 0 0 0   (24)
```

**Base 2, two's complement (signed):**

```text
carry:  1 1 1
          0 0 1 1   (+3)
        + 1 1 1 0   (−2)
        ---------
        1 0 0 0 1   → discard carry-out → 0001 = +1 ✓
```

**Base 6:** the same digits `4205 + 1234`, but carries happen at 6:

```text
carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 3
```

Check: `5 + 4 = 9 = 1·6 + 3`, so write 3 and carry 1. Then `0 + 3 + 1 = 4`, `2 + 2 = 4`, and `4 + 1 = 5`.

**Base 8:** the same digits, with carries at 8:

```text
carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 1
```

Check: `5 + 4 = 9 = 1·8 + 1`, so write 1 and carry 1. The other columns work as above.

> 🔍 **Notice:** the same digit pattern gives `5443` in base 6 and `5441` in base 8, because the carry threshold differs. That is the essence of arithmetic in different bases.

**Base 16:** `A3E + 1B5`

```text
carry:        1
            A 3 E
        +   1 B 5
          -------
            B F 3
```

Check: `E + 5 = 14 + 5 = 19 = 1·16 + 3`; write 3 and carry 1. Then `3 + B + 1 = 3 + 11 + 1 = 15 = F` and `A + 1 = B`.

### 6.2 Subtraction — via two's complement

The hardware has **no separate circuit** for subtraction. Subtraction is done as $A - B = A + (-B)$:

1. Take the two's complement of `B` (flip all bits and add 1).
2. Add it to `A` using the ordinary adder.
3. Discard the final carry-out.

**Example — 8-bit: 53 − 22 = 31**

```text
   00110101   (53)
 + 11101010   (−22 in two's complement)
 ----------
 1 00011111   → carry-out = 1 (discarded) → 00011111 = 31 ✓
```

**Example — 8-bit: 38 − 60 = −22**

```text
   00100110   (38)
 + 11000100   (−60)
 ----------
   11101010   → carry-out = 0 → negative result
```

The result `11101010` is negative; flip + 1 gives `00010110 = 22`, so the value is **−22** ✅

> 💡 **Note:** if we treat the operands as unsigned, then in the subtraction $A - B = A + \sim B + 1$ a carry-out of 1 means "no borrow occurred" (`A ≥ B`, the first example) and a carry-out of 0 means "a borrow occurred" (`A < B`, the second example). That is why, on some architectures (such as x86), the borrow flag is the inverse of the carry-out.

### 6.3 Multiplication — shift and add

**Unsigned:** examine each bit of the multiplier; if the bit is `1`, add a shifted copy of the multiplicand; if it is `0`, add zero.

**Example — 13 × 11 = 143 in binary:**

```text
    1101      (13)
  × 1011      (11)
--------
    1101      (bit 0 = 1 → 1101, shift 0)
   11010      (bit 1 = 1 → 1101, shift 1)
  000000      (bit 2 = 0 → 0,    shift 2)
 1101000      (bit 3 = 1 → 1101, shift 3)
--------
10001111      = 143 ✓
```

**Algorithmic form:**

```text
product = 0
for i = 0 to n-1:
    if multiplier[i] == 1:
        product += multiplicand << i
```

**Signed multiplication:**

- Compute `|A| × |B|` using the unsigned method.
- Set the sign of the result to `sign(A) XOR sign(B)`.
- If the result is negative, take its two's complement.
- (Advanced: **Booth's algorithm** does the same thing without handling the sign separately.)

> ⚠️ The product of two n-bit numbers needs up to **2n bits**. If the result is stored in n bits, overflow may occur.

### 6.4 Division — shift and subtract (restoring division)

Unsigned division processes the dividend from MSB to LSB while maintaining a running remainder:

```text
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

The dividend is `10001111` and the divisor is `00001101`.

| Step | Input bit | Remainder after shift | ≥ 13? | Final remainder | Quotient bit |
|---|---|---|---|---|---|
| 1 | 1 | 1 | No | 1 | 0 |
| 2 | 0 | 2 | No | 2 | 0 |
| 3 | 0 | 4 | No | 4 | 0 |
| 4 | 0 | 8 | No | 8 | 0 |
| 5 | 1 | 17 | Yes | 4 | 1 |
| 6 | 1 | 9 | No | 9 | 0 |
| 7 | 1 | 19 | Yes | 6 | 1 |
| 8 | 1 | 13 | Yes | 0 | 1 |

The quotient bits are `0000 1011`, which is **11**, and the remainder is **0** ✅

**Signed division:** divide the magnitudes; the quotient's sign is the XOR of the operand signs, and the remainder takes the sign of the dividend (or follows the language's convention).

> ⚠️ The only overflow case in signed division is `−2ⁿ⁻¹ ÷ (−1)` (for example `−128 ÷ −1 = +128`, which does not fit in 8 bits). Division by zero is undefined.

---

## 7. Floating-Point Numbers

### 7.1 Why floating point?

Integers cannot represent `3.14` or `0.001`. Fixed-point formats (for example, always 4 fractional bits) waste range for very large or very small values. **Floating point** solves this by storing a number as **scientific notation in base 2**:

$$
\text{value} = (-1)^{s} \times 1.m \times 2^{E}
$$

- `s` — the sign bit
- `m` — the mantissa (the fraction bits after the implicit 1)
- `E` — the exponent, stored with a **bias** so that it can be negative without a separate sign bit

### 7.2 The three fields

| Field | Purpose |
|---|---|
| **Sign** (1 bit) | 0 means positive, 1 means negative |
| **Exponent** (e bits) | Stores `E + bias`; bias = `2^(e−1) − 1` |
| **Mantissa / fraction** (m bits) | Stores the fractional part; the leading `1` is implicit in normal numbers |

> ℹ️ Unlike two's complement, floating point stores the sign in **sign-magnitude** form: the sign bit is independent of the other bits. As a result, floating point has both `+0` and `−0`.

### 7.3 A concrete 8-bit teaching format

For teaching, we use a simplified layout that follows the same rules as IEEE:

```text
┌───┬───────┬─────────┐
│ S │ E E E │ M M M M │
└───┴───────┴─────────┘
  1      3        4      (bits)
```

- **Sign:** 1 bit
- **Exponent:** 3 bits, **bias = 3** → the true exponent is `E = e − 3`
- **Mantissa:** 4 bits representing `1.M`

$$
\text{value} = (-1)^s \times 1.M \times 2^{(e-3)}
$$

As in IEEE, two exponent patterns are reserved:

| Exponent (e) | Mantissa (M) | Meaning |
|---|---|---|
| `000` | `0000` | ±0 |
| `000` | nonzero | **Subnormal:** `(−1)^s × 0.M × 2⁻²` |
| `001 … 110` | any | Normal: `(−1)^s × 1.M × 2^(e−3)` |
| `111` | `0000` | ±∞ |
| `111` | nonzero | `NaN` (not a number) |

So the true exponent of normal numbers lies between `−2` and `+3`. The largest normal number is `0 110 1111 = 1.1111 × 2³ = 15.5`, and the smallest positive normal number is `0 001 0000 = 1.0 × 2⁻² = 0.25`. The smallest positive subnormal number is `0 000 0001 = 2⁻⁶ = 0.015625`.

**Encoding examples:**

| Number | Binary form | s | e (biased) | M | 8-bit storage |
|---|---|---|---|---|---|
| `6.5` | `110.1 = 1.101 × 2²` | 0 | `2+3 = 5 = 101` | `1010` | `0 101 1010` |
| `−0.75` | `−0.11 = −1.1 × 2⁻¹` | 1 | `−1+3 = 2 = 010` | `1000` | `1 010 1000` |
| `1.0` | `1.0 × 2⁰` | 0 | `0+3 = 3 = 011` | `0000` | `0 011 0000` |
| `0` | Special case | 0 | `000` | `0000` | `0 000 0000` |

**Decoding example:** `0 101 1010`

- `s = 0` means positive
- `e = 101 = 5`, so `E = 5 − 3 = 2`
- `M = 1010`, so the mantissa is `1.1010`
- Value = `+1.1010 × 2² = 110.10 = 6.5` ✅

### 7.4 The IEEE 754 standard (the real-world format)

The industry standard generalizes the same layout:

| Format | Total bits | Sign | Exponent | Mantissa | Bias |
|---|---|---|---|---|---|
| **Single precision** (`float`) | 32 | 1 | 8 | 23 | 127 |
| **Double precision** (`double`) | 64 | 1 | 11 | 52 | 1023 |

For single precision:

$$
\text{value} = (-1)^s \times 1.M \times 2^{(e-127)}
$$

Special exponent field values:

| Exponent field | Meaning |
|---|---|
| All zeros | Zero (if `M = 0`) or **subnormal** (if `M ≠ 0`; no implicit 1, and exponent `1 − bias`) |
| All ones | Infinity (if `M = 0`) or **NaN** (if `M ≠ 0`) |
| Otherwise | Normal number |

---

## 8. Floating-Point Arithmetic

### 8.1 Addition and subtraction

1. **Align the exponents:** shift the mantissa of the operand with the smaller exponent to the right until the exponents match (this can discard low-order bits and cause rounding).
2. **Add or subtract the mantissas** (depending on the signs; details in section 9.3).
3. **Normalize:** shift the result so that exactly one `1` precedes the binary point, and adjust the exponent.
4. **Round** to the available mantissa width.
5. **Re-check the exponent** for overflow/underflow.

**Example in the 8-bit format: 1.5 + 0.25**

```text
1.5   = 1.1000 × 2⁰     →  0 011 1000
0.25  = 1.0000 × 2⁻²    →  0 001 0000

align: shift mantissa of 0.25 right by 2 →
        0.0100 × 2⁰

add:    1.1000
      + 0.0100
      ---------
        1.1100 × 2⁰   =  1.75 ✓
```

### 8.2 Multiplication

1. **Multiply the mantissas** (including the implicit 1s): `1.M₁ × 1.M₂`.
2. **Add the exponents:** `E = E₁ + E₂` (if working with biased exponents: `e = e₁ + e₂ − bias`).
3. **Normalize** (the product of two normal numbers lies in `[1, 4)`, so at most one shift is needed).
4. **Apply the sign:** `s = s₁ XOR s₂`.
5. **Round** and check the exponent bounds.

**Example: 1.5 × 0.25 = 0.375**

```text
1.1 × 1.0 = 1.10
E = 0 + (−2) = −2
result = 1.10 × 2⁻² = 0.0110 = 0.375 ✓
```

### 8.3 Division

1. **Divide the mantissas:** `1.M₁ ÷ 1.M₂` (the result lies in `(0.5, 2)`).
2. **Subtract the exponents:** `E = E₁ − E₂` (with biased exponents: `e = e₁ − e₂ + bias`).
3. **Normalize the quotient.**
4. **Sign:** `s = s₁ XOR s₂`.
5. **Round** and check the bounds.

**Example: 1.5 ÷ 0.25 = 6**

```text
1.1 ÷ 1.0 = 1.1
E = 0 − (−2) = 2
result = 1.1 × 2² = 110 = 6 ✓
```

### 8.4 Why floating-point results are "inexact"

- The mantissa has a finite width, so most real numbers cannot be represented exactly (`0.1` is a repeating fraction in binary, see section 3.5).
- Every alignment and normalization shift can drop bits and introduce **rounding error**.
- The default rounding mode in IEEE 754 is *round to nearest, ties to even*. The hardware keeps a few extra bits (*guard*, *round*, and *sticky*) to do this.
- Consequence: in IEEE 754, `0.1 + 0.2 ≠ 0.3`, and floating-point comparisons should use a tolerance.

---

## 9. Overflow and Carry-Out in Signed Numbers (Integers and Floating Point)

### 9.1 Two interpretations of one bit pattern

The hardware adder **does not know** whether the operands are unsigned or signed; it simply adds the bits and produces two flags:

| Flag | Name | Meaning |
|---|---|---|
| `CF` | Carry flag (carry-out) | The carry out of the MSB; the sign of **unsigned** overflow |
| `OF` | Overflow flag | The result does not fit in the **signed** range |

The programmer (or compiler) decides which flag to check.

### 9.2 Signed integers (two's complement)

#### Rule 1 — the sign rule

For $A + B$:

- If the operands have **opposite signs**, overflow can **never** occur (the magnitude of the result does not exceed the larger operand's magnitude).
- If the operands have the **same sign** and the **sign of the result differs** (positive + positive = negative, or negative + negative = positive), **overflow has occurred**.

#### Rule 2 — the carry rule (hardware)

$$
\text{OF} = C_{in}(\text{MSB}) \oplus C_{out}(\text{MSB})
$$

That is, overflow means the carry **into** the MSB differs from the carry **out of** the MSB.

**Why does this rule work?** Consider the three cases for the MSB column:

- **Two positive numbers** (sign bits `0` and `0`): a carry-out can never occur. So if the carry-in is 1, the result's sign bit becomes 1 (positive + positive = "negative"), which is overflow.
- **Two negative numbers** (`1` and `1`): the carry-out is always 1. If the carry-in is 0, the result's sign bit becomes 0 (negative + negative = "positive"), which is overflow.
- **Opposite signs** (`0` and `1`): the carry-in and carry-out are always equal, so overflow is impossible.

#### Table of examples (4-bit, signed range −8 … +7 and unsigned range 0 … 15)

| # | Bits | Signed values | Stored result | C<sub>in</sub> to MSB | C<sub>out</sub> = CF | OF |
|---|---|---|---|---|---|---|
| 1 | `0101 + 0100` | `+5 + 4` | `1001` (−7 ❌) | 1 | 0 | **1** |
| 2 | `0011 + 0100` | `+3 + 4` | `0111` (+7 ✅) | 0 | 0 | 0 |
| 3 | `1010 + 1011` | `−6 + (−5)` | `0101` (+5 ❌) | 0 | 1 | **1** |
| 4 | `1101 + 1100` | `−3 + (−4)` | `1001` (−7 ✅) | 1 | 1 | 0 |
| 5 | `0011 + 1110` | `+3 + (−2)` | `0001` (+1 ✅) | 1 | 1 | 0 |
| 6 | `0101 + 1010` | `+5 + (−6)` | `1111` (−1 ✅) | 0 | 0 | 0 |

**Conclusions from the table:**

- Row 1: positive + positive → result with a negative sign → **overflow, with no carry-out** (CF = 0).
- Row 3: negative + negative → result with a positive sign → **overflow, with a carry-out** (CF = 1).
- Rows 4 and 5: **the carry-out is 1, but no signed overflow occurred**, and the result is completely correct. In signed addition, the carry-out must be ignored.
- Rows 5 and 6: operands of opposite signs never overflow.
- The same bits under an **unsigned interpretation**: row 4 is `13 + 12 = 25 > 15`, an unsigned overflow (CF = 1) but not a signed overflow. Row 1 is `5 + 4 = 9`, with no unsigned overflow (CF = 0) but a signed overflow. So **CF and OF are independent**.

#### Detecting overflow with bitwise operations (software)

```text
// r = a + b          (the sign bit of the expression below is the overflow flag)
overflow = ((a ^ r) & (b ^ r)) < 0      // both operands differ in sign from the result

// r = a - b
overflow = ((a ^ b) & (a ^ r)) < 0      // operands differ in sign AND result differs from a
```

**Subtraction example:** `7 − (−1) = 8` in 4 bits:

```text
  0111   (+7)
+ 0001   (−(−1) = +1, the two's complement of 1111)
------
  1000   → −8 ✗  (positive − negative should be positive) → overflow
```

**Overflow rule for subtraction:** $A - B$ overflows if and only if **A and B have opposite signs** and **the sign of the result differs from the sign of A**. For example, `−8 − 1` also overflows: `1000 + 1111 = 1 0111`, and the stored value is `0111 = +7`.

**Special cases of signed overflow:**

- Negating the smallest value: `−(−8) = −8` in 4 bits.
- The absolute value of the smallest value (`abs(INT_MIN)`).
- The division `INT_MIN ÷ (−1)`.
- Multiplication: when the upper half of the 2n-bit product is not the sign extension of the lower half.

### 9.3 Signed floating-point numbers

In floating point, the sign is stored **separately from the magnitude** (sign-magnitude). Therefore what happens in two's complement, "two positives are added and a negative result appears", **never happens in floating point**. The behavior is as follows:

**1) A carry-out from the mantissa is normal, not an error.** Adding two mantissas `1.x + 1.y` can give a result in `[2, 4)`; in that case the mantissa adder produces a carry-out. The fix is **normalization**: shift the mantissa right by one bit and increase the exponent by 1.

**2) Overflow occurs only when the result's exponent exceeds the maximum.** Instead of wrapping around, the result becomes **infinity**, and its **sign** is the sign of the result (the operands' sign in same-sign addition, `s₁ XOR s₂` in multiplication and division).

**3) Underflow:** if the result's exponent falls below the minimum, the result first becomes **subnormal** and finally **±0** (the sign is preserved).

**4) Adding operands of opposite signs** is really a subtraction of magnitudes: the smaller mantissa is subtracted from the larger, and the **sign of the result is the sign of the operand with the larger magnitude**. The result can become very small (near-total *cancellation*), and normalization shifts left, reducing the exponent. Overflow is impossible in this case.

**Examples in the 8-bit format** (maximum normal `0 110 1111 = 15.5`)

| Operation | Steps | Result |
|---|---|---|
| `15.5 + 15.5` | `1.1111 + 1.1111 = 11.1110` (mantissa carry-out); normalize to `1.1111 × 2⁴`; `E = 4 > 3` | **Overflow** → `+∞ = 0 111 0000` |
| `(−15.5) + (−15.5)` | Same steps; the negative sign is preserved | **Overflow** → `−∞ = 1 111 0000` |
| `8 × 8` | `E = 3 + 3 = 6 > 3` | **Overflow** → `+∞` |
| `(−8) × 8` | `s = 1 XOR 0 = 1`; `E = 6 > 3` | **Overflow** → `−∞` (the sign is preserved correctly) |
| `15.5 + (−15.5)` | Equal mantissas → subtraction → zero | `+0 = 0 000 0000` (no overflow) |
| `0.25 + (−1.5)` | Align: `0.0100`; `1.1000 − 0.0100 = 1.0100`; sign from the larger operand (1.5) | `−1.25 = 1 011 0100` (no overflow) |
| `0.25 × 0.25` | `E = −2 + (−2) = −4 < −2` → shift right → `0.0100 × 2⁻²` | **Underflow** → subnormal `0 000 0100 = 0.0625` |

**Overflow results depend on the rounding mode:** in the default mode (round to nearest) overflow produces `±∞`, but in modes such as "round toward zero" the result is `±` the largest finite number.

**IEEE 754 exception flags:**

| Exception | Condition | Default result |
|---|---|---|
| **Overflow** | The result's exponent exceeds the maximum | `±∞` |
| **Underflow** | The result is smaller than the smallest normal number and inexact | Subnormal or `±0` |
| **Inexact** | The result required rounding | The rounded value |
| **Divide by zero** | `x ÷ 0` (with `x ≠ 0`) | `±∞` (sign: XOR of the signs) |
| **Invalid** | `0 ÷ 0`, `∞ − ∞`, `√(−1)` | `NaN` |

### 9.4 Signed integers versus floating point

| Property | Signed integer (two's complement) | Floating point (IEEE 754) |
|---|---|---|
| Sign representation | Negative weight of the MSB | Separate sign bit |
| Carry-out | Meaningless for correctness | Mantissa carry → only normalization |
| Overflow condition | Same sign → opposite sign; or `Cin ⊕ Cout` | The result's exponent exceeds the maximum |
| Overflow result | **Wrap-around** with the wrong sign | `±∞` (correct sign) |
| Accidental sign change | **Yes** | **No** |
| Overflow with opposite signs | Impossible | Impossible |
| Underflow | None | Yes (subnormal, `±0`) |
| Zero | One zero | `+0` and `−0` |

### 9.5 Behavior in programming languages

- **C and C++:** **unsigned** integer overflow wraps around and is fully defined; but **signed** overflow is **undefined behavior**, and the compiler may assume it never happens. For safe checking, use functions such as `__builtin_add_overflow` (in GCC and Clang).
- **Java and Go:** signed integer overflow wraps around (two's complement) and is defined.
- **Rust:** in debug mode, overflow causes a panic; in release mode it wraps by default. The functions `checked_add` and `wrapping_add` make the behavior explicit.
- **Python:** integers have arbitrary precision and do not overflow.
- **Floating-point numbers** in most languages (including JavaScript) become `Infinity` on overflow.

---

## 10. Quick Summary

### Base conversion

| Conversion | Method |
|---|---|
| Base *b* to base 10 | Sum of `digit × b^position`, written from the highest power to the lowest |
| Base 10 to base *b* | Repeated division; read the remainders **from bottom to top** |
| Fractional part, base 10 to 2 | Repeated multiplication by 2; read the integer parts **from top to bottom** |
| Binary ↔ octal | Group/expand **3 bits** |
| Binary ↔ hexadecimal | Group/expand **4 bits** |
| Unrelated bases | Go through base 10 |

### Integer representation

| Scheme | Range (n bits) | Number of zeros | Add/subtract circuit |
|---|---|---|---|
| Unsigned | `0 … 2ⁿ−1` | 1 | One adder |
| Sign-magnitude | `−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)` | 2 | Separate |
| One's complement | `−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)` | 2 | Adder + end-around carry |
| **Two's complement** | `−2ⁿ⁻¹ … +2ⁿ⁻¹−1` | **1** | **One adder** ✅ |

### Overflow rules

| Type | Range | Overflow detection | Stored result |
|---|---|---|---|
| **Unsigned** | `0 … 2ⁿ−1` | `carry-out = 1` (in addition) | `S mod 2ⁿ` |
| **Signed (two's complement)** | `−2ⁿ⁻¹ … 2ⁿ⁻¹−1` | Same sign → opposite sign; or `Cin ⊕ Cout = 1` | `(S − min) mod 2ⁿ + min` with `min = −2ⁿ⁻¹` |
| **Floating point** | Exponent-based | Result exponent exceeds the maximum | `±∞` |

### Arithmetic at a glance

| Operation | Integers | Floating point |
|---|---|---|
| Addition | Ripple-carry adder; discard the final carry-out | Align → add → normalize → round |
| Subtraction | Add the two's complement of the subtrahend | Align → subtract → normalize → round |
| Multiplication | Shift and add (or Booth) | Multiply mantissas, add exponents |
| Division | Shift and subtract (restoring) | Divide mantissas, subtract exponents |

### Floating-point fields

| Format | S | E | M | Bias | Value |
|---|---|---|---|---|---|
| 8-bit (teaching) | 1 | 3 | 4 | 3 | `(−1)^s × 1.M × 2^(e−3)` |
| IEEE 754 single | 1 | 8 | 23 | 127 | `(−1)^s × 1.M × 2^(e−127)` |
| IEEE 754 double | 1 | 11 | 52 | 1023 | `(−1)^s × 1.M × 2^(e−1023)` |

---

> ✅ **The big picture:** every number in a computer is ultimately a pattern of bits, and number bases are just different *human* ways of reading the same pattern. Two's complement makes subtraction "free" because it reuses the same adder. Floating point trades precision for an enormous dynamic range. And integer overflow must be understood precisely: in hardware it is well-defined wrap-around behavior, but in a language like C, signed overflow is undefined behavior. For signed numbers, only the rule "same sign → opposite sign" (or `Cin ⊕ Cout`) reveals overflow, not the carry-out. In floating point, overflow ends in infinity, not wrap-around.