---
title: C/3 - Selection Structures — Teaching Your Program to Decide
date: 2026-12-19
excerpt: A clear guide to C's decision-making tools — if, else if, else, the ternary operator ?:, the switch statement, dangling else, fall-through, multiple statements per case, and practical tricks for ordering conditions and optimizing CPU cycles.
---

# Selection Structures — Teaching Your Program to Decide

> *A program that cannot choose is just a calculator. Selection structures are where your code gains judgment.*

In the last article, we learned how to store values. Today we learn how to **act on them** — how to make your program branch, choose, and react. We will cover `if`, `else`, `else if`, the **ternary operator `?:`**, `switch`, the famous **dangling else**, **fall-through**, **multiple statements inside a case**, and the small tricks that make your conditions both correct and fast.

---

## The `if` Statement — The Simplest Decision

An `if` runs a block of code **only when a condition is true**.

```c
#include <stdio.h>

int main(void) {
    int age = 20;

    if (age >= 18) {
        printf("You are an adult.\n");
    }

    return 0;
}
```

In C, **any nonzero value is true**, and **zero is false**. That is the entire truth system:

```c
if (1)    printf("true\n");   // prints
if (0)    printf("false\n");  // never prints
if (42)   printf("true\n");   // prints — 42 is nonzero
if (-1)   printf("true\n");   // prints — -1 is nonzero
```

> **💡 Tip:** Always compare explicitly when it improves clarity: `if (count != 0)` reads better than `if (count)`. But for pointers, `if (ptr)` is idiomatic.

---

## `if` / `else` — Two Paths

```c
if (score >= 60) {
    printf("Passed\n");
} else {
    printf("Failed\n");
}
```

Exactly one branch runs. Never both, never neither.

---

## The Ternary Operator `?:` — The Compact Choice

While `if/else` chooses between **statements**, the ternary operator `?:` chooses between **expressions**. It is C's only three-operand operator.

```c
condition ? value_if_true : value_if_false
```

```c
int a = 10, b = 20;
int max = (a > b) ? a : b;   // max = 20
```

It **returns a value** — that is its superpower. It is an expression, not a statement.

### Where Ternary Shines

```c
// Assignment
int max = (a > b) ? a : b;

// Function argument
printf("You are %s\n", (age >= 18) ? "an adult" : "a minor");

// Return value
int abs_val(int x) {
    return (x < 0) ? -x : x;
}

// Array index
arr[(i < 0) ? 0 : i]
```

### Where Ternary Should Not Go

**Nested ternaries** — a puzzle, not code:

```c
// ❌ hard to read
char g = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'F';
```

Use `if/else if` instead:

```c
// ✅ clear
char g;
if (score >= 90)      g = 'A';
else if (score >= 80) g = 'B';
else if (score >= 70) g = 'C';
else                  g = 'F';
```

**Long ternaries** — too dense to debug:

```c
// ❌ avoid
result = valid && count > 0 && !locked ? compute(a,b,c,d,e) : fallback(x,y,z);
```

**Standalone statements** — legal but odd:

```c
a > b ? printf("A\n") : printf("B\n");   // works, but if/else is clearer
```

### Traps to Remember

> **⚠️ Trap 1 — Precedence:**
> ```c
> int x = a > b ? a : b + 1;   // parsed as a > b ? a : (b + 1)
> ```
> Parenthesise when mixing with arithmetic:
> ```c
> int x = (a > b ? a : b) + 1;
> ```

> **⚠️ Trap 2 — Assignment inside the condition:**
> ```c
> int x = (a = b) ? 1 : 0;   // assigns b to a, then tests b
> ```
> GCC's `-Wparentheses` (included in `-Wall`) warns.

> **⚠️ Trap 3 — Type mismatch:**
> ```c
> int x = cond ? 1 : 2.5;   // branches are int vs double — usual conversions apply
> ```

> **⚠️ Trap 4 — Missing operand:**
> ```c
> int x = a > b ? a : ;   // syntax error
> ```

### The "Elvis" Operator — C23 / GNU Extension

C23 (and GNU C as an extension) lets you omit the middle operand:

```c
int y = x ?: 10;   // if x != 0, y = x; else y = 10
```

This is equivalent to `int y = x ? x : 10;`. Useful for defaults:

```c
const char *name = user_input ?: "anonymous";
```

> **💡 Tip:** For portable C, write the full `x ? x : 10` form. `?:` is C23+ or GNU-only.

### Ternary vs `if/else` — Quick Guide

| Use ternary when… | Use `if/else` when… |
|---|---|
| You need a **value** | You need to run **statements** |
| Both branches are short expressions | Logic is multi-step |
| The whole thing fits on one line | Nesting is required |

