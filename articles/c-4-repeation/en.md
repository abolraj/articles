---
title: C/4 - Iteration Structures — Teaching Your Program to Repeat
date: 2026-12-19
excerpt: A practical guide to C loops — while, do-while, and for — with carefully researched tips, tricks, and pitfalls for writing loops that are correct, readable, and fast.
---

# Iteration Structures — Teaching Your Program to Repeat

> *A loop is a promise: do this again, and again, until the job is done. Write the promise carelessly, and the program will keep it forever.*

In the last article, we taught our programs to **choose**. Today we teach them to **repeat** — to walk through arrays, read input, search, count, and accumulate. C gives us three loop constructs: `while`, `do-while`, and `for`. They look similar, but each has a personality, a best use, and a set of traps that catch even experienced programmers.

---

## The Three Loops at a Glance

| Loop | When the condition is checked | Minimum executions | Best for |
|---|---|---|---|
| `while` | **Before** the body | 0 | Unknown iteration count; condition from outside |
| `do-while` | **After** the body | 1 | Must run at least once — menus, input validation |
| `for` | **Before** the body | 0 | Known iteration count; counter-driven loops |

> **💡 Tip:** The choice is not arbitrary. K&R put it plainly: if you already know how many times you want to execute the loop, the `for` loop is probably better; if the termination condition is imposed by the outside world — a user typing a character, a file ending — the `while` loop is more natural .

---

## `while` — The Pre-Tested Loop

```c
while (condition) {
    /* body */
}
```

The condition is evaluated **before** the body. If it is false on the first check, the body never runs.

```c
int n = 5;
while (n > 0) {
    printf("%d ", n);
    n--;
}
// prints: 5 4 3 2 1
```

> **⚠️ Watch out:** If the condition never becomes false, the loop never ends. Make sure something inside the body — or something the body waits for — changes the condition .

---

## `do-while` — The Post-Tested Loop

```c
do {
    /* body */
} while (condition);
```

The body runs **first**, then the condition is checked. This guarantees **at least one execution**, even if the condition is false from the start .

```c
int n;
do {
    printf("Enter a positive number: ");
    scanf("%d", &n);
} while (n <= 0);
```

This is the classic **input-validation** pattern: the prompt must appear at least once, and the loop repeats until the input is acceptable .

> **⚠️ The semicolon is mandatory.** `} while (condition);` — forgetting the final `;` is a common mistake .

> **🎯 Trick:** In `scanf(" %c", &cont)` for reading a character after a previous input, the **leading space** skips whitespace (including the leftover newline). Without it, `%c` may read the newline instead of your character .

---

## `for` — The Counter-Driven Loop

```c
for (initialization; condition; update) {
    /* body */
}
```

K&R defines its meaning precisely: `for (expr1; expr2; expr3)` is equivalent to:

```c
expr1;
while (expr2) {
    statement;
    expr3;
}
```

The `for` loop keeps the loop control — initialization, test, and update — **close together and visible at the top** .

```c
for (int i = 0; i < 10; i++) {
    printf("%d ", i);
}
```

### Omitting Parts — and the Infinite Loop

Any of the three parts can be omitted; the semicolons remain. If the test is absent, it is taken as **permanently true**:

```c
for (;;) {
    /* infinite loop — break or return inside */
}
```

This is the idiomatic C way to write “loop forever” .

> **⚠️ Watch out:** If you omit `expr1` or `expr3`, do it **on purpose**, not by accident. A missing update is one of the classic causes of an infinite loop .

---

## Tip 1 — Multiple Variables with the Comma Operator

The comma operator lets you put **several expressions where C expects one**. This is especially useful in a `for` header:

```c
for (int i = 0, j = 10; i < j; i++, j--) {
    printf("i=%d j=%d\n", i, j);
}
```

The initialization and update slots each hold one expression — the comma operator packs multiple assignments or increments into that single slot .

> **⚠️ Watch out:** This is the **comma operator**, not a declaration list. `int i = 0, j = 10;` works because it is a declaration; `i = 0, j = 10` in an expression slot works because of the comma operator. Mixing the two forms in the same slot is where confusion starts.

---

## Tip 2 — Declare the Loop Variable Inside `for`

Since C99, you can write:

```c
for (int i = 0; i < n; i++) {
    /* i exists only here */
}
```

The variable `i` is scoped to the loop. This limits its lifetime to exactly where it is needed — a practice recommended by coding standards because it prevents accidental use after the loop .

> **⚠️ Compatibility note:** This requires C99 or later. Older compilers (C89) reject it; compile with `-std=c99` or newer if needed .

---

## Tip 3 — Keep the Condition Honest

The condition slot should **ask a question**, not **change state**. Side effects in a condition are legal C, but they are easy to get wrong .

### The `getchar` Idiom — and Its Parentheses

```c
int c;
while ((c = getchar()) != EOF) {
    putchar(c);
}
```

