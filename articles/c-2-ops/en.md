---
title: C/2 - Operators & Operands — Making Values Work
date: 2026-12-19
excerpt: A careful tour of C operators — arithmetic, assignment, increment/decrement, logical, bitwise, shifts, comma, and precedence — with practical tips, tricks, and the traps that bite.
---

# Operators & Operands — Making Values Work

> *Variables store values. Operators make them do something.*

In the last article, we taught programs to **repeat**. Now we teach values to **transform**. An **operand** is the value being worked on; an **operator** is the symbol that says what to do. In `a + b`, `a` and `b` are operands, and `+` is the operator. Together they form an **expression**.

C has a small but sharp set of operators. They are powerful because they map closely to what the CPU actually does — and dangerous for the same reason. This article walks through the families, then focuses on the tricks and traps that matter in real code.

---

## The Operator Families

| Family | Operators | Example |
|---|---|---|
| Arithmetic | `+ - * / %`, unary `+ -` | `a + b`, `-x` |
| Assignment | `= += -= *= /= %= &= ^= \|= <<= >>=` | `x += 5` |
| Increment / decrement | `++ --` | `i++`, `--j` |
| Relational | `< <= > >=` | `a < b` |
| Equality | `== !=` | `a == b` |
| Logical | `&& \|\| !` | `p && p->next` |
| Bitwise | `& \| ^ ~` | `flags & MASK` |
| Shift | `<< >>` | `1u << 3` |
| Conditional | `?:` | `x ? a : b` |
| Comma | `,` | `i = 0, j = 1` |
| Size / cast | `sizeof`, `(type)` | `sizeof(int)`, `(double)x` |

> **💡 Tip:** Learn the **families**, not just the symbols. Most bugs come from mixing families without parentheses — especially bitwise with comparison, and shift with arithmetic.

---

## Arithmetic: `+ - * / %`

```c
int a = 7, b = 2;
printf("%d\n", a + b);   // 9
printf("%d\n", a - b);   // 5
printf("%d\n", a * b);   // 14
printf("%d\n", a / b);   // 3  — integer division
printf("%d\n", a % b);   // 1  — remainder
```

### Integer Division Truncates Toward Zero

Since C99, integer division discards the fractional part **toward zero**:

```c
printf("%d\n", -7 / 2);   // -3
printf("%d\n",  7 / -2);  // -3
```

The `%` operator follows the same rule: the sign of the remainder matches the **dividend**:

```c
printf("%d\n", -7 % 3);   // -1
printf("%d\n",  7 % -3);  //  1
```

> **🎯 Trick:** To get a non-negative remainder for a positive modulus, adjust it:
> ```c
> int r = a % m;
> if (r < 0) r += m;
> ```

> **⚠️ Watch out:** Division or modulo by zero is **undefined behavior**. Also, `INT_MIN / -1` is undefined because the quotient is not representable.

### Signed Overflow Is Undefined — Unsigned Wraps

```c
int big = INT_MAX;
big + 1;                 // ❌ undefined behavior
```

```c
unsigned u = UINT_MAX;
u + 1;                   // ✅ defined — wraps to 0
```

Unsigned arithmetic is defined modulo `2^N`. Signed overflow is not — the optimizer may assume it never happens. Do not rely on signed wraparound.

> **💡 Tip:** Use `unsigned` for hash functions, bit masks, and counters that are allowed to wrap. Use signed for ordinary arithmetic.

---

## Unary `+`, `-`, `!`, `~`

Unary operators take one operand.

```c
int x = 5;
printf("%d\n", -x);   // -5
printf("%d\n", +x);   //  5
printf("%d\n", !x);   //  0  — logical NOT
printf("%d\n", ~x);   // -6  — bitwise complement
```

- `!` turns any nonzero value into `0`, and `0` into `1`.
- `~` flips every bit. It is **not** logical NOT.

```c
!0   // 1
!5   // 0
~0   // -1
~5   // -6
```

> **🎯 Trick:** `!!x` normalizes any scalar to `0` or `1`. Useful when you need a true boolean value.

> **⚠️ Watch out:** Unary minus on an unsigned type wraps:
> ```c
> unsigned u = 1;
> printf("%u\n", -u);   // UINT_MAX
> ```

---

## Assignment and Compound Assignment

Assignment is **right-associative**:

```c
a = b = c;        // a = (b = c)
```

Assignment is also an **expression** — it returns the assigned value. That is why this works:

```c
while ((c = getchar()) != EOF) { ... }
```

But it is also why this bug is common:

```c
if (x = 5) { ... }   // ❌ assigns 5, always true
if (x == 5) { ... }  // ✅ comparison
```

> **🎯 Trick:** Write the constant on the left when it helps: `if (5 == x)`. The compiler catches accidental assignment.

### `+=` Evaluates the Left Side Once

`x += y` is roughly `x = x + y`, but the left-hand side is evaluated **only once**:

```c
a[i++] += 5;   // i is incremented once
```

> **💡 Tip:** Compound assignment is convenient, but when the left side has side effects, the code becomes hard to reason about. Prefer separate statements.

### Compound Assignment Converts Back

`x += y` performs the operation, then converts the result back to the type of `x`:

```c
int x = 10;
x *= 2.5;        // x = (int)(10 * 2.5) = 25
```

```c
unsigned char c = 250;
c += 10;         // result converted to unsigned char — wraps
```

> **⚠️ Watch out:** With `-Wconversion`, GCC warns about many implicit narrowing conversions. Turn it on.

---

## Increment and Decrement: `++` and `--`

```c
int i = 5;
printf("%d\n", ++i);   // 6 — increment, then use
printf("%d\n", i++);   // 6 — use, then increment; i becomes 7
```

- **Prefix** `++i`: increment first, then yield the new value.
- **Postfix** `i++`: yield the old value, then increment.

### Do Not Modify the Same Object Twice in One Expression

```c
i = i++;        // ❌ undefined behavior
i++ + i++;      // ❌ undefined behavior
foo(i++, i++);  // ❌ undefined behavior
```

Between sequence points — in C11 terms, between sequenced evaluations — modifying the same object twice, or modifying and reading it without sequencing, is undefined.

> **🎯 Trick:** Keep side effects on **separate statements**. If you need both an old and a new value, store the old one first:
> ```c
> int old = i;
> i++;
> ```

### `*p++` vs `(*p)++`

Postfix `++` binds tighter than unary `*`:

```c
int a[] = {10, 20};
int *p = a;

int x = *p++;    // x = 10; p now points to a[1]
(*p)++;          // a[1] becomes 21
```

> **⚠️ Watch out:** `*p++` increments the **pointer**, not the value. Use parentheses when you mean the value: `(*p)++`.

---

## Relational, Equality, and Logical

Relational and equality operators produce `int` values `0` or `1`:

```c
printf("%d\n", 3 < 5);    // 1
printf("%d\n", 3 == 5);   // 0
```

Logical operators `&&` and `||` also produce `0` or `1` — **not** the operand value:

```c
printf("%d\n", 5 && 7);   // 1
printf("%d\n", 5 || 0);   // 1
```

### Short-Circuit Evaluation

- `&&` evaluates the right side **only if** the left side is true.
- `||` evaluates the right side **only if** the left side is false.

```c
if (ptr != NULL && ptr->value > 0) { ... }
```

If `ptr` is null, `ptr->value` is never evaluated.

> **⚠️ Watch out:** Side effects in the right operand may be **skipped**. SEI CERT warns against side effects in short-circuit operands for exactly this reason.

```c
if (i >= 0 && i++ <= max) { ... }   // i++ may not run
```

> **🎯 Trick:** Put the **cheap** and **likely-false** check on the left of `&&`, and the **cheap** and **likely-true** check on the left of `||`. This is both a safety and performance habit.

### Chained Comparisons Do Not Work

```c
if (a < b < c) { ... }   // ❌ parsed as (a < b) < c
```

`a < b` produces `0` or `1`, then that is compared with `c`. Write:

```c
if (a < b && b < c) { ... }   // ✅
```

---

## Bitwise Operators: `& | ^ ~`

Bitwise operators work on the individual bits of integer operands. They do **not** work on `float` or `double`.

```c
unsigned a = 0b1100;
unsigned b = 0b1010;

printf("%u\n", a & b);   // 0b1000  — AND
printf("%u\n", a | b);   // 0b1110  — OR
printf("%u\n", a ^ b);   // 0b0110  — XOR
printf("%u\n", ~a);      // bitwise complement
```

### Bitwise vs Logical — Do Not Confuse Them

| Expression | Result | Meaning |
|---|---|---|
| `5 & 7` | `5` | bitwise AND |
| `5 && 7` | `1` | logical AND |
| `5 \| 7` | `7` | bitwise OR |
| `5 \|\| 7` | `1` | logical OR |
| `~5` | `-6` | bitwise complement |
| `!5` | `0` | logical NOT |

