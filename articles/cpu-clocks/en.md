---
title: "💓 The Heartbeat of Silicon: CPU Clocks Explained with the ATmega"
date: 2026-12-21
excerpt: "Why does a microcontroller need a clock? A friendly tour of flip-flops, clock cycles, timing and real ATmega328P settings, from fuses and prescalers to timers."
---

# 💓 The Heartbeat of Silicon

### Why your microcontroller needs a clock, explained with the ATmega

> 🎼 *A processor without a clock is like an orchestra without a conductor: every musician can play, but nobody knows when.*

Your Arduino Uno has a **16 MHz** clock. That means **16 million ticks every second**, or one tick every **62.5 nanoseconds**. ⚡

What happens on each tick? Why can't the chip just run "as fast as it can"? Let's find out.

---

## 🧩 1. A CPU Is a Pile of Switches

Inside a microcontroller are a great many tiny switches (transistors), used to build two kinds of circuits:

| Circuit | What it does | Remembers? |
|---|---|---|
| 🧮 **Combinational logic** (gates, adders) | Calculates an answer from its current inputs | ❌ No |
| 🗄️ **Sequential logic** (flip-flops, registers) | Stores values | ✅ Yes |

The CPU repeats one simple loop:

1. 📖 Read what it remembers now.
2. 🧮 Calculate what should come next.
3. 💾 Save the result.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 140" width="100%" style="display:block;margin:0 auto;max-width:480px" role="img" aria-label="CPU loop: registers feed logic, and the result is saved on the clock tick" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="30" y="20" width="150" height="60" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="105" y="46">REGISTERS</text>
<text x="105" y="66">(memory)</text>
<rect x="300" y="20" width="150" height="60" rx="8" fill="#f59e0b" fill-opacity="0.15" stroke="#f59e0b" stroke-width="2"/>
<text x="375" y="46">LOGIC</text>
<text x="375" y="66">(thinking)</text>
<path d="M180 50H292" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M300 50l-10-5v10z"/>
<path d="M375 80V125H105V88" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M105 80l-5 10h10z"/>
<text x="240" y="115">saved on tick ⏰</text>
</svg>

The clock answers one question: **when is it safe to save?**

---

## 🐢 2. The Problem: Electricity Is Not Instant

Every logic gate needs a little time to switch. This is called **propagation delay**.

Imagine adding `0111 + 0001`. The carry has to travel from bit to bit, like falling dominoes 🁢🁢🁢. In a simple adder, the output can briefly look like this:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 85" width="100%" style="display:block;margin:0 auto;max-width:490px" role="img" aria-label="Adder output shows 0110, 0100 and 0000 before settling on the correct value 1000" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="10" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="55" y="36" font-family="monospace" font-size="18">0110</text>
<text x="55" y="72">wrong</text>
<text x="118" y="35" font-size="18">→</text>
<rect x="135" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="180" y="36" font-family="monospace" font-size="18">0100</text>
<text x="180" y="72">still wrong</text>
<text x="243" y="35" font-size="18">→</text>
<rect x="260" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="305" y="36" font-family="monospace" font-size="18">0000</text>
<text x="305" y="72">still wrong</text>
<text x="368" y="35" font-size="18">→</text>
<rect x="385" y="10" width="90" height="40" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="430" y="36" font-family="monospace" font-size="18">1000</text>
<text x="430" y="72">correct!</text>
</svg>

These short-lived wrong values are called **glitches**. They are not bugs. They are a normal part of how circuits behave.

> 💡 **Key idea:** the answer can be trusted only after the circuit has had time to settle.

If the registers saved values all the time, they could save a glitch. So they look at their inputs only at **one precise moment**: the **clock edge**.

---

## 🚪 3. The Flip-Flop: Memory with a Door

A **D flip-flop** stores one bit. At the instant the clock rises, it takes a "photo" 📸 of its input (**D**) and shows it on its output (**Q**) until the next rising edge.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 190" width="100%" style="display:block;margin:0 auto;max-width:460px" role="img" aria-label="Timing diagram: Q copies D at each rising clock edge" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M100 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M220 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M340 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<text x="25" y="40">CLK</text>
<text x="25" y="90">D</text>
<text x="25" y="140">Q</text>
<path d="M60 45H100V20H160V45H220V20H280V45H340V20H400V45H440" fill="none" stroke="#3b82f6" stroke-width="2"/>
<path d="M60 70H270V95H440" fill="none" stroke="#f59e0b" stroke-width="2"/>
<path d="M60 145H100V120H340V145H440" fill="none" stroke="#22c55e" stroke-width="2"/>
<text x="100" y="180">saves 1</text>
<text x="220" y="180">saves 1</text>
<text x="340" y="180">saves 0</text>
</svg>

Inside are two small latches that act like an **airlock** 🚀 with two doors that are never open together:

- 🔽 **Clock low:** the first door is open. New data enters the first latch, but the output does not change.
- 🔼 **Clock high:** the first door closes and the second opens. The captured value moves to the output.

Eight flip-flops side by side make an 8-bit register, like the ones in your ATmega.

