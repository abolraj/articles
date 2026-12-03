---
title: Complete Guide to Number Systems, Integer and Floating-Point Representation, and Bit-Level Arithmetic
date: 2026-11-21
excerpt: Number systems, binary arithmetic, two's complement, overflow and carry-out, floating-point numbers
---

# How Computers Represent and Process Numbers

### A Complete Guide to Number Systems, Integer and Floating-Point Representation, and Bit-Level Arithmetic

---

## 1. Introduction: Two Main Categories of Information

Everything a computer stores falls into one of the following two general categories:

| Category | Examples | Storage method |
|---|---|---|
| **Character (textual) information** | <code dir="ltr">A B ... Z</code>, <code dir="ltr">$ # @ !</code> | Encoded as numbers (<span dir="ltr">ASCII</span> and <span dir="ltr">Unicode</span>) |
| **Numeric information** | <code dir="ltr">42</code>, <code dir="ltr">-7</code>, <code dir="ltr">3.14</code> | Stored directly in binary |

Numeric information itself splits into two families:

- **Integers** — whole numbers, positive or negative (<code dir="ltr">0</code>, <code dir="ltr">17</code>, <code dir="ltr">-203</code>)
- **Floating-point numbers** — numbers with a fractional part (<code dir="ltr">3.14</code>, <code dir="ltr">-0.001</code>, <code dir="ltr">6.02 × 10²³</code>)

Because digital hardware has only two stable states (off/on, low/high voltage), **computers use base 2 (binary) for all internal representations**. This article explains how that representation works and how arithmetic is actually performed on bits.

---

## 2. Number Systems (Bases)

### 2.1 Positional Representation in Base 10

In everyday mathematics, every number is interpreted using **positional weights** that are powers of 10:

<div dir="ltr" align="left">

$$
N = (a_{n-1}a_{n-2}\dots a_1a_0)_{10}
= a_{n-1} \times 10^{n-1} + \dots + a_2 \times 10^2 + a_1 \times 10^1 + a_0 \times 10^0
$$

</div>

**Example:**

<div dir="ltr" align="left">

$$
(3482)_{10} = 3\times10^3 + 4\times10^2 + 8\times10^1 + 2\times10^0
$$

</div>

Base 10 needs **10 digits**: from <code dir="ltr">0</code> to <code dir="ltr">9</code>.

### 2.2 General Base *b*

The same positional idea works for any base *b*:

<div dir="ltr" align="left">

$$
N = (a_{n-1}\dots a_1a_0)_b
= a_{n-1} \times b^{n-1} + \dots + a_1 \times b^1 + a_0 \times b^0
$$

</div>

In base *b* you need exactly **b digits**: from <code dir="ltr">0</code> to <code dir="ltr">b − 1</code>.

**Example — base 6:** the allowed digits are <code dir="ltr">0 1 2 3 4 5</code>.

- <code dir="ltr">(341)₆</code> is valid ✅
- <code dir="ltr">(592)₆</code> is invalid ❌ (the digit 9 does not exist in base 6)

### 2.3 Common Bases at a Glance

| Base | Name | Digits used | Typical use |
|---|---|---|---|
| 2 | Binary (<span dir="ltr">Binary</span>) | <code dir="ltr">0 1</code> | Hardware, all internal storage |
| 8 | Octal (<span dir="ltr">Octal</span>) | <code dir="ltr">0–7</code> | Compact binary notation |
| 10 | Decimal (<span dir="ltr">Decimal</span>) | <code dir="ltr">0–9</code> | Human arithmetic |
| 16 | Hexadecimal (<span dir="ltr">Hex</span>) | <code dir="ltr">0–9 A–F</code> | Memory addresses, colors, debugging |

---

## 3. Converting Between Bases

There are three fundamental techniques. Choose the one that matches the relationship between the source and destination bases.

### 3.1 From base *b* to base 10: expansion with positional weights

Multiply each digit by its positional weight and sum the results. Write the terms **from the highest power down to the lowest power**: the leftmost digit starts with the largest power and the rightmost digit ends with power 0. For example <code dir="ltr">(134)₅ = 1×5^2 + 3×5^1 + 4×5^0 = 25 + 15 + 4 = 44</code>.

**Example:** convert <code dir="ltr">(4205)₆</code> to decimal:

<div dir="ltr" align="left">

$$
(4205)_6 = 4\times6^3 + 2\times6^2 + 0\times6^1 + 5\times6^0
= 864 + 72 + 0 + 5 = (941)_{10}
$$

</div>

**Example:** convert <code dir="ltr">(11001001)₂</code> to decimal:

<div dir="ltr" align="left">

$$
\begin{aligned}
(11001001)_2 &= 1\cdot2^7 + 1\cdot2^6 + 0\cdot2^5 + 0\cdot2^4 + 1\cdot2^3 + 0\cdot2^2 + 0\cdot2^1 + 1\cdot2^0 \\
&= 128 + 64 + 0 + 0 + 8 + 0 + 0 + 1 = (201)_{10}
\end{aligned}
$$

</div>

### 3.2 From base 10 to base *b*: repeated division

Repeatedly divide the number by *b* and record each remainder. **Read the remainders from bottom to top.**

**Example:** convert <code dir="ltr">(941)₁₀</code> to base 6:

<pre dir="ltr" align="left"><code>941 ÷ 6 = 156  remainder 5
156 ÷ 6 =  26  remainder 0
 26 ÷ 6 =   4  remainder 2
  4 ÷ 6 =   0  remainder 4</code></pre>

The remainders from bottom to top are <code dir="ltr">4 2 0 5</code>; therefore **<span dir="ltr">(941)₁₀ = (4205)₆</span>** ✅

**Example:** convert <code dir="ltr">(486)₁₀</code> to binary:

<pre dir="ltr" align="left"><code>486 ÷ 2 = 243  remainder 0
243 ÷ 2 = 121  remainder 1
121 ÷ 2 =  60  remainder 1
 60 ÷ 2 =  30  remainder 0
 30 ÷ 2 =  15  remainder 0
 15 ÷ 2 =   7  remainder 1
  7 ÷ 2 =   3  remainder 1
  3 ÷ 2 =   1  remainder 1
  1 ÷ 2 =   0  remainder 1</code></pre>

Reading from bottom to top: **<span dir="ltr">(486)₁₀ = (111100110)₂</span>** ✅

> 🔑 **Key idea:** dividing by *b* extracts the least significant digit first. That is why the answer is read in reverse.

### 3.3 Bases where one is a power of the other: grouping or digit expansion

This is the fastest shortcut. If one base is a power of the other, i.e. <span dir="ltr">B = b<sup>k</sup></span>, then:

- **One digit in base B equals k digits in base b.**
- **Going to the larger base:** group every *k* digits into one digit.
- **Going to the smaller base:** expand each digit into *k* digits.

| Conversion | k | Grouping |
|---|---|---|
| Binary ↔ octal | 3 | 3 bits = 1 octal digit |
| Binary ↔ hexadecimal | 4 | 4 bits = 1 hex digit |

**Binary to octal** (3-bit grouping from the right, left padding with zeros):

<pre dir="ltr" align="left"><code>(10 101 110)₂  →  010 | 101 | 110  →  2 5 6  →  (256)₈</code></pre>

**Octal to binary** (expand each digit to 3 bits):

<pre dir="ltr" align="left"><code>(2 7 1)₈  →  010 111 001  →  (010111001)₂</code></pre>

**Binary to hexadecimal** (4-bit grouping from the right):

<pre dir="ltr" align="left"><code>(110 1011 1001)₂  →  0110 | 1011 | 1001  →  6 B 9  →  (6B9)₁₆</code></pre>

**Hexadecimal to binary** (expand each digit to 4 bits):

<pre dir="ltr" align="left"><code>(A 3 E)₁₆  →  1010 0011 1110  →  (101000111110)₂</code></pre>

> 💡 **Why hex is popular:** an 8-bit byte becomes exactly 2 hex digits and a 16-bit word becomes exactly 4. Hex is compact, readable, and trivially convertible to binary.

### 3.4 Unrelated bases: route through base 10

If the two bases are not powers of one another (e.g. base 6 and base 8), first convert the number to base 10, then convert from base 10 to the destination base.

**Example:** convert <code dir="ltr">(341)₆</code> to base 8.

