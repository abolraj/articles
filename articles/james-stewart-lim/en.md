---
title: The Complete Limits Reference for Calculus I — Stewart Chapter 2
date: 2026-12-02
excerpt: Limits Stewart Calculus
---

# 📘 The Complete Guide to Limits — Stewart Calculus, Chapter 2

> *“A limit asks where \( f(x) \) heads — the value at \( x = a \) itself never matters.”*

This article collects the main laws, techniques, tips, tricks, and warnings for **limits** from James Stewart’s *Calculus*, plus worked problems and curated university problems.

> ⚠️ **Important correction:**  
> \[
> \lim_{x\to 1}(3x-1)=2,
> \]
> **not** \(1\). The statement \(\lim_{x\to1}(3x-1)=1\) is false. The choice \(\delta=\varepsilon/3\) is used to prove the correct limit \(L=2\).


---

## 🧭 1. Intuitive Idea of a Limit

\[
\lim_{x\to a} f(x)=L
\]

means: as \(x\) gets arbitrarily close to \(a\) but \(x\neq a\), \(f(x)\) gets arbitrarily close to \(L\). The function does **not** need to be defined at \(x=a\).

### 1.1 One-Sided Limits

| Notation | Meaning |
|---|---|
| \(\lim_{x\to a^-} f(x)\) | Left-hand limit: \(x\) approaches \(a\) from below |
| \(\lim_{x\to a^+} f(x)\) | Right-hand limit: \(x\) approaches \(a\) from above |

**Existence criterion:**

\[
\boxed{\lim_{x\to a} f(x)=L \iff \lim_{x\to a^-} f(x)=L \text{ and } \lim_{x\to a^+} f(x)=L}
\]

<svg viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vertical asymptote at x equals a">
  <line x1="40" y1="230" x2="420" y2="230" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="30" x2="60" y2="250" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="30" x2="230" y2="250" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="236" y="42" font-size="12" fill="currentColor">x = a</text>
  <path d="M 70 220 C 170 220 210 140 226 50" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 234 50 C 250 140 290 220 400 220" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="55" y="40" font-size="12" fill="currentColor">y</text>
  <text x="410" y="250" font-size="12" fill="currentColor">x</text>
  <text x="220" y="265" font-size="11" fill="currentColor" text-anchor="middle">lim f(x) = ∞ as x → a</text>
</svg>

### 1.2 Infinite Limits and Vertical Asymptotes

If \(f(x)\) grows without bound as \(x\to a\), we write

\[
\lim_{x\to a} f(x)=\infty \quad \text{or}\quad -\infty.
\]

**Precise meaning.** \(\displaystyle \lim_{x\to a} f(x)=\infty\) means: for every \(M>0\) there exists \(\delta>0\) such that

\[
0<|x-a|<\delta \implies f(x)>M.
\]

This does **not** mean the limit exists as a number — it describes a specific way the limit **fails to exist**.

**Vertical asymptote.** The line \(x=a\) is a vertical asymptote of \(y=f(x)\) if any one of the following holds:

\[
\lim_{x\to a^-}f(x)=\pm\infty,\qquad
\lim_{x\to a^+}f(x)=\pm\infty,\qquad
\lim_{x\to a}f(x)=\pm\infty.
\]

**Five infinite limits worth memorizing:**

| Limit | Value |
|---|---|
| \(\lim_{x\to 0^+}\dfrac{1}{x}\) | \(+\infty\) |
| \(\lim_{x\to 0^-}\dfrac{1}{x}\) | \(-\infty\) |
| \(\lim_{x\to 0}\dfrac{1}{x^2}\) | \(+\infty\) |
| \(\lim_{x\to 0^+}\ln x\) | \(-\infty\) |
| \(\lim_{x\to (\pi/2)^-}\tan x\) | \(+\infty\) |

#### Infinite Limit Laws

Assume the hypotheses on the left; then the conclusion on the right holds.