### 🔢 Clock and data together

On a 5 V board, a high voltage (near 5 V) means **1** and a low voltage (near 0 V) means **0**. Here the data changes on falling edges, so it is steady when each rising edge reads it.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 175" width="100%" style="display:block;margin:0 auto;max-width:480px" role="img" aria-label="A data line carrying the bits 10110010, read on each rising clock edge" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M95 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M145 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M195 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M245 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M295 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M345 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M395 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M445 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<text x="30" y="50">Clock</text>
<text x="30" y="110">5 V</text>
<text x="30" y="140">0 V</text>
<path d="M70 60H95V30H120V60H145V30H170V60H195V30H220V60H245V30H270V60H295V30H320V60H345V30H370V60H395V30H420V60H445V30H470V60" fill="none" stroke="#3b82f6" stroke-width="2"/>
<path d="M70 105V105H120V135H170V105H220V105H270V135H320V135H370V105H420V135H470" fill="none" stroke="#f59e0b" stroke-width="2"/>
<text x="95" y="165">1</text>
<text x="145" y="165">0</text>
<text x="195" y="165">1</text>
<text x="245" y="165">1</text>
<text x="295" y="165">0</text>
<text x="345" y="165">0</text>
<text x="395" y="165">1</text>
<text x="445" y="165">0</text>
</svg>

---

## ⏱️ 4. The Timing Rules

A flip-flop's photo comes out blurry if the subject moves. So there are two rules:

- 🛑 **Setup time:** the input must be stable shortly **before** the edge.
- ✋ **Hold time:** the input must stay stable shortly **after** the edge.

It also takes a moment for the output to change after the edge (**clock-to-output delay**).

This leads to the golden rule:

> 🏆 **One clock period must be long enough for data to leave one flip-flop, pass through the slowest logic, and be ready at the next flip-flop.**

That slowest route is the **critical path**. Like the slowest hiker in a group 🥾, it sets the pace for everyone.

This is why overclocking has a limit. If the tick comes too early, the chip saves a value that is not ready. 💥

---

## 🔄 5. What Is a Clock Cycle?

A **cycle** is the time from one rising edge to the next.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 150" width="100%" style="display:block;margin:0 auto;max-width:470px" role="img" aria-label="Anatomy of a clock signal: period, high and low levels, rising and falling edges" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M60 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M180 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M300 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M20 100H60V50H120V100H180V50H240V100H300V50H360V100H420V50H450" fill="none" stroke="#3b82f6" stroke-width="2"/>
<path d="M64 25H176M70 20L64 25L70 30M170 20L176 25L170 30" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="120" y="17">one cycle (period)</text>
<text x="210" y="42" fill="#22c55e">HIGH (1)</text>
<text x="270" y="118" fill="#ef4444">LOW (0)</text>
<text x="60" y="140" fill="#22c55e">↑ rising edge</text>
<text x="360" y="140" fill="#ef4444">↓ falling edge</text>
</svg>

The length of one cycle is **1 ÷ frequency**:

| Clock | One cycle lasts |
|---|---|
| 1 MHz | 1000 ns |
| 8 MHz | 125 ns |
| 16 MHz | 62.5 ns |
| 20 MHz | 50 ns |

---

## 🏃 6. Cycles and Instructions on the ATmega

Not every instruction costs the same. Here are some examples from the ATmega328P:

| Instruction | What it does | Cycles |
|---|---|---|
| `ADD`, `MOV`, `LDI` | Add, copy, load a number | 1 |
| `MUL` | Multiply | 2 |
| `LD`, `ST` | Read or write data memory | usually 2 |
| `SBI`, `CBI` | Set or clear an I/O bit | 2 |
| `BREQ`, `BRNE` | Conditional branch | 1 (not taken) or 2 (taken) |
| `RJMP` | Short jump | 2 |
| `CALL`, `RET` | Call a function, return | 4 |

### 🏭 The two-stage pipeline

The AVR core does two jobs at once: while it **executes** one instruction, it **fetches** the next one.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 170" width="100%" style="display:block;margin:0 auto;max-width:490px" role="img" aria-label="Two-stage pipeline: each instruction is fetched while the previous one executes" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<text x="175" y="20">Cycle 1</text>
<text x="265" y="20">Cycle 2</text>
<text x="355" y="20">Cycle 3</text>
<text x="445" y="20">Cycle 4</text>
<text x="65" y="55">Instruction 1</text>
<rect x="135" y="32" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="175" y="55">Fetch</text>
<rect x="225" y="32" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="265" y="55">Execute</text>
<text x="65" y="100">Instruction 2</text>
<rect x="225" y="77" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="265" y="100">Fetch</text>
<rect x="315" y="77" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="355" y="100">Execute</text>
<text x="65" y="145">Instruction 3</text>
<rect x="315" y="122" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="355" y="145">Fetch</text>
<rect x="405" y="122" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="445" y="145">Execute</text>
</svg>

It works like a small assembly line. That is how many instructions finish at a rate of one per cycle. When the program jumps, the already fetched instruction is thrown away, which is one reason jumps cost extra. 🗑️

