---
title: C/5 - Functions — Packaging Logic into Reusable Blocks
date: 2026-12-19
excerpt: A clear guide to C functions — anatomy, prototypes, pass-by-value, return values, scope, static, recursion, arrays as parameters, and the tips and traps every beginner should know.
---

# Functions — Packaging Logic into Reusable Blocks

> *A function is a promise you make once and keep everywhere. Write it well, and you will never have to solve the same problem twice.*

In the last article, we learned how to make values work with operators. Today we learn to **package logic** — to give a piece of code a name, an interface, and a single job.

Functions are the smallest unit of reuse in C. They are also C's first real lesson in **discipline**: a function hides its implementation, exposes only its signature, and enforces a contract. Master them, and your code stops being a script and starts being a program.

---

## What Is a Function?

A function is a **named block of code** that:

- takes **zero or more inputs** (parameters),
- does **one job**,
- optionally **returns a value**.

```c
int add(int a, int b) {
    return a + b;
}
```

Read it as: *"Given two integers, give back their sum."*

Every C program is built from functions — and every C program starts in one called `main`.

---

## The Anatomy of a Function

```c
int max(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}
```

| Part | Name | Meaning |
|---|---|---|
| `int` | **return type** | What the function gives back |
| `max` | **function name** | The identifier used to call it |
| `(int a, int b)` | **parameter list** | The inputs (with their types) |
| `{ ... }` | **body** | The code that runs when called |
| `return` | **return statement** | Sends a value back to the caller |

> **💡 Tip:** A function should have **one job**. If you cannot describe it in one short sentence without the word "and", it wants to be two functions.

---

## Declaration vs Definition

C distinguishes two things that beginners often conflate:

- **Declaration** (prototype): tells the compiler the function exists.
- **Definition**: provides the actual body.

```c
/* Declaration — a promise */
int add(int a, int b);

/* Definition — the promise kept */
int add(int a, int b) {
    return a + b;
}
```

The declaration ends with a `;`. The definition has a `{ ... }` body.

### Why Prototypes Matter

C lets a function **call another function that appears later in the file** — as long as it was declared first:

```c
int double_it(int x);       /* prototype */

int main(void) {
    printf("%d\n", double_it(5));
    return 0;
}

int double_it(int x) {      /* definition comes later */
    return x * 2;
}
```

Without the prototype, the compiler sees `double_it` for the first time at the call site and **assumes** it returns `int` and takes any arguments — a rule from the pre-C99 era that is now deprecated and dangerous.

> **⚠️ Watch out:** Calling an undeclared function in C99+ is a **compile error**. In older modes it is an implicit declaration — a silent source of disasters. Always declare before use.

> **🎯 Trick:** Put all declarations in a **header file** (`.h`) and all definitions in a **source file** (`.c`). Every caller includes the header. This is the universal C convention — we will cover it in the header-file article.

---

## Calling a Function

```c
int result = add(3, 4);   // result = 7
```

The arguments are evaluated, **copied into the parameters**, and the body runs. When `return` is reached, the value flows back to the caller.

> **💡 Tip:** In C, the **order of evaluation** of function arguments is unspecified. `f(a(), b())` may call `a` first or `b` first. Do not rely on a specific order.

---

## Return Values

A function can return **at most one value**. That value can be:

- a primitive type (`int`, `double`, `char`, ...),
- a pointer,
- a struct,
- or `void` (nothing).

```c
int square(int x) {
    return x * x;
}
```

### Early Returns Are Fine — and Good

```c
int classify(int n) {
    if (n < 0)  return -1;
    if (n == 0) return 0;
    return 1;
}
```

Early returns keep code flat. A function with **one exit at the bottom** is a myth worth letting go of — clarity beats dogma.

> **🎯 Trick:** Guard clauses at the top — checking for `NULL`, bad ranges, or invalid states — make long functions far more readable.

### `main`'s Return

```c
int main(void) {
    return 0;   /* 0 = success */
}
```

`main` returns an `int` to the **operating system**. `0` (or `EXIT_SUCCESS`) means success; any other value (commonly `EXIT_FAILURE`) signals an error.

> **💡 Tip:** `main` is special: if control reaches its closing `}` without a `return`, C99+ treats it as `return 0;`. Other functions are **not** so forgiving — reaching the end of a non-`void` function without a `return` is undefined behavior.

---

## `void` — No Input, No Output

### A function that returns nothing

```c
void greet(const char *name) {
    printf("Hello, %s!\n", name);
}
```

### A function that takes nothing

```c
int get_answer(void) {
    return 42;
}
```

The `(void)` means "takes no arguments". Do not confuse it with `( )`, which in a **declaration** historically meant "takes unknown arguments".