---

## `else if` — A Chain of Choices

```c
if (score >= 90) {
    printf("Grade A\n");
} else if (score >= 80) {
    printf("Grade B\n");
} else if (score >= 70) {
    printf("Grade C\n");
} else {
    printf("Grade F\n");
}
```

The chain is evaluated **top to bottom**, and the **first true condition wins**. The rest are skipped.

### Order Matters — Put the Most Likely First

This is more than style. It is a **CPU optimization**.

C uses **short-circuit evaluation**: once a condition is true, later conditions in the chain are never evaluated. Every condition you skip is work the CPU does not do.

```c
// Fast path first — 99% of users are logged in
if (is_logged_in) {
    show_dashboard();
} else {
    show_login_page();
}
```

For expensive checks, ordering matters even more:

```c
if (is_valid(user) && expensive_database_lookup(user)) {
    // ...
}
```

If `is_valid` is false, the database is never touched.

> **💡 Tip:** Put cheap checks before expensive ones, and likely-true checks before likely-false ones. This is called **short-circuit ordering** — and it is one of the simplest performance wins in C.

> **⚠️ Honest note:** Modern CPUs have sophisticated branch predictors, so the raw cost of an `if` is smaller than it once was. But **short-circuit evaluation still skips function calls entirely** — that is where the real savings are.

---

## The Dangling Else — A Classic Trap

This code looks innocent. It is not:

```c
if (a > 0)
    if (b > 0)
        printf("both positive\n");
else
    printf("a is not positive\n");   // ← WRONG assumption!
```

Where does `else` belong? The rule is simple and ruthless: **`else` binds to the nearest unmatched `if`**. Here it belongs to `if (b > 0)`, not `if (a > 0)`.

So if `a > 0` and `b <= 0`, nothing prints. And if `a <= 0`, nothing prints either — the `else` is waiting on `b`.

### The Fix: Always Use Braces

```c
if (a > 0) {
    if (b > 0) {
        printf("both positive\n");
    }
} else {
    printf("a is not positive\n");
}
```

Now the structure is unambiguous.

> **🎯 Trick:** **Always use `{}` braces**, even for single-line bodies. It costs two characters and prevents an entire class of bugs.

> **⚠️ Watch out:** GCC has `-Wdangling-else` — include it with `-Wall -Wextra` to catch this at compile time.

---

## The `switch` Statement — A Clean Multi-Way Branch

When you compare **one integer value** against **many constants**, `switch` is often cleaner than a long `if/else if` chain.

```c
#include <stdio.h>

int main(void) {
    int day = 3;

    switch (day) {
        case 1:
            printf("Monday\n");
            break;
        case 2:
            printf("Tuesday\n");
            break;
        case 3:
            printf("Wednesday\n");
            break;
        default:
            printf("Other day\n");
            break;
    }

    return 0;
}
```

### What `switch` Accepts — and What It Rejects

| Allowed as the switch expression | Not allowed |
|---|---|
| `int`, `char`, `short`, `long` | `float`, `double` |
| `enum` values | strings (`char *`) |
| integer expressions | pointers |
| `unsigned` types | structs |

> **⚠️ Watch out:** `float` and `double` are **not allowed** in `switch`. Floating-point equality is unreliable anyway — use ranges with `if` instead.

> **⚠️ Also:** `case` labels must be **integer constant expressions**. You cannot write `case x:` where `x` is a variable.

```c
double d = 1.5;
switch (d) {          // ❌ compile error
    case 1.5: ...
}
```

```c
int x = 5;
switch (x) {
    case x: ...       // ❌ error — x is not constant
    case 5: ...       // ✅ constant
}
```

> **💡 Tip:** For floating-point comparisons, use ranges: `if (d >= 0.0 && d < 1.0)`. Never compare floats with `==` anyway.

---

## Fall-Through — The Feature That Bites

This is the most common `switch` mistake:

```c
switch (grade) {
    case 'A':
        printf("Excellent\n");
    case 'B':
        printf("Good\n");       // ← also runs when grade is 'A'!
    case 'C':
        printf("Fair\n");
        break;
}
```

Without `break`, execution **falls through** into the next case. When `grade` is `'A'`, you print **all three lines**.

This is not a bug in C — it is a deliberate feature. But it must be used on purpose.

### The Fix: Add `break`

```c
switch (grade) {
    case 'A':
        printf("Excellent\n");
        break;
    case 'B':
        printf("Good\n");
        break;
    case 'C':
        printf("Fair\n");
        break;
}
```

### Using Fall-Through On Purpose

Sometimes you **want** several cases to share the same body:

```c
switch (ch) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        printf("vowel\n");
        break;
    default:
        printf("consonant\n");
        break;
}
```

This is the idiomatic way to say "any of these".

> **💡 Tip:** When you intentionally fall through, mark it with a comment like `/* fallthrough */`. GCC also supports `__attribute__((fallthrough))` or `[[fallthrough]]` in C23, and `-Wimplicit-fallthrough` will catch accidental ones.

---

## Multiple Statements Inside a Case

A `case` label does not own a single statement — it owns **everything that follows until the next `case`, `default`, or the closing `}` of the switch**. That means you can write as many statements as you want:

```c
switch (choice) {
    case 1: {
        int a = read_a();
        int b = read_b();
        printf("sum = %d\n", a + b);
        break;
    }
    case 2:
        printf("step one\n");
        printf("step two\n");
        printf("step three\n");
        break;
    default:
        printf("unknown\n");
        break;
}
```

Both forms above are valid. The first wraps the body in **`{ }`** — this creates a local block, which has two benefits:

- **Variables declared inside stay local** to that case (no name clashes across cases).
- The intent is visually clear — a tidy, self-contained body.

The second form works too, but any variable declared there lives in the whole switch scope, which can cause confusing "redeclaration" errors when another case declares the same name.

> **⚠️ Watch out — the classic C error:** You **cannot** declare a variable directly after a `case` label without a block, if you also want to skip past it via another case:

```c
switch (x) {
    case 1:
        int y = 5;      // ❌ may fail to compile — "jump to case label crosses initialization"
        break;
    case 2:
        break;
}
```

The compiler refuses because `case 2` would "jump over" the initialization of `y`, leaving `y` in an undefined state. The fix is a block:

```c
switch (x) {
    case 1: {
        int y = 5;      // ✅ fine — scoped to this block
        break;
    }
    case 2:
        break;
}
```

> **🎯 Trick:** Whenever a case has **more than one statement**, wrap it in `{ }`. It is always safe, always clearer, and never triggers the "crosses initialization" error.

### Better Yet: Extract Into a Function

If a case grows beyond two or three lines, the switch is telling you something: **this logic wants its own name**.

Compare:

```c
switch (cmd) {
    case CMD_SAVE: {
        FILE *f = fopen(path, "w");
        if (!f) { perror("fopen"); break; }
        fwrite(buf, 1, len, f);
        fclose(f);
        printf("saved %zu bytes\n", len);
        break;
    }
    case CMD_LOAD:
        /* ...another pile of code... */
        break;
}
```

with:

```c
switch (cmd) {
    case CMD_SAVE:
        do_save(path, buf, len);
        break;
    case CMD_LOAD:
        do_load(path);
        break;
}
```

The switch now **reads like a table of contents** — one line per action, easy to scan, easy to add a new command, and every handler can be tested in isolation.

> **💡 Tip:** This is the **"dispatch table"** style: `switch` decides *what* to do, each `case` calls a function that decides *how*. It keeps the switch short, the functions focused, and the code far easier to debug.

> **🚀 Bonus — dispatch via function pointers:** Once you are comfortable with pointers, you can replace the whole switch with an array of function pointers indexed by command number. That is the ultimate form of this pattern — a jump table with no branching at all. We will build one in a later article.

---

## `default` — Where Should It Go?

`default` handles any value not matched by a case. It can appear **anywhere** in the switch — but it is conventionally placed **last**.

```c
switch (n) {
    default:
        printf("unknown\n");
        break;
    case 1:
        printf("one\n");
        break;
    case 2:
        printf("two\n");
        break;
}
```

This compiles, but if `n` is 3 it falls into `default`, then hits `break`. However, if `default` had no `break`, it would fall through into `case 1` — a subtle bug.

> **🎯 Trick:** Put `default` last and always end it with `break`, even if it is the last case. It is harmless and keeps the pattern consistent.

> **💡 Tip:** Do not forget `default`. It acts as a safety net and documents your intent: "I considered every other possibility."

> **⚠️ Watch out:** If no case matches and there is no `default`, the switch body is simply skipped — silently.

---

## `switch` vs `if/else if` — Which to Choose?

| Use `switch` when… | Use `if/else if` when… |
|---|---|
| Comparing one integer against many constants | Comparing different variables or expressions |
| Comparing against ranges | Checking ranges like `x >= 0 && x < 10` |
| Handling enums or characters | Working with floats, strings, pointers |
| A jump table is possible | Conditions are complex or composite |

> **🎯 Trick:** Compilers often turn a dense `switch` into a **jump table** — an O(1) lookup instead of O(n) comparisons. For many cases, `switch` can be genuinely faster than an `if` chain.

---