This is a genuine C idiom: fetch the next character and compare it to `EOF` in one expression .

> **⚠️ The parentheses are not optional.** `while (c = getchar() != EOF)` parses as `c = (getchar() != EOF)`, so `c` receives `0` or `1` instead of a character. GCC warns: “suggest parentheses around assignment used as truth value” .

### Short-Circuit Can Skip Side Effects Entirely

```c
for (int i = 0; guard && probe(i); i++) {
    /* if guard is false, probe(i) is never called */
}
```

Because `&&` short-circuits, work on the right-hand side **quietly disappears** when the left-hand side is false .

> **💡 Rule of thumb:** The only side effect that belongs in a condition is **fetching the next value**. Everything else — acquiring resources, logging, changing state — goes inside the body .

---

## Tip 4 — Terminate with `<`, Not `!=`

This loop looks like it runs five times. It does not — it never terminates:

```c
for (size_t i = 1; i != 10; i += 2) {
    /* i = 1, 3, 5, 7, 9, 11, 13, ... forever */
}
```

Because `i` skips over `10`, the equality test never becomes false. Using a **relational operator** (`<`) guarantees termination:

```c
for (size_t i = 1; i <= 10; i += 2) {
    /* terminates */
}
```

The SEI CERT C Coding Standard explicitly recommends relational operators over equality operators for loop termination .

> **⚠️ Boundary case:** Comparing against `SIZE_MAX` with `<=` can still loop forever, because `SIZE_MAX` is the largest representable value. Compare against `SIZE_MAX - step` instead .

---

## Tip 5 — Unsigned Reverse Iteration Is a Trap

This looks natural. It is an **infinite loop**:

```c
for (unsigned int i = n - 1; i >= 0; i--) {
    /* i >= 0 is ALWAYS true for unsigned */
}
```

In unsigned arithmetic, `i >= 0` can never be false. When `i` reaches `0` and decrements, it wraps to `UINT_MAX` .

### The Fix

```c
for (unsigned int i = n; i-- > 0; ) {
    /* uses i-1 as the index */
}
```

Or, if you prefer clarity, use a **signed** counter:

```c
for (int i = (int)n - 1; i >= 0; i--) {
    /* safe */
}
```

> **💡 Tip:** The post-decrement condition `i-- > 0` compares the old value and then decrements — it is a safe, compact idiom for reverse iteration with unsigned types .

---

## Tip 6 — Never Call `strlen` in the Condition

```c
for (size_t i = 0; i < strlen(s); i++) {   // ❌ O(n²)
    ...
}
```

`strlen` scans the entire string for the terminating null **on every iteration**. GCC is not smart enough to know that the string cannot change, so the recomputation is forced .

### The Fixes

```c
/* Compute once */
for (size_t i = 0, len = strlen(s); i < len; i++) { ... }

/* Or walk the string directly */
for (const char *p = s; *p; p++) { ... }
```

Walking with a pointer until `*p == '\0'` is both simpler and avoids the repeated scan entirely .

---

## Tip 7 — Hoist Loop-Invariant Work

If a computation inside the loop does **not depend on the loop variable**, move it **before** the loop:

```c
// Before — recomputed every iteration
for (int i = 0; i < n; i++) {
    result += a * b + i;
}

// After — hoisted once
int ab = a * b;
for (int i = 0; i < n; i++) {
    result += ab + i;
}
```

This is **loop-invariant code motion** — the same idea as common-subexpression elimination, applied across the loop boundary .

> **💡 Tip:** Compilers do some of this automatically, but not always. When you see work inside a loop that clearly does not change, hoisting it is one of the safest, most portable optimizations you can make.

---

## Tip 8 — Count Down to Zero with `unsigned`

On many architectures, a countdown loop is **cheaper** than a counting-up loop. This incrementing version:

```c
for (int i = 1; i < n; i++) {
    fact *= i;
}
```

can be rewritten as:

```c
for (unsigned int i = n; i != 0; i--) {
    fact *= i;
}
```

The ARM compiler documentation shows why this matters: the `ADD` + `CMP` pair in the incrementing loop becomes a **single `SUBS` instruction** in the decrementing loop, and the limit variable no longer needs to stay live across the loop .

> **🎯 Trick:** Use `unsigned int` for counters that never go negative, and test for **equality to zero**. This is a well-known pattern for time-critical loops .

---

## Tip 9 — Fixed Loop Bounds Enable Unrolling

The compiler optimizes a loop far better when it **knows the trip count at compile time**:

```c
#define N 8
for (int i = 0; i < N; i++) { ... }   // fixed — compiler can unroll
```

versus:

```c
void f(int n) {
    for (int i = 0; i < n; i++) { ... }   // variable — compiler must be cautious
}
```

When the counter is a fixed value, the compiler has complete knowledge and can choose to **unroll the loop**, software-pipeline it, or otherwise maximize performance .