> **⚠️ Watch out:** In a **definition**, `int f()` and `int f(void)` are equivalent. In a **declaration**, `int f()` says "I do not tell you what it takes" — which disables type checking. Always write `(void)` when a function takes nothing.

---

## Pass by Value — The Fundamental Rule

In C, **arguments are always copied**. The function receives **its own copy** of each value.

```c
void try_to_change(int x) {
    x = 999;
}

int main(void) {
    int a = 5;
    try_to_change(a);
    printf("%d\n", a);   // prints 5 — not 999
}
```

`try_to_change` receives a copy of `a`. Changing the copy does not touch the original.

### Why This Matters

- You **cannot** modify a caller's variable by passing it directly.
- To let a function modify something, you pass a **pointer**.

```c
void set_to_zero(int *p) {
    *p = 0;
}

int main(void) {
    int a = 5;
    set_to_zero(&a);
    printf("%d\n", a);   // prints 0
}
```

> **💡 Tip:** Passing by value is a **feature**, not a flaw. It means the callee cannot accidentally change your data — you have to hand it a pointer on purpose.

> **🎯 Trick:** When you pass a large struct, C copies the whole thing. Pass a **pointer** (`const struct Foo *`) to avoid the copy. Add `const` if the function will not modify it.

---

## Scope and Lifetime

A variable's **scope** is where its name is visible. Its **lifetime** is when its memory exists.

```c
int global = 10;          /* file scope, lives for the whole program */

void f(void) {
    int local = 20;       /* block scope, lives until f returns */
    printf("%d %d\n", global, local);
}
```

| Kind | Scope | Lifetime |
|---|---|---|
| Local variable | Inside its block | Until block ends |
| Parameter | Inside the function | Until function returns |
| Global variable | Whole file (or program, with `extern`) | Whole program |
| Static local | Inside its block | Whole program |

> **⚠️ Watch out:** **Globals are contagious.** They make functions depend on hidden state, break testing, and defeat reuse. Prefer parameters and return values. Use globals only for genuinely global constants (with `const`).

> **🎯 Trick:** When you do need a shared constant, mark it `static const`:

```c
static const int MAX_USERS = 100;
```

---

## `static` — Two Different Jobs

The keyword `static` means two different things depending on where you use it.

### `static` on a Function

The function is **file-local** — invisible to other translation units:

```c
static int helper(int x) {
    return x * 2;
}
```

Useful for **internal helpers** that should not pollute the global namespace.

### `static` on a Local Variable

The variable is **initialized once** and **persists** across calls:

```c
int counter(void) {
    static int count = 0;
    return ++count;
}

int main(void) {
    printf("%d\n", counter());  // 1
    printf("%d\n", counter());  // 2
    printf("%d\n", counter());  // 3
}
```

> **💡 Tip:** `static` locals are the C way of storing per-function persistent state — useful, but use sparingly. Hidden mutable state makes code hard to test.

---

## Recursion — A Function That Calls Itself

A **recursive** function calls itself with a smaller input, until a **base case** stops it.

```c
int factorial(int n) {
    if (n <= 1) return 1;        /* base case */
    return n * factorial(n - 1); /* recursive case */
}
```

Every recursive function needs:

1. A **base case** — when to stop.
2. A **recursive case** — how to shrink the problem.

> **⚠️ Watch out:** Without a base case, recursion never ends — you get a **stack overflow**. Each call uses stack memory; deep recursion can exhaust it.

> **🎯 Trick:** Recursion is elegant for **trees, divide-and-conquer, and mathematical definitions**. For simple loops, prefer `for` or `while` — they are faster and use constant stack.

---

## Arrays as Parameters — They Decay

A very important C rule: **an array parameter is actually a pointer**.

```c
void print_all(int arr[], int n) {   /* arr is really an int * */
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
}
```

This is equivalent to:

```c
void print_all(int *arr, int n) { ... }
```

The function **does not know** the array's length — you must pass it as a separate parameter.

> **⚠️ Watch out:** `sizeof(arr)` inside the function returns the size of a **pointer**, not the size of the array. Array length information is lost at the call boundary.

> **💡 Tip:** Always pass the length alongside the array. It is the standard C convention:

```c
void process(int *data, size_t count);
```

---

## Function Pointers — A First Look

Functions have addresses, and you can store them in variables.

```c
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int main(void) {
    int (*op)(int, int) = add;    /* pointer to function */
    printf("%d\n", op(3, 4));     /* calls add */
    op = mul;
    printf("%d\n", op(3, 4));     /* calls mul */
}
```

The syntax `int (*op)(int, int)` reads as: *"a pointer to a function taking two ints and returning an int."*

> **💡 Tip:** Function pointers unlock **callbacks**, **dispatch tables**, and **polymorphism in C**. We will devote a whole article to them.

> **🎯 Trick:** The `(*op)(3, 4)` form works too, but `op(3, 4)` is standard — the `*` is optional when calling.