## Pattern: The `switch` with Shared Setup

```c
switch (op) {
    case '+':
        result = a + b;
        break;
    case '-':
        result = a - b;
        break;
    case '*':
        result = a * b;
        break;
    case '/':
        if (b == 0) {
            printf("Error: division by zero\n");
            break;
        }
        result = a / b;
        break;
    default:
        printf("Unknown operator\n");
        break;
}
```

Note how `break` inside the `if` exits the switch entirely — not just the `if`. This is one of the few places where `break` has two meanings.

> **⚠️ Watch out:** In C, `break` inside a `switch` breaks the **switch**, not any enclosing loop. Use `continue` or `goto` carefully if you need to escape a loop from inside a switch.

---

## Putting It All Together

```c
#include <stdio.h>

int main(void) {
    int score;
    printf("Enter score: ");
    scanf("%d", &score);

    if (score < 0 || score > 100) {
        printf("Invalid score\n");
    } else if (score >= 90) {
        printf("Grade: A\n");
    } else if (score >= 80) {
        printf("Grade: B\n");
    } else if (score >= 70) {
        printf("Grade: C\n");
    } else {
        printf("Grade: F\n");
    }

    printf("Status: %s\n", (score >= 60) ? "Passed" : "Failed");

    switch (score / 10) {
        case 10:
        case 9:
            printf("Excellent\n");
            break;
        case 8:
            printf("Good\n");
            break;
        case 7:
            printf("Fair\n");
            break;
        default:
            printf("Needs improvement\n");
            break;
    }

    return 0;
}
```

---

## Common Traps to Remember

> **⚠️ Trap 1 — Dangling else:**
> ```c
> if (a) if (b) x(); else y();   // else binds to b
> ```
> Fix: always use braces.

> **⚠️ Trap 2 — Missing `break` in `switch`:**
> ```c
> case 1: x();   // falls into case 2!
> case 2: y();
> ```

> **⚠️ Trap 3 — `switch` on a float:**
> ```c
> switch (3.14) { ... }   // compile error
> ```

> **⚠️ Trap 4 — Using `=` instead of `==`:**
> ```c
> if (x = 5) { ... }   // always true — assigns, then tests
> ```
> Fix: `if (5 == x)` — the compiler catches the error.

> **⚠️ Trap 5 — Comparing floats with `==`:**
> ```c
> if (d == 0.1) { ... }   // often false due to precision
> ```

> **⚠️ Trap 6 — Declaring a variable after a `case` without a block:**
> ```c
> case 1:
>     int y = 5;   // "jump to case label crosses initialization"
>     break;
> ```
> Fix: wrap the body in `{ }`.

> **⚠️ Trap 7 — Nested ternary:**
> ```c
> a ? b : c ? d : e   // hard to read — use if/else if
> ```

> **⚠️ Trap 8 — Ternary precedence with arithmetic:**
> ```c
> x = a > b ? a : b + 1;   // b + 1 binds first
> ```
> Fix: `x = (a > b ? a : b) + 1;`

> **🎯 Trick:** Compile with `-Wall -Wextra -Wimplicit-fallthrough` — GCC will warn about accidental fall-through and several other branch bugs.

---

## Wrapping Up

You now know:

- **`if`** — the basic decision, true = nonzero, false = zero.
- **`else` and `else if`** — clean chains, evaluated top to bottom, first true wins.
- **The ternary `?:`** — the expression-level choice: it returns a value; use it for short assignments and arguments, never for nested puzzles.
- **Short-circuit ordering** — put cheap and likely checks first to save CPU cycles.
- **Dangling else** — binds to the nearest `if`; braces prevent it.
- **`switch`** — integer-only multi-way branching, with `case`, `break`, and `default`.
- **Fall-through** — a feature, not a bug — use it on purpose and comment it.
- **Multiple statements per case** — a `case` owns everything until the next label; wrap multi-line bodies in `{ }`, and prefer extracting non-trivial logic into **named functions** so the switch reads like a dispatch table.
- **`default`** — put it last, always end with `break`.

> **🚀 Challenge:** Write a small calculator that reads an operator (`+`, `-`, `*`, `/`) and two numbers. Use a `switch` for the operator, guard division by zero, and put each operation in its own small function (`op_add`, `op_sub`, `op_mul`, `op_div`) so the switch body is one line per case. Use `if` to validate the input range, and use a ternary to print `"Result: ..."` or `"Error"` in a single line. Compile with `-Wall -Wextra` and make sure zero warnings appear.

[In the next article](/?q=c-4-repeation), we will explore **loops** — `for`, `while`, and `do-while` — where your programs learn to repeat, iterate, and never stop until the job is done.