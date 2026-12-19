---
title: C/1 - Variables — The Art of Storing Values in C
date: 2026-12-19
excerpt: A practical tour of C variables — data types, real sizes, numeric literals in binary/octal/hex, suffixes like L and F, and the famous % format specifiers for printf and scanf.
---

# Variables — The Art of Storing Values in C

> *A program without variables is just a speech without memory. Variables are where your ideas live, change, and grow.*

In the last article, we opened the door to C and set up our workshop. Today we learn to **store and move values** — the beating heart of every program. We will see what types exist, how big they really are, how to write numbers in binary, octal, and hex, and how to read and print them with the famous `%` format specifiers.

---

## What Is a Variable?

A variable is a **named box in memory** that holds a value of a specific type. The type tells the compiler:

- How many bytes to reserve.
- How to interpret the bits inside.
- What operations are allowed.

```c
int age = 25;
```

Read it as: *“Reserve room for an `int`, give it the name `age`, and put `25` inside.”*

> **💡 Tip:** Declare variables **close to where you use them**, and initialize them immediately. Uninitialized variables hold unpredictable garbage — a silent source of bugs.

---

## The Core Data Types

C offers a small, honest set of primitive types:

| Type | Typical size | Holds | Example |
|---|---|---|---|
| `char` | 1 byte | A single character | `'A'` |
| `int` | 4 bytes | Whole numbers | `42` |
| `float` | 4 bytes | Real numbers (less precision) | `3.14f` |
| `double` | 8 bytes | Real numbers (more precision) | `3.14159` |
| `void` | — | “No value” | — |

C also gives you **modifiers** to adjust size or sign:

| Modifier | Meaning |
|---|---|
| `short` | Smaller integer |
| `long` | Larger integer |
| `long long` | Even larger integer |
| `unsigned` | Only non-negative values |
| `signed` | Default — allows negatives |

Combined, these produce types like `unsigned long long`, `signed char`, `long double`, and more.

> **💡 Tip:** `char` is a tiny integer under the hood. That is why `'A' + 1` gives `'B'` — the ASCII code does the rest.

---

## Real Sizes: `sizeof` Is Your Truth

Do not guess sizes. The **`sizeof` operator** tells you the exact size in bytes:

```c
#include <stdio.h>

int main(void) {
    printf("char        : %zu bytes\n", sizeof(char));
    printf("short       : %zu bytes\n", sizeof(short));
    printf("int         : %zu bytes\n", sizeof(int));
    printf("long        : %zu bytes\n", sizeof(long));
    printf("long long   : %zu bytes\n", sizeof(long long));
    printf("float       : %zu bytes\n", sizeof(float));
    printf("double      : %zu bytes\n", sizeof(double));
    printf("long double : %zu bytes\n", sizeof(long double));
    return 0;
}
```

On most modern 64-bit systems, you will see:

```
char        : 1 bytes
short       : 2 bytes
int         : 4 bytes
long        : 8 bytes      (Linux/macOS)   — 4 on Windows
long long   : 8 bytes
float       : 4 bytes
double      : 8 bytes
long double : 16 bytes     (varies)
```

> **⚠️ Watch out:** Size of `long` **depends on the platform**. It is 8 bytes on 64-bit Linux/macOS but 4 bytes on Windows. `sizeof` is the only reliable answer.

> **🎯 Trick:** To print `sizeof` results, use `%zu` — the correct specifier for `size_t`. Using `%d` with `sizeof` may work by luck, but `%zu` is correct.

---

## Numeric Literals — Writing Numbers the C Way

In C, you can write an integer in **four bases**, and you can attach **suffixes** to control its type. This is one of C’s oldest and most useful features.

### Bases: Decimal, Binary, Octal, Hexadecimal

| Base | Prefix | Example | Decimal value |
|---|---|---|---|
| Decimal | none | `42` | 42 |
| Binary | `0b` or `0B` | `0b101010` | 42 |
| Octal | `0` | `052` | 42 |
| Hexadecimal | `0x` or `0X` | `0x2A` | 42 |

```c
int a = 42;        // decimal
int b = 0b101010;  // binary  → 42
int c = 052;       // octal   → 42
int d = 0x2A;      // hex     → 42
```

All four variables hold the **same value**. The base is only a way of *writing* the literal — the stored integer is identical.