> **⚠️ Honest note:** Modern compilers are good at unrolling, but they are not perfect. Do not manually unroll unless profiling shows the loop is hot .

---

## Tip 10 — Merging Independent Loops

Two loops over the **same range** can sometimes be fused into one, halving the loop-control overhead:

```c
// Two loops
for (int i = 0; i < n; i++) { a[i] = ...; }
for (int i = 0; i < n; i++) { b[i] = ...; }

// One loop
for (int i = 0; i < n; i++) {
    a[i] = ...;
    b[i] = ...;
}
```

The TI compiler documentation notes that merging independent loops can speed up performance .

> **⚠️ Watch out:** Only merge loops that are truly independent — no cross-iteration dependencies and no early exits that differ between the two. When in doubt, keep them separate.

---

## Tip 11 — Escaping Nested Loops

A `break` inside a nested loop exits **only the innermost loop**. To leave both loops, you have three options:

1. **A flag:** set a boolean, check it in the outer condition.
2. **`goto`:** jump to a label after the loops — the cleanest single-line escape.
3. **`return`:** if the loops are inside a function, return directly.

```c
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        if (found(i, j)) {
            goto done;
        }
    }
}
done:
printf("finished\n");
```

Using `goto` to break out of nested loops is one of the few places where the C community widely accepts it, because the alternatives are more tangled .

> **💡 Tip:** If the search is inside a function, `return` is usually clearer than `goto`. Reserve `goto` for the case where you need to continue after the loops in the same function.

---

## Tip 12 — `continue` Behaves Differently in `for` vs `while`

In a `for` loop, `continue` jumps to the **update expression** and then the condition. In a `while` or `do-while` loop, it jumps directly to the **condition test** .

```c
for (int i = 0; i < 10; i++) {
    if (i == 4) continue;   // i++ still runs
    printf("%d ", i);
}
```

```c
int i = 0;
while (i < 10) {
    if (i == 4) {
        i++;                // must update manually!
        continue;
    }
    printf("%d ", i);
    i++;
}
```

> **⚠️ Watch out:** Forgetting the manual update before `continue` in a `while` loop creates an infinite loop. In a `for` loop, the update slot handles it for you.

---

## Tip 13 — The `do-while` Menu Pattern

The menu must appear **at least once**, and the loop must continue until the user chooses to exit:

```c
int choice;
do {
    printf("1. Play\n2. Scores\n3. Exit\n");
    scanf("%d", &choice);
    switch (choice) {
        case 1: play();      break;
        case 2: scores();    break;
        case 3: printf("Bye\n"); break;
        default: printf("Invalid\n");
    }
} while (choice != 3);
```

This is the textbook use case for `do-while` .

---

## Common Traps to Remember

> **⚠️ Trap 1 — Off-by-one with arrays:**
> ```c
> for (int i = 0; i <= n; i++)   // accesses a[n] — out of bounds!
> ```
> Arrays are 0-indexed; a loop over `n` elements must use `i < n` .

> **⚠️ Trap 2 — Missing update in `while`:**
> ```c
> while (i < 10) {
>     printf("%d", i);   // i never changes — infinite loop
> }
> ```

> **⚠️ Trap 3 — `for` with a side-effecting condition:**
> ```c
> for (int i = 0; i < strlen(s); i++)   // strlen every iteration
> ```

> **⚠️ Trap 4 — Unsigned reverse loop:**
> ```c
> for (unsigned i = n; i >= 0; i--)   // always true
> ```

> **⚠️ Trap 5 — Missing semicolon after `do-while`:**
> ```c
> do { ... } while (cond)   // compile error
> ```

> **🎯 Trick:** Compile with `-Wall -Wextra`. GCC will warn about many of these — off-by-one suspicious comparisons, unused updates, and misleading conditions.

---

## Wrapping Up

You now know:

- **`while`** — pre-tested, zero or more executions, ideal when the condition comes from outside.
- **`do-while`** — post-tested, at least one execution, ideal for menus and input validation.
- **`for`** — counter-driven, keeps initialization, test, and update together.
- **The comma operator** — pack multiple variables into a `for` header.
- **Condition hygiene** — side effects only for fetching; parentheses around assignment.
- **Termination discipline** — use `<`, not `!=`; beware unsigned reverse loops.
- **Performance** — hoist invariants, avoid `strlen` in conditions, count down with `unsigned`, and let fixed bounds enable unrolling.
- **Nested loops** — `break` leaves only the innermost; `goto` is acceptable for a clean escape.

> **🚀 Challenge:** Write a program that reads integers from the user until a negative number is entered. Use a `do-while` loop for the input, count how many were positive, compute their sum, and print the average with `%.2f`. Then refactor the loop to use a `for (;;)` with a `break` — and decide which version you find clearer.

[In the next article](/?q=c-5-functions), we will explore **functions** — how to package logic into reusable, named blocks, pass values in, and return results out.