1. To decimal: <code dir="ltr">3×6^2 + 4×6^1 + 1×6^0 = 108 + 24 + 1 = 133</code>
2. Repeated division by 8 (read the remainders from bottom to top):

<pre dir="ltr" align="left"><code>133 ÷ 8 = 16  remainder 5
 16 ÷ 8 =  2  remainder 0
  2 ÷ 8 =  0  remainder 2</code></pre>

**Result: <span dir="ltr">(341)₆ = (205)₈</span>** ✅

### 3.5 Converting the fractional part (needed for floating point)

**Fractional part from base 10 to binary:** repeatedly multiply the fraction by 2; each time the integer part of the product is one bit, and the remaining fraction continues. Read the bits **from top to bottom**.

**Example:** <code dir="ltr">0.625</code> to binary:

<pre dir="ltr" align="left"><code>0.625 × 2 = 1.25  →  bit 1   (continue with 0.25)
0.25  × 2 = 0.5   →  bit 0
0.5   × 2 = 1.0   →  bit 1   (fraction = 0, stop)

0.625 = (0.101)₂</code></pre>

**Fractional part from binary to decimal:** the weights are negative powers of 2:

<div dir="ltr" align="left">

$$
(0.101)_2 = 1\times2^{-1} + 0\times2^{-2} + 1\times2^{-3} = 0.5 + 0.125 = 0.625
$$

</div>

Therefore <code dir="ltr">6.5 = (110.1)₂</code>: integer part <code dir="ltr">6 = 110</code> and fractional part <code dir="ltr">0.5 = 0.1</code>.

> ⚠️ **Not all fractions terminate.** <code dir="ltr">0.1</code> repeats in binary: <code dir="ltr">0.0001100110011…</code> (the pattern <code dir="ltr">0011</code> repeats). That is why <code dir="ltr">0.1</code> is never stored exactly in a floating-point number (see section 8.4).

---

## 4. Integer Representation in Bits

### 4.1 Unsigned integers

With **n bits**, an unsigned integer can represent:

<div dir="ltr" align="left">

$$
\boxed{\text{range} = 0 \text{ to } 2^n - 1}
$$

</div>

| Bits | Range | Typical use |
|---|---|---|
| 8 | <code dir="ltr">0 … 255</code> | Byte, small counters |
| 16 | <code dir="ltr">0 … 65,535</code> | <code dir="ltr">unsigned short</code> |
| 32 | <code dir="ltr">0 … 4,294,967,295</code> | <code dir="ltr">unsigned int</code> |
| 64 | <code dir="ltr">0 … 1.8 × 10¹⁹</code> | <code dir="ltr">unsigned long long</code> |

**Example:** 1 byte = 8 bits, so the maximum value is <code dir="ltr">2⁸ − 1 = 255</code>.

But unsigned numbers cannot represent negative values. Three schemes were developed to handle negative numbers.

### 4.2 Sign-magnitude

- **The most significant bit (MSB, the leftmost bit) is the sign bit:** <code dir="ltr">0</code> means positive and <code dir="ltr">1</code> means negative.
- The remaining *n − 1* bits hold the magnitude.

**8-bit example:**

<pre dir="ltr" align="left"><code>0 1010011  =  +83
1 1010011  =  −83</code></pre>

**Range with 8 bits:** <span dir="ltr">−127 … +127</span>

**Problems:**

1. **Two zeros:** both <code dir="ltr">00000000</code> (+0) and <code dir="ltr">10000000</code> (−0) exist.
2. **Addition and subtraction need separate circuits** (the signs must be checked separately).

### 4.3 One's complement

- Positive numbers are stored normally.
- To store a negative number: write the magnitude, then **invert all bits** (<code dir="ltr">0→1</code> and <code dir="ltr">1→0</code>).

**Example: representing −83 in 8 bits**

<pre dir="ltr" align="left"><code>+83  =  01010011
flip →  10101100  =  −83</code></pre>

**Range with 8 bits:** <span dir="ltr">−127 … +127</span> (the sign bit of positive numbers is always <code dir="ltr">0</code>).

**Problems:**

1. **Still two zeros:** <code dir="ltr">00000000</code> (+0) and <code dir="ltr">11111111</code> (−0).
2. Addition is done with one circuit, but **the carry-out must be added back to the least significant bit** (*end-around carry*):

<pre dir="ltr" align="left"><code>  00000101   (+5)
+ 11111100   (−3)
----------
1 00000001   → carry-out = 1
  00000001 + 1 (end-around carry) = 00000010 = +2 ✓</code></pre>

### 4.4 Two's complement ⭐ (today's standard)

- Positive numbers are stored normally.
- To store a negative number: **take its one's complement, then add 1.**

**Encoding −90 in 8 bits:**