| Hypothesis | Result |
|---|---|
| \(\lim f=\infty,\ \lim g=L\) (finite) | \(\lim(f+g)=\infty\) |
| \(\lim f=\infty,\ \lim g=\infty\) | \(\lim(f+g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L>0\) | \(\lim(f\cdot g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L<0\) | \(\lim(f\cdot g)=-\infty\) |
| \(\lim f=\infty,\ \lim g=\infty\) | \(\lim(f\cdot g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L\) (finite) | \(\lim\dfrac{g}{f}=0\) |
| \(\lim f=L\neq 0,\ \lim g=0,\ g>0\) near \(a\) | \(\lim\dfrac{f}{g}=\infty\) if \(L>0\); \(-\infty\) if \(L<0\) |
| \(\lim f=L\neq 0,\ \lim g=0,\ g<0\) near \(a\) | \(\lim\dfrac{f}{g}=-\infty\) if \(L>0\); \(\infty\) if \(L<0\) |

**Examples.**

\[
\lim_{x\to 2^+}\frac{x+1}{x-2}=+\infty
\quad(\text{num}\to 3>0,\ \text{den}\to 0^+)
\]

\[
\lim_{x\to 2^-}\frac{x+1}{x-2}=-\infty
\quad(\text{den}\to 0^-)
\]

> ❗ **Three indeterminate forms appear repeatedly with infinite limits:**
> \[
> \infty-\infty,\qquad 0\cdot\infty,\qquad \frac{\infty}{\infty}.
> \]
> None of them can be resolved by the laws above — you must do algebra (factor, rationalize, common denominator). For example, \(\infty-\infty\) is **not** zero, \(0\cdot\infty\) is **not** zero, and \(\infty/\infty\) is **not** one.

---

## ⚖️ 2. Limit Laws

Suppose \(\lim_{x\to a} f(x)\) and \(\lim_{x\to a} g(x)\) both exist, and \(c\) is a constant.

| Law | Formula |
|---|---|
| Sum | \(\lim[f(x)+g(x)]=\lim f(x)+\lim g(x)\) |
| Difference | \(\lim[f(x)-g(x)]=\lim f(x)-\lim g(x)\) |
| Constant Multiple | \(\lim[c f(x)]=c\lim f(x)\) |
| Product | \(\lim[f(x)g(x)]=\lim f(x)\cdot\lim g(x)\) |
| Quotient | \(\displaystyle \lim\frac{f(x)}{g(x)}=\frac{\lim f(x)}{\lim g(x)}\), provided \(\lim g(x)\neq 0\) |
| Power | \(\lim[f(x)]^n=[\lim f(x)]^n\) |
| Root | \(\lim\sqrt[n]{f(x)}=\sqrt[n]{\lim f(x)}\) if defined |

**Stewart’s verbal version:** the limit of a sum is the sum of the limits; the limit of a product is the product of the limits; the limit of a quotient is the quotient of the limits, provided the denominator’s limit is not zero.

---

## 🛠️ 3. Techniques for Evaluating Limits

### 3.1 Direct Substitution

If \(f\) is continuous at \(a\), then

\[
\lim_{x\to a} f(x)=f(a).
\]

Always try this first.

### 3.2 Factoring and Canceling

If direct substitution gives \(0/0\), factor and cancel.

**Example:**

\[
\lim_{x\to 3}\frac{x^2-9}{x-3}
=\lim_{x\to 3}\frac{(x-3)(x+3)}{x-3}
=\lim_{x\to 3}(x+3)=6.
\]

### 3.3 Rationalizing

Multiply by the conjugate when square roots appear.

**Example:**

\[
\lim_{t\to 0}\frac{\sqrt{t+9}-3}{t}
=\lim_{t\to 0}\frac{1}{\sqrt{t+9}+3}
=\frac16.
\]

### 3.4 Squeeze Theorem

If

\[
f(x)\le g(x)\le h(x)
\]

near \(a\), and

\[
\lim_{x\to a}f(x)=\lim_{x\to a}h(x)=L,
\]

then

\[
\lim_{x\to a}g(x)=L.
\]

<svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Squeeze theorem: g is trapped between f and h">
  <line x1="50" y1="240" x2="420" y2="240" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="30" x2="60" y2="260" stroke="currentColor" stroke-width="1.5"/>
  <!-- h: upper bound (∨ shape, touches (230,140)) -->
  <path d="M 110 50 Q 230 230 350 50" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- f: lower bound (∧ shape, touches (230,140)) -->
  <path d="M 110 230 Q 230 50 350 230" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- g: squeezed, horizontal at L -->
  <line x1="110" y1="140" x2="350" y2="140" stroke="currentColor" stroke-width="2.5"/>
  <!-- point (a, L) -->
  <circle cx="230" cy="140" r="3.5" fill="currentColor"/>
  <text x="236" y="135" font-size="11" fill="currentColor">(a, L)</text>
  <!-- labels -->
  <text x="355" y="45" font-size="12" fill="currentColor">h(x)</text>
  <text x="355" y="145" font-size="12" fill="currentColor">g(x)</text>
  <text x="355" y="235" font-size="12" fill="currentColor">f(x)</text>
  <text x="55" y="40" font-size="12" fill="currentColor">y</text>
  <text x="410" y="258" font-size="12" fill="currentColor">x</text>
  <text x="230" y="272" font-size="11" fill="currentColor" text-anchor="middle">f ≤ g ≤ h and lim f = lim h = L  ⇒  lim g = L</text>
</svg>

**Classic use:**

\[
\lim_{x\to 0}x^2\sin\frac1x=0
\]

because

\[
-x^2\le x^2\sin\frac1x\le x^2.
\]

---

## 🎯 4. Precise Definition of a Limit

\[
\boxed{
\lim_{x\to a}f(x)=L
\iff
\forall \varepsilon>0,\ \exists \delta>0
\text{ such that }
0<|x-a|<\delta \implies |f(x)-L|<\varepsilon
}
\]

**How to find \(\delta\):** Do scratch work. Start with the goal \(|f(x)-L|<\varepsilon\), manipulate it into the form \(|x-a|<\text{something}\), then choose \(\delta\) as that “something” (or a smaller safe value).

<svg viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Epsilon-delta definition illustrated with a line">
  <!-- axes -->
  <line x1="60" y1="280" x2="440" y2="280" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="40" x2="80" y2="300" stroke="currentColor" stroke-width="1.5"/>
  <!-- horizontal band (L - epsilon, L + epsilon) -->
  <rect x="80" y="100" width="360" height="80" fill="currentColor" fill-opacity="0.08" stroke="none"/>
  <line x1="80" y1="100" x2="440" y2="100" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <line x1="80" y1="180" x2="440" y2="180" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <text x="445" y="98" font-size="11" fill="currentColor">L + ε</text>
  <text x="445" y="184" font-size="11" fill="currentColor">L − ε</text>
  <!-- vertical band (a - delta, a + delta) -->
  <rect x="200" y="40" width="80" height="240" fill="currentColor" fill-opacity="0.08" stroke="none"/>
  <line x1="200" y1="40" x2="200" y2="280" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <line x1="280" y1="40" x2="280" y2="280" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <text x="192" y="34" font-size="11" fill="currentColor">a − δ</text>
  <text x="278" y="34" font-size="11" fill="currentColor">a + δ</text>
  <!-- line y = 3x - 1 drawn schematically -->
  <line x1="140" y1="240" x2="340" y2="40" stroke="currentColor" stroke-width="2.2"/>
  <!-- point (a, L) -->
  <circle cx="240" cy="140" r="4" fill="currentColor"/>
  <text x="246" y="134" font-size="12" fill="currentColor">(a, L)</text>
  <!-- labels -->
  <text x="75" y="50" font-size="12" fill="currentColor">y</text>
  <text x="432" y="300" font-size="12" fill="currentColor">x</text>
  <text x="240" y="330" font-size="11" fill="currentColor" text-anchor="middle">The line exits the horizontal band exactly at x = a ± δ</text>
</svg>

The picture shows: the vertical band \([a-\delta, a+\delta]\) is wide enough that the graph inside it stays inside the horizontal band \([L-\varepsilon, L+\varepsilon]\).

### Worked Proof: \(\displaystyle \lim_{x\to 1}(3x-1)=2\)

**Scratch work:**

\[
|(3x-1)-2|<\varepsilon
\implies |3x-3|<\varepsilon
\implies 3|x-1|<\varepsilon
\implies |x-1|<\frac{\varepsilon}{3}.
\]

So choose \(\delta=\varepsilon/3\).

**Formal proof.** Let \(\varepsilon>0\). Choose \(\delta=\varepsilon/3\). If \(0<|x-1|<\delta\), then

\[
|(3x-1)-2|
=|3x-3|
=3|x-1|
<3\delta
=3\left(\frac{\varepsilon}{3}\right)
=\varepsilon.
\]

Therefore,

\[
\boxed{\lim_{x\to 1}(3x-1)=2}.
\]

---

## 🔗 5. Continuity

A function \(f\) is **continuous at \(a\)** if

\[
\lim_{x\to a}f(x)=f(a).
\]

This requires:

1. \(f(a)\) is defined.
2. \(\lim_{x\to a}f(x)\) exists.
3. The limit equals \(f(a)\).

### Intermediate Value Theorem

If \(f\) is continuous on \([a,b]\) and \(N\) is between \(f(a)\) and \(f(b)\), then there exists \(c\in(a,b)\) such that

\[
f(c)=N.
\]

---

## 🌌 6. Limits at Infinity and Horizontal Asymptotes

### 6.0 Definition

\[
\lim_{x\to\infty}f(x)=L
\]

means: for every \(\varepsilon>0\) there is a number \(N\) such that

\[
x>N \implies |f(x)-L|<\varepsilon.
\]

Similarly, \(\displaystyle \lim_{x\to-\infty}f(x)=L\) means: for every \(\varepsilon>0\) there is \(N\) such that \(x<N\implies |f(x)-L|<\varepsilon\).

**Horizontal asymptote.** The line \(y=L\) is a horizontal asymptote of \(y=f(x)\) if

\[
\lim_{x\to\infty}f(x)=L
\quad\text{or}\quad
\lim_{x\to-\infty}f(x)=L.
\]

A function can have **at most two** horizontal asymptotes (one for each direction).

<svg viewBox="0 0 440 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Horizontal asymptote y equals L">
  <line x1="40" y1="220" x2="430" y2="220" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="20" x2="60" y2="240" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="90" x2="430" y2="90" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="434" y="94" font-size="12" fill="currentColor">y = L</text>
  <path d="M 60 200 C 140 195 220 150 300 105 C 340 96 380 92 425 90" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <text x="52" y="30" font-size="12" fill="currentColor">y</text>
  <text x="425" y="238" font-size="12" fill="currentColor">x</text>
  <text x="250" y="252" font-size="11" fill="currentColor" text-anchor="middle">lim f(x) = L as x → ∞</text>
</svg>

### 6.1 Limit Laws at Infinity

If \(\lim_{x\to\infty}f(x)=L\) and \(\lim_{x\to\infty}g(x)=M\) both **exist** (both finite), then all the standard limit laws of §2 hold unchanged:

| Law | Result |
|---|---|
| Sum | \(L+M\) |
| Difference | \(L-M\) |
| Constant multiple | \(cL\) |
| Product | \(LM\) |
| Quotient | \(L/M\), provided \(M\neq 0\) |
| Power | \(L^n\) |
| Root | \(\sqrt[n]{L}\), provided the root is defined |

The same laws hold verbatim for \(x\to-\infty\).

### 6.2 Basic Limits at Infinity

For \(r>0\) (with \(x^r\) defined for large \(|x|\)):

\[
\lim_{x\to\infty}\frac{1}{x^r}=0,
\qquad
\lim_{x\to-\infty}\frac{1}{x^r}=0.
\]

(The second holds when \(x^r\) is defined for large negative \(x\), e.g. \(r=p/q\) with \(q\) odd.)

For \(r>0\):

\[
\lim_{x\to\infty}x^r=\infty,
\qquad
\lim_{x\to-\infty}x^r=
\begin{cases}
+\infty, & r \text{ even, or } r=p/q \text{ with } p \text{ even (after simplifying)},\\
-\infty, & r \text{ odd}.
\end{cases}
\]

**Transcendental limits worth memorizing:**

| Limit | Value |
|---|---|
| \(\lim_{x\to\infty}e^x\) | \(+\infty\) |
| \(\lim_{x\to-\infty}e^x\) | \(0\) |
| \(\lim_{x\to\infty}e^{-x}\) | \(0\) |
| \(\lim_{x\to-\infty}e^{-x}\) | \(+\infty\) |
| \(\lim_{x\to\infty}\ln x\) | \(+\infty\) |
| \(\lim_{x\to 0^+}\ln x\) | \(-\infty\) |
| \(\lim_{x\to\infty}\arctan x\) | \(\pi/2\) |
| \(\lim_{x\to-\infty}\arctan x\) | \(-\pi/2\) |

### 6.3 Technique: Divide by the Highest Power

For rational functions, divide numerator and denominator by \(x^n\), where \(n\) is the highest power of \(x\) in the denominator, then use \(\lim_{x\to\pm\infty}1/x^r=0\).

**Example.**

\[
\lim_{x\to\infty}\frac{3x^2-x+2}{5x^2+4x-1}
=\lim_{x\to\infty}\frac{3-\tfrac{1}{x}+\tfrac{2}{x^2}}{5+\tfrac{4}{x}-\tfrac{1}{x^2}}
=\frac{3}{5}.
\]

### 6.4 End Behavior of Rational Functions

| Degree comparison | Limit as \(x\to\pm\infty\) |
|---|---|
| deg(top) < deg(bottom) | \(0\) |
| deg(top) = deg(bottom) | ratio of leading coefficients |
| deg(top) > deg(bottom) | \(\pm\infty\) (sign from leading terms) |

### 6.5 Squeeze Theorem at Infinity

If

\[
f(x)\le g(x)\le h(x)\quad \text{for all } x>N
\]

and

\[
\lim_{x\to\infty}f(x)=\lim_{x\to\infty}h(x)=L,
\]

then

\[
\lim_{x\to\infty}g(x)=L.
\]

The same holds for \(x\to-\infty\) with “for all \(x<N\).”

**Example.** Since \(-1/x\le (\sin x)/x\le 1/x\) for \(x>0\) and both outer expressions \(\to 0\),

\[
\lim_{x\to\infty}\frac{\sin x}{x}=0.
\]

### 6.6 Infinite Limits at Infinity

If \(f(x)\) grows without bound as \(x\to\infty\), we write

\[
\lim_{x\to\infty}f(x)=\infty,
\]

which means: for every \(M>0\) there is \(N\) such that \(x>N\implies f(x)>M\).

**Standard examples:**

\[
\lim_{x\to\infty}x^n=\infty \quad (n>0),
\qquad
\lim_{x\to\infty}e^x=\infty,
\qquad
\lim_{x\to\infty}\ln x=\infty.
\]

The infinite-limit laws from §1.2 carry over verbatim, with “eventually for large \(x\)” replacing “near \(a\).”

### 6.7 Indeterminate Forms at Infinity

The main indeterminate forms that arise when \(x\to\pm\infty\) are

\[
\frac{\infty}{\infty},\qquad \infty-\infty,\qquad 0\cdot\infty.
\]

**Resolution strategies:**

| Form | Strategy |
|---|---|
| \(\infty/\infty\) | divide by highest power; use algebra |
| \(\infty-\infty\) | factor, rationalize, or find a common denominator |
| \(0\cdot\infty\) | rewrite as a quotient to get \(0/0\) or \(\infty/\infty\) |

### 6.8 Worked Examples

**Example 1 (rational).**

\[
\lim_{x\to\infty}\frac{3x^2-x+2}{5x^2+4x-1}=\frac{3}{5}.
\]

**Example 2 (square-root difference).**

\[
\lim_{x\to\infty}\left(\sqrt{x^2+1}-x\right)
=\lim_{x\to\infty}\frac{1}{\sqrt{x^2+1}+x}=0.
\]

**Example 3 (negative infinity, sign matters).**

\[
\lim_{x\to-\infty}\left(\sqrt{x^2+x+1}+x\right)
=\lim_{x\to-\infty}\frac{x+1}{\sqrt{x^2+x+1}-x}.
\]

For \(x\to-\infty\): numerator \(\sim x\) and denominator \(\sim |x|-x=-2x\), so the limit is

\[
\frac{x}{-2x}=-\frac12.
\]

**Example 4 (\(\infty-\infty\)).**

\[
\lim_{x\to 0^+}\left(\frac{1}{x}-\frac{1}{x^2}\right)
=\lim_{x\to 0^+}\frac{x-1}{x^2}=-\infty,
\]

because the numerator \(\to -1<0\) and the denominator \(\to 0^+\).

---

## 💡 7. Tips, Tricks, and Common Mistakes

| # | Tip / Trick |
|---|---|
| 1 | For \(\varepsilon\)-\(\delta\) proofs, do scratch work first. |
| 2 | Try direct substitution first. |
| 3 | If you get \(0/0\), factor, rationalize, or simplify. |
| 4 | For square roots, multiply by the conjugate. |
| 5 | Check both one-sided limits before concluding a two-sided limit exists. |
| 6 | Use the Squeeze Theorem for oscillating functions such as \(\sin(1/x)\). |
| 7 | For limits at infinity, divide by the highest power of \(x\). |
| 8 | For \(x\to-\infty\) with \(\sqrt{x^2}\), replace \(\sqrt{x^2}=|x|=-x\). |
| 9 | For \(\infty-\infty\), rationalize or combine fractions before taking the limit. |

### Common Mistakes

- Thinking the limit equals the function value.
- Using the Quotient Law when the denominator’s limit is \(0\).
- Forgetting to check one-sided limits.
- Treating \(0/0\), \(\infty-\infty\), \(0\cdot\infty\), or \(\infty/\infty\) as final answers.
- Forgetting that \(\delta\) depends on \(\varepsilon\).
- Writing \(\sqrt{x^2}=x\) when \(x<0\) (it is \(|x|=-x\)).

---

## 🧩 8. Twelve Tricky Problems

### Problem 1 — Two circles and a limiting \(x\)-intercept

Let

\[
C:\ x^2+y^2=r^2,
\qquad
C':\ (x-1)^2+y^2=1.
\]

Take \(P=(0,r)\) on \(C\). Let \(Q\) be the intersection of \(C\) and \(C'\) above the \(x\)-axis. The line \(PQ\) meets the \(x\)-axis at \((R,0)\). Find

\[
\lim_{r\to0^+} R.
\]

<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two circles C and C prime, points P and Q, line PQ extended to x-axis at R approaching 4">
  <!-- axes -->
  <line x1="10" y1="200" x2="550" y2="200" stroke="currentColor" stroke-width="1.5"/>
  <line x1="140" y1="20" x2="140" y2="330" stroke="currentColor" stroke-width="1.5"/>
  <text x="553" y="196" font-size="13" fill="currentColor">x</text>
  <text x="146" y="26" font-size="13" fill="currentColor">y</text>

  <!-- tick at x = 4 -->
  <line x1="500" y1="195" x2="500" y2="205" stroke="currentColor" stroke-width="1.5"/>
  <text x="500" y="222" font-size="11" fill="currentColor" text-anchor="middle">4</text>

  <!-- Circle C -->
  <circle cx="140" cy="200" r="90" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="150" y="115" font-size="11" fill="currentColor">C: x² + y² = r²</text>

  <!-- Circle C' -->
  <circle cx="230" cy="200" r="90" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="286" y="112" font-size="11" fill="currentColor">C': (x−1)² + y² = 1</text>

  <!-- Line through P and R -->
  <line x1="140" y1="110" x2="545" y2="218" stroke="currentColor" stroke-width="1.8"/>

  <!-- Origin -->
  <circle cx="140" cy="200" r="2.5" fill="currentColor"/>
  <text x="116" y="215" font-size="12" fill="currentColor">O</text>

  <!-- P -->
  <circle cx="140" cy="110" r="4.5" fill="currentColor"/>
  <text x="148" y="104" font-size="12" fill="currentColor">P(0, r)</text>

  <!-- Q -->
  <circle cx="185" cy="122" r="4.5" fill="currentColor"/>
  <text x="192" y="118" font-size="12" fill="currentColor">Q</text>

  <!-- R -->
  <circle cx="476" cy="200" r="4.5" fill="currentColor"/>
  <text x="480" y="190" font-size="12" fill="currentColor">R</text>

  <!-- Annotation -->
  <text x="280" y="325" font-size="12" fill="currentColor" text-anchor="middle">as r → 0⁺, R → 4</text>
</svg>

<details>
<summary>Show solution</summary>

From \(C'\),

\[
(x-1)^2+y^2=1
\implies x^2-2x+1+y^2=1
\implies x^2+y^2=2x.
\]

On \(C\), \(x^2+y^2=r^2\). Hence

\[
r^2=2x
\implies x_Q=\frac{r^2}{2}.
\]

Then

\[
y_Q^2=r^2-x_Q^2
=r^2-\frac{r^4}{4}
=r^2\left(1-\frac{r^2}{4}\right).
\]

Since \(Q\) is above the \(x\)-axis,

\[
Q=\left(\frac{r^2}{2},\ r\sqrt{1-\frac{r^2}{4}}\right).
\]

The slope of \(PQ\) is

\[
m=\frac{y_Q-r}{x_Q-0}
=
\frac{2}{r}\left(\sqrt{1-\frac{r^2}{4}}-1\right).
\]

The line through \(P=(0,r)\) is \(y-r=mx\). Setting \(y=0\) gives

\[
R=-\frac{r}{m}
=
\frac{r^2}{2\left(1-\sqrt{1-\frac{r^2}{4}}\right)}.
\]

Rationalize:

\[
R
=
\frac{r^2\left(1+\sqrt{1-\frac{r^2}{4}}\right)}
{2\cdot \frac{r^2}{4}}
=
2\left(1+\sqrt{1-\frac{r^2}{4}}\right).
\]

Therefore,

\[
\lim_{r\to0^+}R
=
2(1+1)
=
\boxed{4}.
\]

</details>

---

### Problem 2 — Perpendicular bisector of \(OP\) on \(y=x^2\)

Let \(P=(x,x^2)\) be a point on \(y=x^2\), and let \(O=(0,0)\). Draw the line through the midpoint of \(OP\) perpendicular to \(OP\). This line meets the \(y\)-axis at \((0,b)\). Find

\[
\lim_{x\to0} b.
\]

<svg viewBox="0 0 540 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parabola y equals x squared, segment OP, midpoint M, perpendicular bisector meeting y-axis at b, approaching 1 over 2">
  <!-- axes -->
  <line x1="20" y1="340" x2="520" y2="340" stroke="currentColor" stroke-width="1.5"/>
  <line x1="100" y1="20" x2="100" y2="400" stroke="currentColor" stroke-width="1.5"/>
  <text x="523" y="336" font-size="13" fill="currentColor">x</text>
  <text x="106" y="26" font-size="13" fill="currentColor">y</text>

  <!-- limit line y = 1/2 -->
  <line x1="20" y1="240" x2="520" y2="240" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 4"/>
  <text x="523" y="244" font-size="11" fill="currentColor">y = 1/2</text>

  <!-- parabola y = x^2 -->
  <polyline points="100,340 120,338 140,332 160,322 180,308 200,290 220,268 240,242 260,212 280,178 300,140 320,98 340,52 350,28" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="356" y="32" font-size="11" fill="currentColor">y = x²</text>

  <!-- segment OP -->
  <line x1="100" y1="340" x2="300" y2="140" stroke="currentColor" stroke-width="2"/>

  <!-- perpendicular bisector through M -->
  <line x1="50" y1="90" x2="320" y2="360" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 4"/>

  <!-- Points -->
  <circle cx="100" cy="340" r="3" fill="currentColor"/>
  <text x="80" y="358" font-size="12" fill="currentColor">O</text>

  <circle cx="300" cy="140" r="4.5" fill="currentColor"/>
  <text x="306" y="135" font-size="12" fill="currentColor">P(x, x²)</text>

  <circle cx="200" cy="240" r="4.5" fill="currentColor"/>
  <text x="206" y="256" font-size="12" fill="currentColor">M</text>

  <circle cx="100" cy="140" r="4.5" fill="currentColor"/>
  <text x="78" y="135" font-size="12" fill="currentColor">(0, b)</text>

  <!-- Annotation -->
  <text x="270" y="398" font-size="12" fill="currentColor" text-anchor="middle">as x → 0, the intercept b → 1/2</text>
</svg>

<details>
<summary>Show solution</summary>

The midpoint of \(OP\) is

\[
M=\left(\frac{x}{2},\frac{x^2}{2}\right).
\]

The slope of \(OP\) is \(m_{OP}=x\), so the perpendicular slope is \(m_\perp=-1/x\). The perpendicular line through \(M\) is

\[
y-\frac{x^2}{2}
=
-\frac1x\left(X-\frac{x}{2}\right).
\]

At the \(y\)-axis, \(X=0\):

\[
b-\frac{x^2}{2}
=
\frac12
\implies
b=\frac{1+x^2}{2}.
\]

Therefore,

\[
\lim_{x\to0}b
=
\lim_{x\to0}\frac{1+x^2}{2}
=
\boxed{\frac12}.
\]

</details>

---

### Problem 3 — Piecewise one-sided limit

Let

\[
f(x)=
\begin{cases}
1, & -1<x<0,\\[4pt]
\dfrac{x^2}{x+1}, & 0<x\le 1,\\[6pt]
x+1, & x>1.
\end{cases}
\]

Find \(\lim_{x\to0^-}f(x)\), \(\lim_{x\to0^+}f(x)\), and decide whether \(\lim_{x\to0}f(x)\) exists.

<details>
<summary>Show solution</summary>

\[
\lim_{x\to0^-}f(x)=1,
\qquad
\lim_{x\to0^+}f(x)=\frac{0^2}{0+1}=0.
\]

Since \(1\neq 0\), the two-sided limit does **not** exist.

</details>

---

### Problem 4 — Squeeze Theorem

Evaluate

\[
\lim_{x\to0^+}\sqrt{x}\,e^{\sin(1/x)}.
\]

<details>
<summary>Show solution</summary>

Since \(-1\le \sin(1/x)\le 1\),

\[
e^{-1}\le e^{\sin(1/x)}\le e.
\]

Thus

\[
e^{-1}\sqrt{x}\le \sqrt{x}\,e^{\sin(1/x)}\le e\sqrt{x}.
\]

Both outer expressions tend to \(0\) as \(x\to0^+\). By the Squeeze Theorem,

\[
\boxed{0}.
\]

</details>

---

### Problem 5 — Cube-root rationalization

Evaluate

\[
\lim_{x\to8}\frac{\sqrt[3]{x}-2}{x-8}.
\]

<details>
<summary>Show solution</summary>

Use \(a^3-b^3=(a-b)(a^2+ab+b^2)\) with \(a=\sqrt[3]{x}\), \(b=2\):

\[
\frac{\sqrt[3]{x}-2}{x-8}
=
\frac{1}{\sqrt[3]{x^2}+2\sqrt[3]{x}+4}.
\]

As \(x\to8\),

\[
\frac{1}{4+4+4}
=
\boxed{\frac{1}{12}}.
\]

</details>

---

### Problem 6 — Limit at negative infinity

Evaluate

\[
\lim_{x\to-\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right).
\]

<details>
<summary>Show solution</summary>

Rationalize:

\[
\sqrt{x^2+x}-\sqrt{x^2-x}
=
\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}.
\]

For \(x<0\), \(\sqrt{x^2}=|x|=-x\). Divide numerator and denominator by \(-x\):

\[
\frac{2x/(-x)}{\sqrt{1+1/x}+\sqrt{1-1/x}}
=
\frac{-2}{\sqrt{1+0}+\sqrt{1-0}}
=
\boxed{-1}.
\]

</details>

---

### Problem 7 — Find a parameter

Find \(b\) such that

\[
\lim_{x\to-2}\frac{3x^2+15x+18}{x^2+bx-2}=-1.
\]

<details>
<summary>Show solution</summary>

Factor the numerator:

\[
3x^2+15x+18=3(x+2)(x+3).
\]

For the limit to exist, the denominator must also have factor \(x+2\). Write

\[
x^2+bx-2=(x+2)(x+c).
\]

Comparing constant terms: \(2c=-2\Rightarrow c=-1\). Comparing linear terms: \(c+2=b\Rightarrow b=1\). (Check: \((x+2)(x-1)=x^2+x-2\), so \(b=1\).)

Then

\[
\lim_{x\to-2}\frac{3(x+2)(x+3)}{(x+2)(x-1)}
=
\frac{3(1)}{-2-1}
=
-1.
\]

Hence

\[
\boxed{b=1}.
\]

</details>

---

### Problem 8 — Trig limit at infinity

Evaluate

\[
\lim_{x\to\infty}x\sin\frac{1}{x}.
\]

<details>
<summary>Show solution</summary>

Let \(u=1/x\). As \(x\to\infty\), \(u\to0^+\). Then

\[
x\sin\frac{1}{x}
=
\frac{\sin u}{u}
\to 1.
\]

Hence

\[
\boxed{1}.
\]

</details>

---

### Problem 9 — A \(1-\cos\) limit

Evaluate

\[
\lim_{x\to0}\frac{1-\cos x}{x^2}.
\]

<details>
<summary>Show solution</summary>

Multiply numerator and denominator by \(1+\cos x\):

\[
\frac{1-\cos x}{x^2}
=
\left(\frac{\sin x}{x}\right)^{\!2}\cdot\frac{1}{1+\cos x}.
\]

As \(x\to0\): \(\left(\dfrac{\sin x}{x}\right)^{\!2}\to 1\) and \(\dfrac{1}{1+\cos x}\to\dfrac12\). Hence

\[
\boxed{\frac{1}{2}}.
\]

</details>

---

### Problem 10 — Trigonometric limit

Evaluate

\[
\lim_{x\to0}\frac{\sin 7x}{x}.
\]

<details>
<summary>Show solution</summary>

\[
\frac{\sin 7x}{x}
=
7\cdot \frac{\sin 7x}{7x}
\to 7.
\]

Hence

\[
\boxed{7}.
\]

</details>

---

### Problem 11 — Absolute value

Evaluate

\[
\lim_{x\to0}\frac{|x|}{x}.
\]

<details>
<summary>Show solution</summary>

For \(x>0\), \(|x|/x=1\); for \(x<0\), \(|x|/x=-1\). The one-sided limits differ, so the limit **does not exist**.

</details>

---

### Problem 12 — \(\varepsilon\)-\(\delta\) proof for a quadratic

Prove that

\[
\lim_{x\to3}(x^2-2x)=3.
\]

<details>
<summary>Show solution</summary>

Factor:

\[
|x^2-2x-3|
=
|(x-3)(x+1)|
=
|x-3||x+1|.
\]

First restrict \(|x-3|<1\). Then \(2<x<4\), so \(|x+1|<5\). Choose

\[
\delta=\min\left(1,\frac{\varepsilon}{5}\right).
\]

If \(0<|x-3|<\delta\), then

\[
|x^2-2x-3|
<
5\cdot\frac{\varepsilon}{5}
=
\varepsilon.
\]

Therefore,

\[
\boxed{\lim_{x\to3}(x^2-2x)=3}.
\]

</details>

---

## 🏛️ 9. Three Problems from Famous Universities

### 🏛️ MIT — 18.01 Single Variable Calculus

Prove using the \(\varepsilon\)-\(\delta\) definition that

\[
\lim_{x\to4}(x+2)=6.
\]

<details>
<summary>Show solution</summary>

Let \(\varepsilon>0\). Choose \(\delta=\varepsilon\). If

\[
0<|x-4|<\delta,
\]

then

\[
|(x+2)-6|
=
|x-4|
<
\delta
=
\varepsilon.
\]

Therefore,

\[
\boxed{\lim_{x\to4}(x+2)=6}.
\]

</details>

---

### 🏛️ UC Berkeley — Math 1A Calculus

Evaluate

\[
\lim_{x\to4}\frac{\frac{1}{\sqrt{x}}-\frac12}{x-4}.
\]

<details>
<summary>Show solution</summary>

Combine the numerator:

\[
\frac{\frac{1}{\sqrt{x}}-\frac12}{x-4}
=
\frac{2-\sqrt{x}}{2\sqrt{x}(x-4)}.
\]

Multiply by the conjugate \(2+\sqrt{x}\):

\[
=
\frac{4-x}{2\sqrt{x}(x-4)(2+\sqrt{x})}
=
\frac{-(x-4)}{2\sqrt{x}(x-4)(2+\sqrt{x})}
=
\frac{-1}{2\sqrt{x}(2+\sqrt{x})}.
\]

As \(x\to4\),

\[
\frac{-1}{2\cdot2\cdot(2+2)}
=
\boxed{-\frac{1}{16}}.
\]

</details>

---

### 🏛️ Simon Fraser University — Calculus I Final Exam Collection

Suppose \(f(x)\) satisfies

\[
6-|x-4|\le f(x)\le 6+|x-4|
\]

near \(x=4\). Evaluate

\[
\lim_{x\to4}f(x).
\]

<details>
<summary>Show solution</summary>

Both outer expressions approach \(6\) as \(x\to4\):

\[
\lim_{x\to4}\bigl(6-|x-4|\bigr)=6,
\qquad
\lim_{x\to4}\bigl(6+|x-4|\bigr)=6.
\]

By the Squeeze Theorem,

\[
\boxed{\lim_{x\to4}f(x)=6}.
\]

</details>

---

## 📋 10. Quick-Reference Summary

| Concept | Key statement |
|---|---|
| Two-sided limit | \(\lim_{x\to a}f(x)=L\) |
| One-sided limits | \(\lim_{x\to a^-}f(x)=L\), \(\lim_{x\to a^+}f(x)=L\) |
| Existence criterion | \(\lim_{x\to a}f(x)=L \iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L\) |
| Infinite limit at \(a\) | \(\lim_{x\to a}f(x)=\pm\infty\) ⇒ \(x=a\) is a vertical asymptote |
| Infinite limit laws | \(\infty+L=\infty\); \(\infty\cdot L=\operatorname{sgn}(L)\infty\); \(L/\infty=0\); \(L/0^+=\operatorname{sgn}(L)\infty\) |
| Infinite indeterminates | \(\infty-\infty\), \(0\cdot\infty\), \(\infty/\infty\) (must be resolved) |
| Precise definition | \(\forall\varepsilon>0,\exists\delta>0:0<|x-a|<\delta\implies|f(x)-L|<\varepsilon\) |
| Direct substitution | If \(f\) continuous at \(a\), then \(\lim_{x\to a}f(x)=f(a)\) |
| Indeterminate form | \(0/0\) means more algebra is needed |
| Squeeze Theorem | \(f\le g\le h\), \(\lim f=\lim h=L\implies\lim g=L\) |
| Continuity at \(a\) | \(\lim_{x\to a}f(x)=f(a)\) |
| IVT | Continuous \(f\) takes every intermediate value |
| Limit at infinity | \(\lim_{x\to\infty}f(x)=L\) ⇒ \(y=L\) is a horizontal asymptote |
| Basic limit at infinity | \(\lim_{x\to\pm\infty}1/x^r=0\) for \(r>0\) |
| Limit laws at infinity | Same as finite laws, provided each limit exists and is finite |
| Squeeze at infinity | \(f\le g\le h\), both outer \(\to L\) ⇒ \(g\to L\) |
| End behavior | deg(top) < deg(bottom) ⇒ 0; equal ⇒ ratio of leading coefficients; greater ⇒ \(\pm\infty\) |
| Horizontal asymptote | \(y=L\) if \(\lim_{x\to\pm\infty}f(x)=L\) |
| Vertical asymptote | \(x=a\) if \(\lim_{x\to a}f(x)=\pm\infty\) |

> **For CE majors:** Limits are the foundation for derivatives, integrals, continuity, and numerical methods. Master the \(\varepsilon\)-\(\delta\) definition early — it pays off later.