> **⚠️ Watch out:** `&` and `|` do **not** short-circuit. Both sides are always evaluated. Do not use them for conditions with side effects.

### The Precedence Trap

Bitwise `&` has **lower** precedence than `==`. This is wrong:

```c
if (flags & MASK == 0) { ... }   // ❌ parsed as flags & (MASK == 0)
```

Write:

```c
if ((flags & MASK) == 0) { ... } // ✅
```

> **🎯 Trick:** Parenthesize every bitwise expression that is mixed with a comparison. Always.

### `~` Promotes Small Types

`~` promotes `char` and `short` to `int` before flipping bits:

```c
unsigned char c = 0;
printf("%d\n", ~c);   // -1, not 255
```

If you need an 8-bit complement, cast back:

```c
unsigned char mask = (unsigned char)~c;
```

> **💡 Tip:** Use `uint32_t` or `uint64_t` for bit manipulation. They have exact width and no surprises.

### XOR Swap — Do Not Use It

The famous trick:

```c
a ^= b;
b ^= a;
a ^= b;
```

fails if `a` and `b` refer to the **same object** — it zeroes the value — and it is not faster on modern CPUs.

> **🎯 Trick:** Use a temporary variable. Clear beats clever.

### Useful Bit Tricks

```c
unsigned x = 0b101100;

x & (x - 1);    // clears the lowest set bit
x & -x;         // isolates the lowest set bit (unsigned)
```

Power-of-two test:

```c
int is_power_of_two(unsigned x) {
    return x != 0 && (x & (x - 1)) == 0;
}
```

> **⚠️ Watch out:** These tricks assume unsigned arithmetic. On signed types, `-x` or `x - 1` can overflow into undefined behavior.

---

## Shift Operators: `<<` and `>>`

```c
unsigned x = 1u << 3;   // 8
unsigned y = 16u >> 2;  // 4
```

- `<<` shifts bits left.
- `>>` shifts bits right.

### Shift Rules You Must Respect

1. **Shift count must be non-negative and less than the width** of the promoted left operand. Otherwise: undefined behavior.
2. **Left-shifting a negative signed value** is undefined.
3. **Left-shifting a signed value** is undefined if the result is not representable.
4. **Right-shifting a negative signed value** is implementation-defined — usually arithmetic shift, but not portable.

> **⚠️ Watch out:** `1 << 31` on a 32-bit `int` is undefined behavior. Use `1u << 31` for unsigned bit 31.

> **💡 Tip:** Use shifts on `unsigned` types only. For masks:

```c
unsigned mask = (1u << n) - 1u;   // n must be < width
```

> **⚠️ Watch out:** `1 << n` can overflow signed `int`. `1u << n` is unsigned.

### Shift Precedence

Shift operators bind **lower** than `+` and `-`, but **higher** than relational operators:

```c
1 << 2 + 1    // parsed as 1 << (2 + 1), not (1 << 2) + 1
```

Parenthesize when mixing:

```c
(1u << n) + 1u
```

---

## Conditional `?:` and Comma `,`

### Conditional Operator

```c
int max = (a > b) ? a : b;
```

The conditional operator is an **expression**, so it returns a value. It short-circuits: only the chosen branch is evaluated. It has lower precedence than `||` and higher than assignment.

> **💡 Tip:** Use `?:` for short value choices, not for nested decision trees. Nested ternaries are harder to read than `if/else if`.

### Comma Operator

The comma operator evaluates the left expression, then the right expression, and yields the value of the **right** expression:

```c
int x = (1, 2, 3);   // x = 3
```

It is useful in a `for` header:

```c
for (int i = 0, j = 10; i < j; i++, j--) { ... }
```

> **⚠️ Watch out:** The comma in `f(a, b)` is an **argument separator**, not the comma operator. The order of evaluation of function arguments is unspecified.

> **⚠️ Trap:** `x = 1, 2` assigns `1` to `x`, then evaluates `2` and discards it. If you meant `x = 2`, write `x = (1, 2)` — but prefer clarity.

---

## Precedence and Associativity — The Short Table

Lower number = binds tighter.