### 📊 CPI and IPC

- **CPI** = average **cycles per instruction**
- **IPC** = average **instructions per cycle** (1 ÷ CPI)

> ⏳ **Run time = number of instructions × CPI × length of one cycle**

The ATmega has an IPC somewhat **below 1**, depending on your code. Big desktop processors can finish several instructions per cycle by doing many things in parallel. So **MHz alone does not tell you how fast a chip is.**

### 🔬 Try the math

```asm
loop:
    sbi  PINB, 5    ; toggle pin PB5     (2 cycles)
    rjmp loop       ; go back            (2 cycles)
```

The pin flips every 4 cycles. At 16 MHz that is every **250 ns**. Two flips make one full wave, so you get a **2 MHz square wave**. 🎯 You can predict it exactly, which is a great strength of microcontrollers.

(On the Uno, PB5 is digital pin 13. The pin must first be set as an output.)

---

## 🕰️ 7. Where Does the ATmega Get Its Clock?

The ATmega328P lets you choose:

| Source | Good for | Keep in mind |
|---|---|---|
| 🏠 **Internal RC, 8 MHz** | Cheap, no extra parts | Less accurate (about ±10% with factory calibration) |
| 💎 **External crystal** | UART, USB adapters, precise timing | Needs extra parts and two pins |
| 🪨 **Ceramic resonator** | A middle choice | Less precise than a crystal |
| 🐌 **Internal 128 kHz** | Very slow, low-power jobs | Not precise |
| 🔌 **External clock signal** | Sharing a clock with other hardware | The signal must be present for the chip to run |

📦 **Factory setting:** a new chip uses the internal 8 MHz oscillator divided by 8, so it runs at **1 MHz**.

🔧 **Fuse bits** select the source. ⚠️ Check them twice! If you select an external clock that isn't there, the chip will seem dead until you supply one.

⚡ **Voltage matters.** The maximum speed is about **4 MHz at 1.8 V**, **10 MHz at 2.7 V** and **20 MHz at 4.5 V**. Lower voltage makes transistors switch more slowly.

---

## 🎚️ 8. Changing the Speed: The Prescaler

The **system clock prescaler** divides the clock by 1, 2, 4 and so on up to 256, even while your program is running.

```c
#include <avr/power.h>

clock_prescale_set(clock_div_2);   // 16 MHz becomes 8 MHz
```

🔋 A slower clock uses less power. **Sleep modes** save even more by stopping parts of the clock system.

⚠️ Functions such as `_delay_ms()` rely on the `F_CPU` value you give the compiler. If the real clock differs, your delays will be wrong. Changing the prescaler at run time does not update `F_CPU`.

---

## ⏲️ 9. Timers: Putting the Heartbeat to Work

A **timer** is a hardware counter driven by the clock (or another source). It counts while your program does other things. 🙌

Want something to happen **once per second** at 16 MHz?

1. Divide the clock by 256: 16,000,000 ÷ 256 = **62,500 ticks per second**.
2. Make Timer1 count from **0 to 62,499** (that is 62,500 ticks).

```c
TCCR1A = 0;
TCCR1B = (1 << WGM12) | (1 << CS12);  // CTC mode, divide by 256
OCR1A  = 62499;                       // top value
TIMSK1 = (1 << OCIE1A);               // enable compare interrupt
// then call sei() and write ISR(TIMER1_COMPA_vect)
```

Other peripherals also need suitable clock speeds. The **UART** needs an accurate clock to hit its baud rate, and the **ADC** works best between **50 and 200 kHz** for full resolution.

---

## 🎲 10. When the Outside World Doesn't Follow Your Clock

A button press can arrive at **any** moment, even right on a clock edge. That breaks the setup and hold rules, and the flip-flop can become **metastable**: stuck for a short time between 0 and 1, like a coin spinning on its edge 🪙.

The fix is a **synchronizer**, which gives the value time to settle before the CPU uses it. ATmega input pins have one built in. It makes a failure extremely unlikely and adds a delay of about 0.5 to 1.5 cycles.

🔘 This does **not** remove **button bounce**. That is a mechanical problem, and you still need debouncing.

---

## 🤔 11. Is a Clock Really Necessary?

Strictly, **no**. **Asynchronous** processors, such as the research **AMULET** chips based on ARM, have no global clock. Their parts use "ready" and "got it" signals 🤝 to coordinate.

This can save power, but such chips are harder to design and test. That is why clocked designs are by far the most common.

---

## ✅ Summary

| Idea | In one sentence |
|---|---|
| ⏰ Clock | A shared signal that says "now" |
| 🚪 Flip-flop | Saves one bit on a clock edge |
| 🐢 Propagation delay | Logic needs time to produce the right answer |
| 🥾 Critical path | The slowest route limits the speed |
| 🔄 Cycle | The time from one rising edge to the next |
| 📊 CPI | How many cycles an instruction needs on average |
| 🎚️ Prescaler | Divides the clock to suit the job and save power |

> 💓 **The clock is not what powers the chip. It is what keeps it in step:** the logic thinks between ticks, and the flip-flops remember on each tick.