---

## Best Practices — Writing Good Functions

### 1. One Function, One Job

```c
/* ❌ too much */
void process_order(Order *o) { /* validate, compute, save, log, email */ }

/* ✅ focused */
int  validate_order(const Order *o);
void compute_totals(Order *o);
int  save_order(Order *o);
void notify_customer(const Order *o);
```

### 2. Small Functions

If a function no longer fits on one screen, it is probably doing too much. Extract parts into helpers.

### 3. Clear Names

Function names should say **what they do**, not how.

```c
/* ❌ vague */    int f(int x);
/* ✅ clear */    int compute_tax(int income);
```

### 4. Meaningful Parameters

Avoid `int a, int b, int c`. Name them after what they mean:

```c
int overlap(int start1, int end1, int start2, int end2);
```

### 5. `const` Correctness

Mark pointers `const` when you will not modify what they point to:

```c
size_t string_length(const char *s);
```

`const` documents intent and lets the compiler catch mistakes.

### 6. Do Not Return Pointers to Local Variables

```c
int *bad(void) {
    int x = 42;
    return &x;    /* ❌ dangling — x is gone after return */
}
```

After the function returns, the local variable's memory is gone. Return a value, a `static` buffer, or an allocated pointer instead.

> **🎯 Trick:** If you must return a pointer to internal storage, use `static` (thread-unsafe but simple) or `malloc` (caller frees). Document your choice.

---

## Common Traps to Remember

> **⚠️ Trap 1 — Missing prototype:**
> Calling a function before declaring it — C99+ compile error. Always declare first.

> **⚠️ Trap 2 — Expecting to modify a parameter:**
> ```c
> void f(int x) { x = 0; }   // caller's value unchanged
> ```
> Use a pointer to modify caller data.

> **⚠️ Trap 3 — Array parameter `sizeof`:**
> ```c
> void f(int arr[]) { sizeof(arr); }   // pointer size, not array size
> ```

> **⚠️ Trap 4 — Returning a pointer to a local:**
> ```c
> int *f(void) { int x = 1; return &x; }   // dangling
> ```

> **⚠️ Trap 5 — Forgetting `return` in a non-`void` function:**
> Reaching the end without `return` is undefined behavior. Use `-Wreturn-type` to catch it.

> **⚠️ Trap 6 — `void` vs empty parameter list:**
> `int f()` in a declaration means "unknown params". Use `int f(void)` for "no params".

> **⚠️ Trap 7 — Recursion without a base case:**
> Infinite recursion causes a stack overflow.

> **⚠️ Trap 8 — Deep recursion on large input:**
> Each call uses stack memory. For n > ~10,000, recursion may overflow — use a loop.

> **🎯 Trick:** Compile with `-Wall -Wextra -Wreturn-type -Wmissing-prototypes` — GCC will warn about many of these.

---

## Putting It All Together

```c
#include <stdio.h>

/* Prototypes */
int add(int a, int b);
int max(int a, int b);
void print_result(const char *label, int value);

int main(void) {
    int x = 7, y = 12;
    int sum = add(x, y);
    int biggest = max(x, y);

    print_result("sum", sum);
    print_result("max", biggest);

    return 0;
}

int add(int a, int b) {
    return a + b;
}

int max(int a, int b) {
    return (a > b) ? a : b;
}

void print_result(const char *label, int value) {
    printf("%s = %d\n", label, value);
}
```

Output:

```
sum = 19
max = 12
```

---

## Wrapping Up

You now know:

- **Functions** package logic into named, reusable blocks.
- **Declaration vs definition** — the prototype is a promise; the body keeps it.
- **`main`** is the entry point and returns an `int` to the OS.
- **`void`** — `(void)` means no parameters; `void` return means no value.
- **Pass by value** — arguments are copied; use **pointers** to let a function modify caller data.
- **Scope and lifetime** — locals die, globals persist, `static` locals live for the program.
- **`static`** — file-local on functions; persistent on locals.
- **Recursion** — a function calling itself, with a base case and a smaller input.
- **Arrays decay to pointers** — pass the length alongside the array.
- **Function pointers** — store functions in variables; the start of callbacks and dispatch tables.

> **🚀 Challenge:** Write a small program with three functions:
> 1. `int read_number(void)` — prompts and reads an integer, returning it.
> 2. `int sum_range(int a, int b)` — returns the sum from `a` to `b` inclusive.
> 3. `void print_report(int n, int sum)` — prints the count and sum.
> Call `read_number` twice, pass the results to `sum_range`, and print the report. Compile with `-Wall -Wextra -Wreturn-type` and make sure zero warnings appear.

In the next article, we will explore **headers and multi-file projects** — how to split code across files, share declarations cleanly, and build larger programs without chaos.