| Level | Operators | Associativity |
|---:|---|---|
| 1 | postfix `() [] -> . ++ --` | left |
| 2 | unary `+ - ! ~ ++ -- * & sizeof` cast | right |
| 3 | `* / %` | left |
| 4 | `+ -` | left |
| 5 | `<< >>` | left |
| 6 | `< <= > >=` | left |
| 7 | `== !=` | left |
| 8 | `&` | left |
| 9 | `^` | left |
| 10 | `\|` | left |
| 11 | `&&` | left |
| 12 | `\|\|` | left |
| 13 | `?:` | right |
| 14 | assignment `= += ...` | right |
| 15 | `,` | left |

> **💡 Tip:** Precedence does **not** determine evaluation order. `f() + g()` may call `f` first or `g` first. Only `&&`, `||`, `?:`, `,`, and function-call sequencing impose order.

> **🎯 Trick:** When mixing families — bitwise with comparison, shift with arithmetic, assignment with comparison — **parenthesize**. It costs nothing and prevents a whole class of bugs.

---

## Common Traps to Remember

> **⚠️ Trap 1 — `=` instead of `==`:**
> `if (x = 5)` assigns and is always true.

> **⚠️ Trap 2 — Chained comparison:**
> `a < b < c` is `(a < b) < c`, not a mathematical range.

> **⚠️ Trap 3 — Bitwise precedence:**
> `flags & MASK == 0` is `flags & (MASK == 0)`.

> **⚠️ Trap 4 — `&` vs `&&`:**
> `x & y` is bitwise; `x && y` is logical and short-circuits.

> **⚠️ Trap 5 — `~` vs `!`:**
> `~0` is `-1` (true), `!0` is `1` (true); they are not opposites.

> **⚠️ Trap 6 — Signed overflow:**
> `int` overflow is undefined; `unsigned` wraps.

> **⚠️ Trap 7 — Shift by too much:**
> `x << 32` on a 32-bit type is undefined.

> **⚠️ Trap 8 — Modifying twice:**
> `i = i++`, `i++ + i++` are undefined.

> **⚠️ Trap 9 — `*p++`:**
> Increments the pointer, not the value. Use `(*p)++`.

> **⚠️ Trap 10 — XOR swap:**
> Fails when both operands alias the same object.

> **🎯 Trick:** Compile with:
> ```bash
> gcc -Wall -Wextra -Wconversion -Wsign-conversion \
>     -Wshift-count-overflow -Wsequence-point \
>     -fsanitize=undefined -g program.c
> ```
> UBSan catches signed overflow, invalid shifts, and division by zero.

---

## Wrapping Up

You now know:

- **Operands** are values; **operators** transform them; together they form **expressions**.
- **Arithmetic** — integer division truncates toward zero; `%` follows the dividend; signed overflow is undefined; unsigned wraps.
- **Assignment** — right-associative; compound assignment evaluates the left side once and converts back.
- **`++` / `--`** — prefix vs postfix; never modify the same object twice in one expression.
- **Logical** — `&&` and `||` short-circuit and return `0` or `1`.
- **Bitwise** — `& | ^ ~` work on integers only; use unsigned; parenthesize before comparisons.
- **Shifts** — count must be in range; use `unsigned`; `1u << n`.
- **Precedence** — a guide to grouping, not evaluation order.

> **🚀 Challenge:** Write a small program that:
> 1. Sets, clears, toggles, and tests bit 3 of an `unsigned` variable.
> 2. Uses `x & (x - 1)` to clear the lowest set bit.
> 3. Implements `is_power_of_two`.
> 4. Prints `-7 / 2`, `-7 % 3`, and a corrected non-negative modulo.
> Compile with `-Wall -Wextra -Wconversion -fsanitize=undefined` and make sure zero warnings appear.

[In the next article](/?q=c-3-selection), we will explore **functions** — packaging logic into reusable, named blocks that take values in and return results out.

---

### Summary of fixes

| Table | Broken cell | Fixed cell |
|---|---|---|
| Operator Families | `` `&& || !` ``, `` `& | ^ ~` ``, `` `= += ... |= ...` `` | escaped pipes as `\|` |
| Bitwise vs Logical | `` `5 | 7` ``, `` `5 || 7` `` | escaped as `` `5 \| 7` ``, `` `5 \|\| 7` `` |
| Precedence | row 10 `` `|` ``, row 12 `` `||` `` | `` `\|` `` and `` `\|\|` `` |

**Rule to remember:** inside any Markdown table cell, a literal pipe must be written as `\|` — even inside backticks. Otherwise the renderer splits the cell and the table collapses into the wrong columns.