> **⚠️ Watch out:** A leading `0` means **octal**, not decimal. `010` is **8**, not 10. This is a classic source of subtle bugs.

> **💡 Tip:** Binary (`0b`) is a C23 feature. If you are on an older compiler, use `-std=c2x` or stick to hex/octal.

> **🎯 Trick:** Hex is perfect for bitmasks (`0xFF`, `0x0F`). Binary is perfect for readable flag patterns (`0b00001111`).

### Suffixes: Telling the Compiler the Type

By default, an integer literal is `int` — unless it does not fit, in which case the compiler promotes it. You can force a type with **suffixes**:

| Suffix | Type | Example |
|---|---|---|
| (none) | `int` | `42` |
| `u` / `U` | `unsigned int` | `42u` |
| `l` / `L` | `long` | `42L` |
| `ul` / `UL` | `unsigned long` | `42UL` |
| `ll` / `LL` | `long long` | `42LL` |
| `ull` / `ULL` | `unsigned long long` | `42ULL` |

```c
int          small   = 9;
long         big     = 9L;
unsigned int u       = 9u;
long long    huge    = 9000000000LL;   // fits only in long long
```

> **💡 Tip:** Use `LL` for numbers that exceed `int`’s range. A bare `9000000000` may overflow on some compilers — `9000000000LL` is explicit and safe.

### Float and Double Literals

Real numbers have their own rules:

```c
float  f = 3.14f;       // the 'f' suffix makes it a float
double d = 3.14;        // no suffix → double by default
double e = 3.14L;       // wait — 'L' here means long double
```

| Literal | Type |
|---|---|
| `3.14` | `double` |
| `3.14f` / `3.14F` | `float` |
| `3.14L` | `long double` |
| `1e6` | `double` (scientific notation) |
| `1.5e-3` | `double` |
| `1.5e-3f` | `float` |

> **⚠️ The classic mistake:** `float x = 3.14;` stores a `double` literal into a `float` — the compiler silently truncates precision. Write `float x = 3.14f;` to be honest about your intent.

> **🎯 Trick:** Scientific notation works in any base? No — only decimal. `0x1.8p3` (hex float) is a niche C99 feature, but for everyday code, stick to `1.5e6`.

### Character Literals Are Numbers Too

```c
char c = 'A';      // 65
char n = '\n';     // 10 — newline
char z = '\0';     // 0 — null terminator
```

In C, `'A'` is just a fancy way to write `65`. This is why `'A' + 2 == 'C'`.

### Quick Reference: Reading and Printing Each Base

```c
#include <stdio.h>

int main(void) {
    int n = 42;
    printf("decimal : %d\n", n);
    printf("octal   : %o\n", n);
    printf("hex     : %x\n", n);
    printf("HEX     : %X\n", n);
    return 0;
}
```

```
decimal : 42
octal   : 52
hex     : 2a
HEX     : 2A
```

> **💡 Tip:** C has no built-in `%b` for binary. If you need to print binary, write a tiny helper with shifts — we will do that in the operators article.

---

## The `%` Specifiers — Talking to `printf` and `scanf`

C does not know the type of a variable at runtime — **you** must tell it. That is the job of the `%` specifiers.

### For `printf` (printing)

| Specifier | Type | Example output |
|---|---|---|
| `%d` | `int` | `42` |
| `%u` | `unsigned int` | `42` |
| `%ld` | `long` | `42` |
| `%lld` | `long long` | `42` |
| `%f` | `float` / `double` | `3.140000` |
| `%lf` | `double` (in `scanf` only) | — |
| `%c` | `char` | `A` |
| `%s` | string (char array) | `hello` |
| `%x` | hex | `2a` |
| `%o` | octal | `52` |
| `%p` | pointer | `0x7ffd...` |
| `%zu` | `size_t` | `8` |
| `%%` | literal `%` | `%` |

### For `scanf` (reading)

| Specifier | Reads into |
|---|---|
| `%d` | `int` |
| `%u` | `unsigned int` |
| `%ld` | `long` |
| `%lld` | `long long` |
| `%f` | `float` |
| `%lf` | `double` |
| `%c` | `char` |
| `%s` | string |
| `%x` | `int` (from hex input) |
| `%o` | `int` (from octal input) |