<pre dir="ltr" align="left"><code>  +90  =  01011010
  flip →  10100101   (one's complement)
  + 1  →  10100110   (two's complement)  =  −90</code></pre>

**Weighted view (a second way to read it):** in two's complement, the sign bit has weight <span dir="ltr">−2<sup>n−1</sup></span> and the remaining bits have their normal weights:

<div dir="ltr" align="left">

$$
(10100110)_2 = -1\times2^7 + 0 + 1\times2^5 + 0 + 0 + 1\times2^2 + 1\times2^1 + 0 = -128 + 32 + 4 + 2 = -90
$$

</div>

**Range with n bits:**

<div dir="ltr" align="left">

$$
\boxed{-2^{n-1} \text{ to } 2^{n-1} - 1}
$$

</div>

| Bits | Signed range (two's complement) |
|---|---|
| 8 | <code dir="ltr">−128 … +127</code> |
| 16 | <code dir="ltr">−32,768 … +32,767</code> |
| 32 | <code dir="ltr">−2,147,483,648 … +2,147,483,647</code> |
| 64 | <code dir="ltr">−2⁶³ … +2⁶³−1</code> |

> ⚠️ **The range is asymmetric:** <code dir="ltr">−128</code> has no positive counterpart (<code dir="ltr">+128</code> does not fit in 8 bits). As a result, negating the smallest value overflows: the two's complement of <code dir="ltr">10000000</code> is again <code dir="ltr">10000000</code>.

**Why two's complement wins:**

1. **It has only one zero** (<code dir="ltr">00000000</code>).
2. **Subtraction becomes addition:** <span dir="ltr">$a - b = a + (-b)$</span>; so one adder circuit does both addition and subtraction.
3. **The same adder works for unsigned and signed numbers**; only the interpretation of the result differs (see section 9).

**Decoding two's complement:**

| Sign bit (MSB) | Meaning | Procedure |
|---|---|---|
| <code dir="ltr">0</code> | Positive | Read the bits as ordinary binary |
| <code dir="ltr">1</code> | Negative | Invert all bits and add 1 to get the magnitude; then put a minus sign |

**Example:** decode <code dir="ltr">10100110</code> (8 bits):

<pre dir="ltr" align="left"><code>flip → 01011001
+1   → 01011010 = 90
⇒ value = −90</code></pre>

**Sign extension:** to convert a signed number to more bits, **repeat the sign bit on the left**; the value does not change:

<pre dir="ltr" align="left"><code>+5  (4-bit) 0101      →  (8-bit) 0000 0101
−3  (4-bit) 1101      →  (8-bit) 1111 1101</code></pre>

Examples of subtraction using two's complement appear in section 6.2.

---

## 5. Carry, Carry-out, and Overflow

These three terms are often confused. They are related but **not the same**.

| Term | Meaning |
|---|---|
| **Carry** | A <code dir="ltr">1</code> that is transferred from one column to a higher column during addition. |
| **Carry-out** | A digit that spills out of the **most significant bit** of the word. |
| **Overflow** | The true mathematical result does not fit in the available bits; i.e. the stored value is wrong. |

**Important distinction:** for **unsigned** numbers, the carry-out is the indicator of overflow. But for **signed** numbers the two are not the same: an addition can produce a carry-out while the result is perfectly correct, and conversely, overflow can occur **without** a carry-out. The details and the exact detection rule appear in section 9.

### 5.1 Unsigned overflow: result = sum mod 2ⁿ

For **n-bit unsigned** integers:

<div dir="ltr" align="left">

$$
\text{range} = [0,\; 2^n - 1]
$$

</div>

If the true sum <code dir="ltr">S ≥ 2ⁿ</code>, overflow has occurred. The stored value is:

<div dir="ltr" align="left">

$$
\boxed{\text{stored} = S \bmod 2^n}
$$

</div>

**Example (4-bit unsigned, range <span dir="ltr">0 … 15</span>):**

<pre dir="ltr" align="left"><code>   1001   (9)
 + 1000   (8)
 ------
 1 0001   → carry-out = 1, stored = 0001 = 1</code></pre>

The true sum is 17, which exceeds 15. The stored value is <code dir="ltr">17 mod 16 = 1</code> ✅

### 5.2 Signed overflow: result = (S − min) mod 2ⁿ + min

For **n-bit signed two's-complement** integers:

<div dir="ltr" align="left">

$$
\text{range} = [\,-2^{n-1},\; 2^{n-1} - 1\,]
$$

</div>

If the true sum <code dir="ltr">S</code> falls outside this range, overflow has occurred. The stored value is:

<div dir="ltr" align="left">

$$
\boxed{\text{stored} = (S - \text{min}) \bmod 2^n + \text{min}}
$$

</div>

where <code dir="ltr">min = −2ⁿ⁻¹</code>.

**Example 1 — 4-bit signed (range <span dir="ltr">−8 … +7</span>): 5 + 4**

The true sum is 9, so overflow has occurred (9 > 7).

<div dir="ltr" align="left">

$$
\text{stored} = (9 - (-8)) \bmod 16 + (-8) = 17 \bmod 16 - 8 = 1 - 8 = -7
$$

</div>

Binary check:

<pre dir="ltr" align="left"><code>  0101   (+5)
+ 0100   (+4)
------
  1001   → in 4-bit two's complement this is −7 ✓</code></pre>

**Example 2 — 4-bit signed: −6 + (−5)**

The true sum is −11, so overflow has occurred (−11 < −8).

<div dir="ltr" align="left">

$$
\text{stored} = (-11 + 8) \bmod 16 - 8 = (-3) \bmod 16 - 8 = 13 - 8 = 5
$$

</div>

Binary:

<pre dir="ltr" align="left"><code>  1010   (−6)
+ 1011   (−5)
------
 10101   → discard carry-out, stored = 0101 = +5 ✓</code></pre>

**Example 3 — 4-bit signed: 7 + 1**

The true sum is 8, so overflow has occurred (8 > 7).

<div dir="ltr" align="left">

$$
\text{stored} = (8 + 8) \bmod 16 - 8 = 16 \bmod 16 - 8 = -8
$$

</div>

Binary: <code dir="ltr">0111 + 0001 = 1000</code>, which in 4-bit two's complement is **−8** ✅

**Example 4 — 4-bit signed: −8 + (−1)**

The true sum is −9, so overflow has occurred.

<div dir="ltr" align="left">

$$
\text{stored} = (-9 + 8) \bmod 16 - 8 = (-1) \bmod 16 - 8 = 15 - 8 = 7
$$

</div>

Binary: <code dir="ltr">1000 + 1111 = 1 0111</code>; the stored value <code dir="ltr">0111</code> is **+7** ✅

> These same examples are revisited in section 9 with the "carry-in" and "carry-out" columns, and the hardware overflow-detection rule is derived from them.

---

## 6. Integer Arithmetic at the Bit Level

### 6.1 Addition — vertical examples

In the examples below, the `carry` row shows the carries **entering** each column.

**Base 10 (familiar reference):** <code dir="ltr">3482 + 1234</code>

<pre dir="ltr" align="left"><code>carry:   1
         3 4 8 2
       + 1 2 3 4
       ---------
         4 7 1 6</code></pre>

We have only one carry: <code dir="ltr">8 + 3 = 11</code>, i.e. write 1 and carry 1 to the hundreds column.

**Base 2, unsigned:**

<pre dir="ltr" align="left"><code>carry:  1 1 1 1
          1 1 0 1   (13)
        + 1 0 1 1   (11)
        ---------
        1 1 0 0 0   (24)</code></pre>

**Base 2, two's complement (signed):**

<pre dir="ltr" align="left"><code>carry:  1 1 1
          0 0 1 1   (+3)
        + 1 1 1 0   (−2)
        ---------
        1 0 0 0 1   → discard carry-out → 0001 = +1 ✓</code></pre>

**Base 6:** the same digits <code dir="ltr">4205 + 1234</code>, but the carry occurs at 6:

<pre dir="ltr" align="left"><code>carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 3</code></pre>

Check: <code dir="ltr">5 + 4 = 9 = 1·6 + 3</code>; i.e. write 3 and carry 1. Then <code dir="ltr">0 + 3 + 1 = 4</code>, <code dir="ltr">2 + 2 = 4</code>, and <code dir="ltr">4 + 1 = 5</code>.

**Base 8:** the same digits, carry at 8:

<pre dir="ltr" align="left"><code>carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 1</code></pre>

Check: <code dir="ltr">5 + 4 = 9 = 1·8 + 1</code>; i.e. write 1 and carry 1. The other columns are as above.

> 🔍 **Notice:** the same digit pattern gives <code dir="ltr">5443</code> in base 6 and <code dir="ltr">5441</code> in base 8, because the carry threshold is different. That is the essence of arithmetic in different bases.

**Base 16:** <code dir="ltr">A3E + 1B5</code>

<pre dir="ltr" align="left"><code>carry:        1
            A 3 E
        +   1 B 5
          -------
            B F 3</code></pre>

Check: <code dir="ltr">E + 5 = 14 + 5 = 19 = 1·16 + 3</code>; write 3 and carry 1. Then <code dir="ltr">3 + B + 1 = 3 + 11 + 1 = 15 = F</code> and <code dir="ltr">A + 1 = B</code>.

### 6.2 Subtraction — via two's complement

Hardware has **no separate circuit** for subtraction. Subtraction is performed as <span dir="ltr">$A - B = A + (-B)$</span>:

1. Take the two's complement of <code dir="ltr">B</code> (invert all bits and add 1).
2. Add it to <code dir="ltr">A</code> with the normal adder.
3. Discard the final carry-out.

**Example — 8-bit: 53 − 22 = 31**

<pre dir="ltr" align="left"><code>   00110101   (53)
 + 11101010   (−22 in two's complement)
 ----------
 1 00011111   → carry-out = 1 (discarded) → 00011111 = 31 ✓</code></pre>

**Example — 8-bit: 38 − 60 = −22**

<pre dir="ltr" align="left"><code>   00100110   (38)
 + 11000100   (−60)
 ----------
   11101010   → carry-out = 0 → negative result</code></pre>

The result <code dir="ltr">11101010</code> is negative; inverting + 1 gives <code dir="ltr">00010110 = 22</code>, i.e. **−22** ✅

> 💡 **Note:** if we treat the operands as unsigned, then in the subtraction <span dir="ltr">A − B = A + ~B + 1</span> a carry-out of 1 means "no borrow" (<span dir="ltr">A ≥ B</span>, first example) and 0 means "borrow needed" (<span dir="ltr">A &lt; B</span>, second example). That is why in some architectures (such as x86) the borrow flag is the inverse of the carry-out.

### 6.3 Multiplication — shift and add

**Unsigned:** check each bit of the multiplier; if the bit is <code dir="ltr">1</code>, add a shifted copy of the multiplicand; if it is <code dir="ltr">0</code>, add zero.

**Example — 13 × 11 = 143 in binary:**

<pre dir="ltr" align="left"><code>    1101      (13)
  × 1011      (11)
--------
    1101      (bit 0 = 1 → 1101, shift 0)
   11010      (bit 1 = 1 → 1101, shift 1)
  000000      (bit 2 = 0 → 0,    shift 2)
 1101000      (bit 3 = 1 → 1101, shift 3)
--------
10001111      = 143 ✓</code></pre>

**Algorithmic form:**

<pre dir="ltr" align="left"><code>product = 0
for i = 0 to n-1:
    if multiplier[i] == 1:
        product += multiplicand &lt;&lt; i</code></pre>

**Signed multiplication:**

- Compute <code dir="ltr">|A| × |B|</code> with the unsigned method.
- Set the sign of the result to <code dir="ltr">sign(A) XOR sign(B)</code>.
- If the result is negative, take its two's complement.
- (Advanced: **Booth's algorithm** does this without separately handling the sign.)

> ⚠️ The product of two n-bit numbers needs up to **2n bits**. If we store the result in n bits, overflow can occur.

### 6.4 Division — shift and subtract (restoring division)

Unsigned division processes the dividend from MSB to LSB and keeps a running remainder:

<pre dir="ltr" align="left"><code>remainder = 0
for i = n-1 downto 0:
    remainder = (remainder &lt;&lt; 1) | dividend[i]
    if remainder >= divisor:
        remainder -= divisor
        quotient[i] = 1
    else:
        quotient[i] = 0</code></pre>

**Example — 143 ÷ 13 (8-bit):**

The dividend is <code dir="ltr">10001111</code> and the divisor is <code dir="ltr">00001101</code>.

| Step | Input bit | Remainder after shift | ≥ 13? | Final remainder | Quotient bit |
|---|---|---|---|---|---|
| 1 | 1 | 1 | no | 1 | 0 |
| 2 | 0 | 2 | no | 2 | 0 |
| 3 | 0 | 4 | no | 4 | 0 |
| 4 | 0 | 8 | no | 8 | 0 |
| 5 | 1 | 17 | yes | 4 | 1 |
| 6 | 1 | 9 | no | 9 | 0 |
| 7 | 1 | 19 | yes | 6 | 1 |
| 8 | 1 | 13 | yes | 0 | 1 |

The quotient bits <code dir="ltr">0000 1011</code> give **11**, and the remainder is **0** ✅

**Signed division:** divide the magnitudes; the quotient's sign is the XOR of the operand signs, and the remainder takes the sign of the dividend (or follows the language's convention).

> ⚠️ The only overflow case in signed division is <code dir="ltr">−2ⁿ⁻¹ ÷ (−1)</code> (e.g. <code dir="ltr">−128 ÷ −1 = +128</code>, which does not fit in 8 bits). Division by zero is also undefined.

---

## 7. Floating-Point Numbers

### 7.1 Why floating point?

Integers cannot represent values such as `3.14` or `0.001`. Fixed-point formats (e.g. always 4 fractional bits) waste range for very large or very small values. **Floating point** solves this by storing the number as **scientific notation in base 2**:

\[
\text{value}=(-1)^S \times 1.M \times 2^E
\]

In this representation:

- `S` is the sign bit.
- `M` is the fractional part of the mantissa.
- `E` is the true exponent, stored in the storage format with a **bias** so it can also be negative.

> **Note — fractional parts exist in every base**
>
> Just as base 10 has a fractional part (e.g. `12.34`), **every other base** can also have digits after the radix point. The only change is that the positional weights become negative powers of that base:
>
> \[
> (a_{n-1}\dots a_0\,.\,a_{-1}a_{-2}\dots)_b
> = \sum a_i b^i
> \]
>
> That is, the digits after the radix point have weights \(b^{-1}, b^{-2}, b^{-3}, \dots\). For example in base 2:
>
> \[
> (100.011)_2
> = 1\cdot2^2 + 0\cdot2^1 + 0\cdot2^0
> + 0\cdot2^{-1} + 1\cdot2^{-2} + 1\cdot2^{-3}
> \]
>
> \[
> = 4 + \frac14 + \frac18
> = 4 + \frac38
> = \frac{35}{8}
> = \boxed{4.375}
> \]
>
> ⚠️ If we want our example to be exactly \(4.5\), the correct number is \((100.1)_2\):
>
> \[
> (100.1)_2 = 4 + \frac12 = \boxed{4.5}
> \]
>
> This "positional fractional notation" differs from the "floating-point storage format"; floating point is simply a way to **store** this same binary fractional number in bits.

---

### 7.2 The 32-bit IEEE-754 Single Precision format

For real work with a 32-bit `float`, we use the **IEEE-754 Single Precision** standard:

<svg style="direction:ltr;max-width:100%;height:auto" width="100%" height="400" viewBox="0 0 1000 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IEEE-754 single precision 32-bit layout with bit indices, 1.5 example bits, and colored field info">
<style>
.s-part{color:#e74c3c}
.e-part{color:#3498db}
.m-part{color:#2ecc71}
</style>
<g fill="currentColor" font-family="monospace, sans-serif">
<text x="40" y="30" font-size="18" fill="currentColor">IEEE-754 Single Precision — 32 bits — Example: 1.5</text>
<g class="s-part">
<rect x="40" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="54" y="58" text-anchor="middle" font-size="10" fill="currentColor">31</text>
<text x="54" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="54" y="150" text-anchor="middle" font-size="16" fill="currentColor">S</text>
<text x="54" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">1 bit</text>
<text x="40" y="210" font-size="14" fill="currentColor">S = 0 → positive</text>
</g>
<g class="e-part">
<rect x="68" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="96" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="124" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="152" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="180" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="208" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="236" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="264" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="82" y="58" text-anchor="middle" font-size="10" fill="currentColor">30</text>
<text x="110" y="58" text-anchor="middle" font-size="10" fill="currentColor">29</text>
<text x="138" y="58" text-anchor="middle" font-size="10" fill="currentColor">28</text>
<text x="166" y="58" text-anchor="middle" font-size="10" fill="currentColor">27</text>
<text x="194" y="58" text-anchor="middle" font-size="10" fill="currentColor">26</text>
<text x="222" y="58" text-anchor="middle" font-size="10" fill="currentColor">25</text>
<text x="250" y="58" text-anchor="middle" font-size="10" fill="currentColor">24</text>
<text x="278" y="58" text-anchor="middle" font-size="10" fill="currentColor">23</text>
<text x="82" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="110" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="138" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="166" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="194" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="222" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="250" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="278" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="180" y="150" text-anchor="middle" font-size="16" fill="currentColor">e</text>
<text x="180" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">8 bits</text>
<text x="40" y="240" font-size="14" fill="currentColor">e = 01111111₂ = 127 → E = e − 127 = 0</text>
</g>
<g class="m-part">
<rect x="292" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="320" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="348" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="376" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="404" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="432" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="460" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="488" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="516" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="544" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="572" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="600" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="628" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="656" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="684" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="712" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="740" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="768" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="796" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="824" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="852" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="880" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="908" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="306" y="58" text-anchor="middle" font-size="10" fill="currentColor">22</text>
<text x="334" y="58" text-anchor="middle" font-size="10" fill="currentColor">21</text>
<text x="362" y="58" text-anchor="middle" font-size="10" fill="currentColor">20</text>
<text x="390" y="58" text-anchor="middle" font-size="10" fill="currentColor">19</text>
<text x="418" y="58" text-anchor="middle" font-size="10" fill="currentColor">18</text>
<text x="446" y="58" text-anchor="middle" font-size="10" fill="currentColor">17</text>
<text x="474" y="58" text-anchor="middle" font-size="10" fill="currentColor">16</text>
<text x="502" y="58" text-anchor="middle" font-size="10" fill="currentColor">15</text>
<text x="530" y="58" text-anchor="middle" font-size="10" fill="currentColor">14</text>
<text x="558" y="58" text-anchor="middle" font-size="10" fill="currentColor">13</text>
<text x="586" y="58" text-anchor="middle" font-size="10" fill="currentColor">12</text>
<text x="614" y="58" text-anchor="middle" font-size="10" fill="currentColor">11</text>
<text x="642" y="58" text-anchor="middle" font-size="10" fill="currentColor">10</text>
<text x="670" y="58" text-anchor="middle" font-size="10" fill="currentColor">9</text>
<text x="698" y="58" text-anchor="middle" font-size="10" fill="currentColor">8</text>
<text x="726" y="58" text-anchor="middle" font-size="10" fill="currentColor">7</text>
<text x="754" y="58" text-anchor="middle" font-size="10" fill="currentColor">6</text>
<text x="782" y="58" text-anchor="middle" font-size="10" fill="currentColor">5</text>
<text x="810" y="58" text-anchor="middle" font-size="10" fill="currentColor">4</text>
<text x="838" y="58" text-anchor="middle" font-size="10" fill="currentColor">3</text>
<text x="866" y="58" text-anchor="middle" font-size="10" fill="currentColor">2</text>
<text x="894" y="58" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="922" y="58" text-anchor="middle" font-size="10" fill="currentColor">0</text>
<text x="306" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="334" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="362" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="390" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="418" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="446" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="474" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="502" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="530" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="558" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="586" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="614" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="642" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="670" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="698" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="726" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="754" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="782" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="810" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="838" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="866" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="894" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="922" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="614" y="150" text-anchor="middle" font-size="16" fill="currentColor">M</text>
<text x="614" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">23 bits</text>
<text x="40" y="270" font-size="14" fill="currentColor">M = 10000000000000000000000₂ → 1.M = 1.1₂</text>
</g>
<text x="40" y="310" font-size="15" fill="currentColor">1.5₁₀ = 1.1₂ × 2⁰ = 0 01111111 10000000000000000000000₂</text>
<text x="40" y="340" font-size="15" fill="currentColor">32-bit hex: 0x3FC00000</text>
<text x="40" y="370" font-size="14" fill="currentColor">Decode: S=0 (+), e=127 → E=0, significand=1.1₂ → value=+1.1₂×2⁰=1.5</text>
</g>
</svg>

For **normal** numbers:

\[
\text{value}=(-1)^S \times 1.M \times 2^{E}
\]

where:

\[
E=e-127
\]

- `S = 0` means positive, `S = 1` means negative.
- `e` is the biased exponent, stored as an 8-bit unsigned integer.
- `M` holds only the bits **after** the radix point; the leading `1.` is implicit.
- `M` must be exactly 23 bits; it is therefore **padded with zeros on the right**.

Special cases:

| `e` | `M` | Meaning |
|---|---|---|
| `0` | `0` | `±0` |
| `0` | non-zero | subnormal: \((-1)^S \times 0.M \times 2^{-126}\) |
| `255` | `0` | `±∞` |
| `255` | non-zero | `NaN` |

---

### 7.3 Steps for converting a decimal number to 32 bits

> **Note — a fast method for converting a decimal (fractional) number from base 10 to base 2**
>
> **Golden rule:** split the number into its **integer** and **fractional** parts, convert each with its own method, then place them side by side.
>
> | Part | Conversion method | Reading direction |
> |---|---|---|
> | **Integer part** | Repeated division by 2 | Read remainders **from bottom to top** |
> | **Fractional part** | Repeated multiplication by 2 | Read the integer bits **from top to bottom** |
>
> \[
> (\text{number})_{10}
> = \underbrace{(\text{integer part})_2}_{\text{divide by 2}}
> \;.\;
> \underbrace{(\text{fractional part})_2}_{\text{multiply by 2}}
> \]
>
> ---
>
> ### ⏹ When do we stop multiplying by 2?
>
> There are three stopping conditions — **stop as soon as any one of them occurs first:**
>
> | Case | Stopping condition | Explanation |
> |---|---|---|
> | **1. Exact termination** ✅ | The fractional part becomes **zero** | The number is exactly representable in binary, and the work is done. |
> | **2. Rounding at the target precision** | The number of fractional bits reaches the **mantissa capacity** | For IEEE-754 32-bit, we stop after reaching 23 significant bits (together with the *guard*, *round*, and *sticky* bits for rounding). |
> | **3. Repeating fraction** 🔁 | The fractional part **never becomes zero** | Such as `0.1`, which repeats in binary; after enough bits we stop and **round**. |
>
> > ⚠️ **Important note:** if after a few multiplications the fractional part returns to its initial value (or enters a cycle), the fraction is **repeating** and never terminates. In that case you must stop at the required number of bits (23 bits for a 32-bit `float`).
>
> ---
>
> ### Example 1: the number `4.375` — exact termination (case 1)
>
> **Step 1 — integer part `4`:**
>
> ```text
> 4 ÷ 2 = 2   remainder 0
> 2 ÷ 2 = 1   remainder 0
> 1 ÷ 2 = 0   remainder 1
> ```
>
> \[
> 4_{10} = 100_2
> \]
>
> **Step 2 — fractional part `0.375`:**
>
> ```text
> 0.375 × 2 = 0.75  →  bit 0
> 0.75  × 2 = 1.5   →  bit 1
> 0.5   × 2 = 1.0   →  bit 1   ← the fractional part became zero, stop ✅
> ```
>
> \[
> 0.375_{10} = 0.011_2
> \]
>
> **Step 3 — concatenate:**
>
> \[
> \boxed{4.375_{10} = 100.011_2}
> \]
>
> **Check:**
>
> \[
> 100.011_2
> = 4 + \frac14 + \frac18
> = 4 + \frac38
> = \frac{35}{8}
> = 4.375
> \]
>
> ✅ Correct.
>
> **Continuing to the 32-bit format (optional):**
>
> \[
> 4.375 = 100.011_2 = 1.00011_2 \times 2^2
> \]
>
> - `S = 0`
> - `E = 2`
> - `e = 2 + 127 = 129 = 10000001₂`
> - `M = 00011` followed by 18 zeros
>
> \[
> \boxed{4.375_{10} = \texttt{0x408C0000}}
> \]
>
> ---
>
> ### Example 2: the number `0.1` — repeating fraction (case 3)
>
> ```text
> 0.1 × 2 = 0.2  →  bit 0
> 0.2 × 2 = 0.4  →  bit 0
> 0.4 × 2 = 0.8  →  bit 0
> 0.8 × 2 = 1.6  →  bit 1
> 0.6 × 2 = 1.2  →  bit 1
> 0.2 × 2 = 0.4  →  bit 0   ← the pattern 0011 repeats 🔁
> ...
> ```
>
> The fractional part never becomes zero. Therefore in binary:
>
> \[
> 0.1_{10} = 0.0001100110011\dots_2
> \]
>
> And in a 32-bit `float` it is rounded after 23 bits:
>
> \[
> 0.1_{10} \approx \texttt{0x3DCCCCCD}
> \]
>
> whose actual value is approximately `0.100000001490116...`, not exactly `0.1`.
>
> ---
>
> > 💡 **General rule:** if the fraction is **terminating** in binary (the reduced denominator is a power of 2, such as `3/8` or `1/4`), we reach zero. Otherwise the fraction **repeats**, and we must stop at the mantissa capacity and round.

1. Determine the sign `S`.
2. Convert the magnitude to binary.
3. Write it in the normalized form \(1.\text{fraction} \times 2^E\).
4. Compute the biased exponent:

\[
e=E+127
\]

and write it as an 8-bit binary number.

5. Place the fractional bits after the radix point into `M` and pad with zeros to 23 bits.
6. Concatenate the three parts:

```text
S | e (8 bits) | M (23 bits)
```

---

### 7.4 Example 1: the integer `23.0`

\[
23_{10}=10111_2
\]

Normalize:

\[
10111_2=1.0111_2 \times 2^4
\]

So:

- `S = 0`
- `E = 4`
- `e = 4 + 127 = 131 = 10000011₂`
- `M = 0111` followed by 19 zeros:

```text
01110000000000000000000
```

Therefore:

```text
S  e         M
0  10000011  01110000000000000000000
```

Hex grouping:

```text
0100 0001 1011 1000 0000 0000 0000 0000
  4    1    B    8    0    0    0    0
```

Result:

\[
\boxed{23.0_{10}=\texttt{0x41B80000}}
\]

---

### 7.5 Reverse conversion: `0x41B80000` to decimal

```text
0x41B80000 = 0100 0001 1011 1000 0000 0000 0000 0000
```

Split the bits:

```text
S = 0
e = 10000011₂ = 131
M = 01110000000000000000000
```

Since `e` is neither 0 nor 255, the number is normal:

\[
E=131-127=4
\]

Mantissa:

\[
1.M=1.0111_2
\]

Convert to decimal:

\[
1.0111_2=1+\frac14+\frac18+\frac1{16}=1.4375
\]

Then:

\[
1.4375 \times 2^4 = 1.4375 \times 16 = 23.0
\]

Result:

\[
\boxed{\texttt{0x41B80000}=+23.0}
\]

---

### 7.6 Example 2: a simple but non-integer number `6.5`

This example is good because `.5` is exact in binary and the calculation is simple.

\[
6.5_{10}=110.1_2
\]

Normalize:

\[
110.1_2=1.101_2 \times 2^2
\]

So:

- `S = 0`
- `E = 2`
- `e = 2 + 127 = 129 = 10000001₂`
- `M = 101` followed by 20 zeros:

```text
10100000000000000000000
```

Bits:

```text
0  10000001  10100000000000000000000
```

Hex:

```text
0100 0000 1101 0000 0000 0000 0000 0000
  4    0    D    0    0    0    0    0
```

Result:

\[
\boxed{6.5_{10}=\texttt{0x40D00000}}
\]

---

### 7.7 Reverse conversion: `0x40D00000` to decimal

```text
0x40D00000 = 0100 0000 1101 0000 0000 0000 0000 0000
```

Split:

```text
S = 0
e = 10000001₂ = 129
M = 10100000000000000000000
```

\[
E=129-127=2
\]

Mantissa:

\[
1.M=1.101_2
\]

Convert:

\[
1.101_2=1+\frac12+\frac18=1.625
\]

Then:

\[
1.625 \times 2^2=1.625 \times 4=6.5
\]

Result:

\[
\boxed{\texttt{0x40D00000}=+6.5}
\]

---

### 7.8 Summary table of examples

| Number | Sign | `E` | Biased `e` | `M` (23 bits) | 32-bit hex |
|---|---:|---:|---|---|---|
| `23.0` | `0` | `4` | `131 = 10000011` | `01110000000000000000000` | `0x41B80000` |
| `6.5` | `0` | `2` | `129 = 10000001` | `10100000000000000000000` | `0x40D00000` |

---

### 7.9 The IEEE 754 standard in the real world

| Format | Total bits | Sign | Exponent | Mantissa | Bias |
|---|---:|---:|---:|---:|---:|
| Single precision (`float`) | 32 | 1 | 8 | 23 | 127 |
| Double precision (`double`) | 64 | 1 | 11 | 52 | 1023 |

For single precision:

\[
\text{value}=(-1)^S \times 1.M \times 2^{(e-127)}
\]

---

### 7.10 An important note on precision

The article correctly notes that some decimal numbers such as `0.1` are **not exact** in binary. For example, `0.1` in IEEE-754 32-bit is stored approximately as:

\[
\texttt{0x3DCCCCCD}
\]

whose actual value is approximately `0.100000001490116...`, not exactly `0.1`. This is why comparing floating-point numbers usually requires a tolerance threshold.

## 7.11 📌 Note — interpreting the special cases in IEEE-754 (32-bit single precision)

To interpret a stored 32-bit number, we separate its three fields:

- `S` — sign bit (1 bit)
- `e` — biased exponent (8 bits)
- `m` — mantissa / fractional part (23 bits)

Depending on the values of `e` and `m`, the number is interpreted as one of the following:

| Condition | Type of number | Value formula |
|---|---|---|
| `0 < e < 255` | **normal** number | \((-1)^S \times 1.m \times 2^{\,e-127}\) |
| `e = 0` and `m ≠ 0` | **non-normal** (subnormal) number | \((-1)^S \times 0.m \times 2^{-126}\) |
| `e = 0` and `m = 0` | **zero** | \(+0\) or \(-0\) depending on `S` |
| `e = 255` and `m ≠ 0` | **NaN** (not a number) | — |
| `e = 255` and `m = 0` and `S = 0` | **positive infinity** | \(+\infty\) |
| `e = 255` and `m = 0` and `S = 1` | **negative infinity** | \(-\infty\) |

---

### 🔹 1. Normal numbers (`0 < e < 255`)

The most common case. An implicit `1` sits before the radix point:

\[
\text{value} = (-1)^S \times 1.m \times 2^{\,e-127}
\]

- `e` is between 1 and 254.
- The true exponent is \(E = e - 127\).
- For example, `1.5` falls in this case: `e = 127`, `m = 1000...`, value \(= 1.1_2 \times 2^0 = 1.5\).

---

### 🔹 2. Non-normal or subnormal numbers (`e = 0` and `m ≠ 0`)

When `e = 0` but `m` is non-zero, the number is **non-normal** (unnormalized / subnormal):

\[
\text{value} = (-1)^S \times 0.m \times 2^{-126}
\]

**Two important differences from normal numbers:**

1. **There is no implicit `1`** — `0.m` is used instead of `1.m`.
2. **The exponent is fixed at `−126`** (not `e − 127`).

**Reason:** with the smallest possible exponent, namely `−126`, one can have the smallest possible mantissa (without adding the `1`) to represent very small numbers. This makes **gradual underflow** possible and prevents an abrupt jump to zero.

> 💡 The smallest positive subnormal: `0 000 00000000000000000000001` \(= 2^{-149}\).
> The largest subnormal: `0 000 11111111111111111111111` \(\approx 1.18 \times 10^{-38}\).

---

### 🔹 3. Zero (`e = 0` and `m = 0`)

\[
\text{value} = (-1)^S \times 0 = \pm 0
\]

- If `S = 0`: **`+0`**
- If `S = 1`: **`−0`**

> ℹ️ Unlike two's complement, IEEE-754 has **two zeros**. In comparisons `+0 = −0` is assumed, but in operations such as `1 / (+0) = +∞` and `1 / (−0) = −∞` they behave differently.

---

### 🔹 4. Infinity (`e = 255` and `m = 0`)

When `e = 255` (all exponent bits are `1`) and `m = 0`:

| `S` | Value |
|---|---|
| `0` | \(+\infty\) |
| `1` | \(-\infty\) |

Infinity is the result of **overflow** in computations (e.g. `15.5 + 15.5` in the 8-bit teaching format, or `3.4e38 × 10` in 32-bit `float`). Unlike integers, the sign of the result is preserved.

> ⚠️ Operations on infinity have their own rules: `∞ + ∞ = ∞`, `∞ × 0 = NaN`, `∞ − ∞ = NaN`, etc.

---

### 🔹 5. NaN — "Not a Number" (`e = 255` and `m ≠ 0`)

When `e = 255` and `m` is non-zero, the result is **not a number**:

\[
\text{NaN} = \text{Not a Number}
\]

NaN is the result of an **undefined** or **invalid** operation, such as:

- \(0 \div 0\)
- \(\infty - \infty\)
- \(\infty \times 0\)
- \(\sqrt{-1}\)

> 💡 NaN is equal to **nothing** — not even to itself: `NaN == NaN` evaluates to `false`. To test for NaN, use functions such as `isnan()`.

---

### 🧭 Summary at a glance

| `e` | `m` | `S` | Interpretation |
|---|---|---|---|
| `0 < e < 255` | any value | any value | normal number |
| `0` | `≠ 0` | any value | non-normal (subnormal) number |
| `0` | `0` | `0` | `+0` |
| `0` | `0` | `1` | `−0` |
| `255` | `0` | `0` | \(+\infty\) |
| `255` | `0` | `1` | \(-\infty\) |
| `255` | `≠ 0` | any value | `NaN` |

> ✅ **General rule:** the value of `e` determines whether the number is "normal", "subnormal", "zero", "infinity", or "NaN"; and `S` only determines the sign.

**Summary of this section:** for 32-bit floating point, always use **1 sign bit + 8 exponent bits with bias 127 + 23 mantissa bits**. For normal numbers, the `1.` before the mantissa is implicit, and `M` is padded with zeros on the right.

---

## 8. Floating-Point Arithmetic

### 8.1 Addition and subtraction

1. **Align the exponents:** shift the mantissa of the operand with the smaller exponent to the right until the exponents are equal (this can lose low-order bits and cause rounding).
2. **Add or subtract the mantissas** (depending on the signs; details in section 9.2).
3. **Normalize:** shift the result so that exactly one <code dir="ltr">1</code> sits before the binary point, and adjust the exponent.
4. **Round** to the available mantissa width.
5. **Re-check exponent overflow/underflow.**

**Example in the 8-bit format: 1.5 + 0.25**

<pre dir="ltr" align="left"><code>1.5   = 1.1000 × 2⁰     →  0 011 1000
0.25  = 1.0000 × 2⁻²    →  0 001 0000

align: shift mantissa of 0.25 right by 2 →
        0.0100 × 2⁰

add:    1.1000
      + 0.0100
      ---------
        1.1100 × 2⁰   =  1.75 ✓</code></pre>

### 8.2 Multiplication

1. **Multiply the mantissas** (including the implicit 1s): <code dir="ltr">1.M₁ × 1.M₂</code>.
2. **Add the exponents:** <code dir="ltr">E = E₁ + E₂</code> (if working with biased exponents: <code dir="ltr">e = e₁ + e₂ − bias</code>).
3. **Normalize** (the product of two normal numbers lies in <code dir="ltr">[1, 4)</code>, so at most one shift is needed).
4. **Apply the sign:** <code dir="ltr">s = s₁ XOR s₂</code>.
5. **Round** and check exponent boundaries.

**Example: 1.5 × 0.25 = 0.375**

<pre dir="ltr" align="left"><code>1.1 × 1.0 = 1.10
E = 0 + (−2) = −2
result = 1.10 × 2⁻² = 0.0110 = 0.375 ✓</code></pre>

### 8.3 Division

1. **Divide the mantissas:** <code dir="ltr">1.M₁ ÷ 1.M₂</code> (the result lies in <code dir="ltr">(0.5, 2)</code>).
2. **Subtract the exponents:** <code dir="ltr">E = E₁ − E₂</code> (with biased exponents: <code dir="ltr">e = e₁ − e₂ + bias</code>).
3. **Normalize the quotient.**
4. **Sign:** <code dir="ltr">s = s₁ XOR s₂</code>.
5. **Round** and check the boundaries.

**Example: 1.5 ÷ 0.25 = 6**

<pre dir="ltr" align="left"><code>1.1 ÷ 1.0 = 1.1
E = 0 − (−2) = 2
result = 1.1 × 2² = 110 = 6 ✓</code></pre>

### 8.4 Why floating-point results are "inexact"

- The mantissa has a limited width, so most decimal numbers cannot be represented exactly (<code dir="ltr">0.1</code> is a repeating fraction in binary, section 3.5).
- Each alignment and normalization shift can drop bits and introduce **rounding error**.
- The default rounding mode in IEEE 754 is "round to nearest, ties to even" (*round to nearest even*). Hardware keeps several extra bits (*guard*, *round*, and *sticky*) for this purpose.
- Consequence: in IEEE 754, <code dir="ltr">0.1 + 0.2 ≠ 0.3</code>, and floating-point comparisons must be done with a tolerance.

---

## 9. Overflow and Carry-out in Signed Numbers (Integers and Floating Point)

### 9.1 Two interpretations of the same bit pattern

The hardware adder **does not know** whether the operands are unsigned or signed; it just adds the bits and produces two flags:

| Flag | Name | Meaning |
|---|---|---|
| <code dir="ltr">CF</code> | Carry Flag | Carry-out from the MSB; the indicator of **unsigned** overflow |
| <code dir="ltr">OF</code> | Overflow Flag | The result does not fit in the **signed** range |

The programmer (or compiler) decides which flag to check.

### 9.2 Signed integers (two's complement)

#### Rule 1 — the sign rule

For <span dir="ltr">$A + B$</span>:

- If the operands have **opposite signs**, overflow **never** occurs (the magnitude of the result cannot exceed the magnitude of the larger operand).
- If the operands have the **same sign** and the **sign of the result differs** (positive + positive = negative, or negative + negative = positive), **overflow has occurred**.

#### Rule 2 — the carry rule (hardware)

<div dir="ltr" align="left">

$$
\text{OF} = C_{in}(\text{MSB}) \oplus C_{out}(\text{MSB})
$$

</div>

That is, overflow means the carry **into** the MSB differs from the carry **out of** the MSB.

**Why does this rule work?** Examine the three cases for the MSB column:

- **Two positive numbers** (sign bits <code dir="ltr">0</code> and <code dir="ltr">0</code>): the carry-out never occurs. So if the carry-in is 1, the sign bit of the result becomes 1 (positive + positive = "negative"), i.e. overflow.
- **Two negative numbers** (<code dir="ltr">1</code> and <code dir="ltr">1</code>): the carry-out is always 1. If the carry-in is 0, the sign bit of the result becomes 0 (negative + negative = "positive"), i.e. overflow.
- **Opposite signs** (<code dir="ltr">0</code> and <code dir="ltr">1</code>): the carry-in and carry-out are always equal, so overflow is impossible.

#### Table of examples (4-bit, signed range <span dir="ltr">−8 … +7</span> and unsigned range <span dir="ltr">0 … 15</span>)

| # | Bits | Signed values | Stored result | C<sub>in</sub> to MSB | C<sub>out</sub> = CF | OF |
|---|---|---|---|---|---|---|
| 1 | <code dir="ltr">0101 + 0100</code> | <code dir="ltr">+5 + 4</code> | <code dir="ltr">1001</code> (−7 ❌) | 1 | 0 | **1** |
| 2 | <code dir="ltr">0011 + 0100</code> | <code dir="ltr">+3 + 4</code> | <code dir="ltr">0111</code> (+7 ✅) | 0 | 0 | 0 |
| 3 | <code dir="ltr">1010 + 1011</code> | <code dir="ltr">−6 + (−5)</code> | <code dir="ltr">0101</code> (+5 ❌) | 0 | 1 | **1** |
| 4 | <code dir="ltr">1101 + 1100</code> | <code dir="ltr">−3 + (−4)</code> | <code dir="ltr">1001</code> (−7 ✅) | 1 | 1 | 0 |
| 5 | <code dir="ltr">0011 + 1110</code> | <code dir="ltr">+3 + (−2)</code> | <code dir="ltr">0001</code> (+1 ✅) | 1 | 1 | 0 |
| 6 | <code dir="ltr">0101 + 1010</code> | <code dir="ltr">+5 + (−6)</code> | <code dir="ltr">1111</code> (−1 ✅) | 0 | 0 | 0 |

**Conclusions from the table:**

- Row 1: positive + positive → result has a negative sign → **overflow, without a carry-out** (CF = 0).
- Row 3: negative + negative → result has a positive sign → **overflow, with a carry-out** (CF = 1).
- Rows 4 and 5: **the carry-out is 1, but no signed overflow occurred** and the result is perfectly correct. The carry-out must be ignored in signed addition.
- Rows 5 and 6: operands with opposite signs never overflow.
- The same bits under **unsigned interpretation**: row 4 means <code dir="ltr">13 + 12 = 25 &gt; 15</code>, which is unsigned overflow (CF = 1) but not signed overflow. Row 1 means <code dir="ltr">5 + 4 = 9</code>, which is not unsigned overflow (CF = 0) but is signed overflow. In other words, **CF and OF are independent**.

#### Detecting overflow with bit operations (software)

<pre dir="ltr" align="left"><code>// r = a + b          (MSB of the expression below is the overflow flag)
overflow = ((a ^ r) &amp; (b ^ r)) &lt; 0      // both operands differ in sign from the result

// r = a - b
overflow = ((a ^ b) &amp; (a ^ r)) &lt; 0      // operands differ in sign AND result differs from a</code></pre>

**Subtraction example:** <code dir="ltr">7 − (−1) = 8</code> in 4 bits:

<pre dir="ltr" align="left"><code>  0111   (+7)
+ 0001   (−(−1) = +1, two's complement of 1111)
------
  1000   → −8 ✗  (positive − negative should be positive) → overflow</code></pre>

**Overflow rule for subtraction:** <span dir="ltr">$A - B$</span> overflows if and only if **A and B have opposite signs** and **the sign of the result differs from the sign of A**. For example, <code dir="ltr">−8 − 1</code> also overflows: <code dir="ltr">1000 + 1111 = 1 0111</code>, whose stored value is <code dir="ltr">0111 = +7</code>.

**Special signed overflow cases:**

- Negating the smallest value: <code dir="ltr">−(−8) = −8</code> in 4 bits.
- The absolute value of the smallest value (<code dir="ltr">abs(INT_MIN)</code>).
- The division <code dir="ltr">INT_MIN ÷ (−1)</code>.
- Multiplication: if the upper half of the 2n-bit product is not the sign extension of the lower half.

### 9.3 Signed floating-point numbers

In floating point, the sign is stored **separately from the magnitude** (sign-magnitude). Therefore, the situation that occurs in two's complement — "two positives are added and a negative appears" — **never happens in floating point**. The behaviors are as follows:

**1) A carry-out from the mantissa is normal, not an error.** Adding two mantissas <code dir="ltr">1.x + 1.y</code> can produce a result in <code dir="ltr">[2, 4)</code>; in that case the mantissa produces a carry-out. The solution is **normalization**: shift the mantissa right by one bit and increase the exponent by 1.

**2) Overflow occurs only when the exponent of the result exceeds the maximum.** Instead of wrapping around, the result becomes **infinity**, and its **sign** is the sign of the result (the sign of the operands in same-sign addition, <code dir="ltr">s₁ XOR s₂</code> in multiplication and division).

**3) Underflow:** if the exponent of the result falls below the minimum, the result first becomes **subnormal** and eventually **±0** (the sign is preserved).

**4) Adding operands with opposite signs** is effectively subtracting the magnitudes: the smaller mantissa is subtracted from the larger, and **the sign of the result is the sign of the operand with the larger magnitude**. The result can become small (cancellation) and normalization by shifting left decreases the exponent. Overflow is impossible in this case.

**Examples in the 8-bit format** (maximum normal <code dir="ltr">0 110 1111 = 15.5</code>)

| Operation | Steps | Result |
|---|---|---|
| <code dir="ltr">15.5 + 15.5</code> | <code dir="ltr">1.1111 + 1.1111 = 11.1110</code> (mantissa carry-out); normalize <code dir="ltr">1.1111 × 2⁴</code>; <code dir="ltr">E = 4 &gt; 3</code> | **overflow** → <code dir="ltr">+∞ = 0 111 0000</code> |
| <code dir="ltr">(−15.5) + (−15.5)</code> | same steps; the negative sign is preserved | **overflow** → <code dir="ltr">−∞ = 1 111 0000</code> |
| <code dir="ltr">8 × 8</code> | <code dir="ltr">E = 3 + 3 = 6 &gt; 3</code> | **overflow** → <code dir="ltr">+∞</code> |
| <code dir="ltr">(−8) × 8</code> | <code dir="ltr">s = 1 XOR 0 = 1</code>; <code dir="ltr">E = 6 &gt; 3</code> | **overflow** → <code dir="ltr">−∞</code> (the sign is correctly preserved) |
| <code dir="ltr">15.5 + (−15.5)</code> | mantissas are equal → subtract → zero | <code dir="ltr">+0 = 0 000 0000</code> (no overflow) |
| <code dir="ltr">0.25 + (−1.5)</code> | align: <code dir="ltr">0.0100</code>; <code dir="ltr">1.1000 − 0.0100 = 1.0100</code>; sign from the larger operand (1.5) | <code dir="ltr">−1.25 = 1 011 0100</code> (no overflow) |
| <code dir="ltr">0.25 × 0.25</code> | <code dir="ltr">E = −2 + (−2) = −4 &lt; −2</code> → shift right → <code dir="ltr">0.0100 × 2⁻²</code> | **underflow** → subnormal <code dir="ltr">0 000 0100 = 0.0625</code> |

**Difference in the overflow result depending on the rounding mode:** in the default mode (round to nearest), overflow goes to <code dir="ltr">±∞</code>, but in modes such as "round toward zero" the result is the largest finite number with the appropriate <code dir="ltr">±</code> sign.

**Exception flags in IEEE 754:**

| Exception | Condition | Default result |
|---|---|---|
| **Overflow** | the exponent of the result exceeds the maximum | <code dir="ltr">±∞</code> |
| **Underflow** | the result is smaller than the smallest normal and is inexact | subnormal or <code dir="ltr">±0</code> |
| **Inexact** | the result required rounding | the rounded value |
| **Divide by zero** | <code dir="ltr">x ÷ 0</code> (with <code dir="ltr">x ≠ 0</code>) | <code dir="ltr">±∞</code> (sign: XOR of the signs) |
| **Invalid** | <code dir="ltr">0 ÷ 0</code>, <code dir="ltr">∞ − ∞</code>, <code dir="ltr">√(−1)</code> | <code dir="ltr">NaN</code> |

### 9.4 Comparison of signed integers and floating point

| Feature | Signed integer (two's complement) | Floating point (IEEE 754) |
|---|---|---|
| Sign representation | negative weight of the MSB | separate sign bit |
| Carry-out | meaningless for the correctness of the result | mantissa carry-out → only normalization |
| Overflow condition | same sign → opposite sign; or <code dir="ltr">Cin ⊕ Cout</code> | the exponent of the result exceeds the maximum |
| Overflow result | **wrap-around** with the wrong sign | <code dir="ltr">±∞</code> (correct sign) |
| Unintended sign change | **yes** | **no** |
| Overflow with opposite signs | impossible | impossible |
| Underflow | none | yes (subnormal, <code dir="ltr">±0</code>) |
| Zero | one zero | <code dir="ltr">+0</code> and <code dir="ltr">−0</code> |

### 9.5 Behavior of programming languages

- **C and C++:** unsigned integer overflow is well-defined and wraps around; but **signed** overflow is **undefined behavior**, and the compiler may assume it never happens. For safe checks, use functions such as <code dir="ltr">__builtin_add_overflow</code> (in <span dir="ltr">GCC</span> and <span dir="ltr">Clang</span>).
- **Java and Go:** signed integer overflow wraps around (two's complement) and is well-defined.
- **Rust:** in debug mode, overflow causes a <span dir="ltr">panic</span>; in release mode it wraps around by default. The functions <code dir="ltr">checked_add</code> and <code dir="ltr">wrapping_add</code> make the behavior explicit.
- **Python:** integers have unlimited precision and do not overflow.
- **Floating-point numbers** in most languages (including <span dir="ltr">JavaScript</span>) become <code dir="ltr">Infinity</code> on overflow.

---

## 10. Quick Summary

### Base conversions

| Conversion | Method |
|---|---|
| From base *b* to base 10 | sum of <code dir="ltr">digit × b^position</code> |
| From base 10 to base *b* | repeated division; read remainders **from bottom to top** |
| Fractional part from base 10 to 2 | repeated multiplication by 2; read the integer parts **from top to bottom** |
| Binary ↔ octal | **3-bit** grouping/expansion |
| Binary ↔ hexadecimal | **4-bit** grouping/expansion |
| Unrelated bases | route through base 10 |

### Integer representation

| Scheme | Range (n bits) | Number of zeros | Add/subtract circuit |
|---|---|---|---|
| Unsigned | <code dir="ltr">0 … 2ⁿ−1</code> | 1 | one adder |
| Sign-magnitude | <code dir="ltr">−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)</code> | 2 | separate |
| One's complement | <code dir="ltr">−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)</code> | 2 | adder + end-around carry |
| **Two's complement** | <code dir="ltr">−2ⁿ⁻¹ … +2ⁿ⁻¹−1</code> | **1** | **one adder** ✅ |

### Overflow rules

| Type | Range | Overflow detection condition | Stored result |
|---|---|---|---|
| **Unsigned** | <code dir="ltr">0 … 2ⁿ−1</code> | <code dir="ltr">carry-out = 1</code> (in addition) | <code dir="ltr">S mod 2ⁿ</code> |
| **Signed (two's complement)** | <code dir="ltr">−2ⁿ⁻¹ … 2ⁿ⁻¹−1</code> | same sign → opposite sign; or <code dir="ltr">Cin ⊕ Cout = 1</code> | <code dir="ltr">(S − min) mod 2ⁿ + min</code> with <code dir="ltr">min = −2ⁿ⁻¹</code> |
| **Floating point** | exponent-based | the exponent of the result exceeds the maximum | <code dir="ltr">±∞</code> |

### Arithmetic at a glance

| Operation | Integers | Floating point |
|---|---|---|
| Addition | ripple-carry adder; discard the final carry-out | align → add → normalize → round |
| Subtraction | add the two's complement of the subtrahend | align → subtract → normalize → round |
| Multiplication | shift and add (or Booth) | multiply mantissas, add exponents |
| Division | shift and subtract (restoring division) | divide mantissas, subtract exponents |

### Floating-point fields

| Format | S | E | M | Bias | Value |
|---|---|---|---|---|---|
| 8-bit (teaching) | 1 | 3 | 4 | 3 | <code dir="ltr">(−1)^s × 1.M × 2^(e−3)</code> |
| IEEE 754 single precision | 1 | 8 | 23 | 127 | <code dir="ltr">(−1)^s × 1.M × 2^(e−127)</code> |
| IEEE 754 double precision | 1 | 11 | 52 | 1023 | <code dir="ltr">(−1)^s × 1.M × 2^(e−1023)</code> |

---

> ✅ **The big picture:** every number in a computer is ultimately a pattern of bits, and bases are just different *human* ways of reading that pattern. Two's complement makes subtraction "free" because it uses the same adder. Floating point trades precision for a huge dynamic range. And overflow in integers must be understood precisely: in hardware the behavior is well-defined and wraps around, but in a language like C, signed overflow is undefined behavior. In signed numbers, only the rule "same sign → opposite sign" (or <span dir="ltr">Cin ⊕ Cout</span>) reveals overflow, not the carry-out. In floating point, overflow ends in infinity, not wrap-around.