> **⚠️ The classic trap:** For `scanf`, **use `%lf` for `double` and `%f` for `float`**. For `printf`, both `float` and `double` use `%f`. Mixing them up is one of the most common bugs in C.

> **🎯 Trick:** To read hex or octal input, use `%x` or `%o` in `scanf`. `scanf("%x", &n)` reads `2A` as `42`.

### A Small Example

```c
#include <stdio.h>

int main(void) {
    int age;
    double height;

    printf("Enter your age: ");
    scanf("%d", &age);

    printf("Enter your height in meters: ");
    scanf("%lf", &height);

    printf("You are %d years old and %.2f meters tall.\n", age, height);
    return 0;
}
```

Notice the **`&`** in `scanf` — it passes the **address** of the variable so `scanf` can write into it. Forgetting `&` is a famous bug.

> **🎯 Trick:** `%.2f` prints a float with **two digits after the decimal**. Use `%8.2f` to also reserve 8 characters of width.

---

## Putting It All Together

```c
#include <stdio.h>

int main(void) {
    char   grade   = 'A';
    int    year    = 2026;
    int    mask    = 0xFF;
    long   big     = 9L;
    float  pi_low  = 3.14f;
    double pi_high = 3.141592653589793;

    printf("grade    : %c\n", grade);
    printf("year     : %d\n", year);
    printf("mask     : %d  (0x%X)\n", mask, mask);
    printf("big      : %ld\n", big);
    printf("pi (f)   : %f\n", pi_low);
    printf("pi (d)   : %.15f\n", pi_high);
    printf("hex 2026 : %x\n", year);
    printf("literal  : 100%%\n");

    return 0;
}
```

Expected output:

```
grade    : A
year     : 2026
mask     : 255  (0xFF)
big      : 9
pi (f)   : 3.140000
pi (d)   : 3.141592653589793
hex 2026 : 7ea
literal  : 100%
```

> **💡 Tip:** `float` has about **7 decimal digits** of precision, `double` about **15**. If you need accuracy, use `double` — it is only twice as big.

---

## Common Traps to Remember

> **⚠️ Trap 1 — Uninitialized variables:**
> ```c
> int x;
> printf("%d\n", x);   // unpredictable!
> ```
> Always initialize: `int x = 0;`

> **⚠️ Trap 2 — Missing `&` in `scanf`:**
> ```c
> int age;
> scanf("%d", age);    // wrong — crashes
> scanf("%d", &age);   // correct
> ```

> **⚠️ Trap 3 — Using `%d` for `double`:**
> ```c
> double d = 3.14;
> printf("%d\n", d);   // garbage
> printf("%f\n", d);   // correct
> ```

> **⚠️ Trap 4 — Integer overflow:**
> ```c
> int big = 2147483647;
> big = big + 1;       // wraps around silently
> ```

> **⚠️ Trap 5 — Leading zero means octal:**
> ```c
> int x = 010;         // 8, not 10!
> ```

> **⚠️ Trap 6 — Float literal without `f`:**
> ```c
> float x = 3.14;      // double literal → silent precision loss
> float y = 3.14f;     // correct
> ```

> **🎯 Trick:** Enable `-Wall -Wextra` — the compiler warns about many of these mistakes before they bite you.

---

## Wrapping Up

You now know:

- **What a variable is** — a named, typed box in memory.
- **The core types** — `char`, `int`, `float`, `double`, `void`, and their modifiers.
- **Real sizes** — measured with `sizeof`, never guessed.
- **Numeric literals** — decimal, binary (`0b`), octal (`0`), hex (`0x`), with suffixes (`L`, `LL`, `u`, `f`) and scientific notation.
- **Format specifiers** — `%d`, `%f`, `%lf`, `%c`, `%s`, `%x`, `%o`, `%zu`, and when to use each.

And you have met the traps that catch almost every beginner: **uninitialized variables**, **forgetting `&` in `scanf`**, **leading zeros**, and **float literals without `f`**.

> **🚀 Challenge:** Write a program that declares the same number `2026` in decimal, binary, octal, and hex. Print each value with `%d`, `%o`, and `%x`. Then declare a `long` and a `float` using explicit suffixes, and print them with the right specifiers.

[In the next article](/?q=c-2-ops), we will explore **operators and expressions** — where variables come alive through arithmetic, comparison, and logic.
