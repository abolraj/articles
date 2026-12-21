---
title: "ATmega8 Architecture: A Complete Guide to Memory, Fuses, Reset, and Pins"
date: 2026-12-21
excerpt: "Flash, EEPROM, fuses (LFUSE/HFUSE), RESET, and PDIP-28 pins — explained with correct ATmega8 values, verified AVRDUDE commands, and a transparent architecture SVG."
---

# ATmega8 Architecture: A Complete Guide to Memory, Fuses, Reset, and Pins

---

![atmega8](./atmega8.webp)

## 1. Memory Architecture: Flash, EEPROM, and SRAM

![avr schema](./schema.webp)

The ATmega8 uses a **Harvard architecture**: program memory and data memory are physically separate, with independent address spaces.

### 1.1 Flash Memory (Program Storage)

- **Size:** 8 KB of In-System Reprogrammable Flash.
- **Organization:** AVR instructions are 16 or 32 bits wide, so the Flash is organized as **4K × 16 bits**.
- **Endurance:** at least **10,000 write/erase cycles**.
- **Addressing:** The Program Counter is **12 bits wide**, addressing the 4K program memory locations.
- **Sections:** The Flash is split into a **Boot Program section** and an **Application Program section**, allowing a bootloader to reprogram the application section without an external programmer.

**Practical note:** Flash is where your compiled C or assembly code lives. Write it via an ISP programmer or a bootloader. Do not use it for frequently changing runtime data.

### 1.2 EEPROM (Non-Volatile Data Storage)

- **Size:** **512 bytes**.
- **Endurance:** **100,000 write/erase cycles** (higher than Flash).
- **Access:** Through dedicated registers — **EEARH/EEARL** (address), **EEDR** (data), **EECR** (control). Address space is **0 to 511**.

**Why EEPROM matters:** Use it for calibration values, user settings, or counters that must survive power loss.

**Example (avr-libc):**

```c
#include <avr/eeprom.h>

uint8_t saved_value;

eeprom_write_byte((uint8_t*)0, 0xAB);   // write at address 0
saved_value = eeprom_read_byte((uint8_t*)0);
```

At the register level, you would wait for the EEPROM ready flag, load EEAR, write EEDR, then trigger the write by setting the EEPE bit in EECR. The avr-libc functions sequence this for you.

### 1.3 SRAM (Volatile Data Memory)

- **Size:** **1 KB**.
- **Role:** Variables, stack, runtime data. Lost on power-down.
- **Memory map:** The lower **1120** data memory locations address the Register File (32 bytes), I/O Memory (64 bytes), and internal SRAM (1024 bytes).

**Summary table:**

| Memory | Size | Volatile? | Typical Use | Endurance |
|---|---|---|---|---|
| Flash | 8 KB (4K × 16) | No | Program code | ≥10,000 cycles |
| EEPROM | 512 bytes | No | Persistent data | 100,000 cycles |
| SRAM | 1 KB | Yes | Variables, stack | Unlimited while powered |

---

## 2. Fuses: Low Fuse Byte and High Fuse Byte

Fuses are **non-volatile configuration bits** that configure the chip **before your program starts**: clock source, reset pin behavior, bootloader, SPI programming, brown-out detection, watchdog.

**Critical rule:** a fuse bit is **programmed when it is 0** and **unprogrammed when it is 1**. This is the opposite of intuition. So in a byte like `0xD9`, every `0` bit is "enabled/programmed."

The ATmega8 has **two fuse bytes** (Low and High). It has **no Extended Fuse Byte** — that appears on later AVRs such as the ATmega168.

### 2.1 Low Fuse Byte Bit Map (ATmega8)

| Bit | Name | Function |
|---|---|---|
| 7 | BODLEVEL | Brown-out detect level |
| 6 | BODEN | Brown-out detect enable (0 = enabled) |
| 5 | SUT1 | Start-up time |
| 4 | SUT0 | Start-up time |
| 3 | CKSEL3 | Clock source select |
| 2 | CKSEL2 | Clock source select |
| 1 | CKSEL1 | Clock source select |
| 0 | CKSEL0 | Clock source select |

**CKSEL encoding (ATmega8):**

| CKSEL3..0 | Clock source |
|---|---|
| 0000 | External clock |
| 0001 | Internal RC 1 MHz |
| 0010 | Internal RC 2 MHz |
| 0011 | Internal RC 4 MHz |
| 0100 | Internal RC 8 MHz |
| 0101–0111 | Reserved |
| 1000–1111 | External crystal / ceramic resonator (various ranges) |

**Common Low Fuse values:**

| Low Fuse | Meaning |
|---|---|
| `0xE1` | **Factory default** — internal 1 MHz RC, BOD disabled, SUT=10 |
| `0xE4` | Internal 8 MHz RC, BOD disabled, SUT=10 |
| `0xA4` | Internal 8 MHz RC, BOD **enabled**, SUT=10 |
| `0x9F` | **External crystal/resonator** (CKSEL=1111), BOD enabled, SUT=01 |
| `0xFF` | External crystal/resonator, BOD disabled, SUT=11 (longest startup) |

### 2.2 High Fuse Byte Bit Map (ATmega8)

| Bit | Name | Function |
|---|---|---|
| 7 | RSTDISBL | Disable external RESET pin (0 = disabled) |
| 6 | WDTON | Force watchdog on (0 = forced on) |
| 5 | SPIEN | Enable SPI programming (0 = enabled) |
| 4 | CKOPT | Oscillator option |
| 3 | EESAVE | Preserve EEPROM on chip erase (0 = preserve) |
| 2 | BOOTSZ1 | Boot section size |
| 1 | BOOTSZ0 | Boot section size |
| 0 | BOOTRST | Reset vector to boot section (0 = boot) |

**BOOTSZ encoding (ATmega8):** `00` → 1024 words, `01` → 512 words, `10` → 256 words, `11` → 128 words.

**Common High Fuse values:**

| High Fuse | Meaning |
|---|---|
| `0xD9` | **Factory default** — reset enabled, SPI enabled, no bootloader, EEPROM preserved |
| `0xD8` | Bootloader enabled (BOOTRST programmed), EEPROM preserved, SPI enabled |
| `0xC1` | No bootloader, reset and SPI enabled, CKOPT/EESAVE programmed |
| `0xD1` | No bootloader, EEPROM preserved, reset and SPI enabled |

**Warning:** `RSTDISBL` (bit 7 = 0) disables the RESET pin and turns PC6 into general I/O. You then **lose ISP programming** and need a high-voltage programmer to recover. `SPIEN` must stay `0` for normal ISP use.

### 2.3 Reading and Writing Fuses with AVRDUDE

The official AVRDUDE documentation (`avrdudes.github.io`) confirms:

- **Appendix C (List of Programmers)** lists `usbasp` as a valid programmer ID.
- **Appendix D (List of Parts)** lists `m8` (ATmega8, ATmega8L) as a valid part ID; `atmega8` is also accepted.

**Always read the current fuses first:**

```bash
avrdude -c usbasp -p m8 -U lfuse:r:-:h -U hfuse:r:-:h
```

The `r:-:h` means "read, output to stdout, hexadecimal."

**Write fuses (syntax: `-U <fuse>:w:<value>:m`):**

Factory-like default (internal 1 MHz RC, no bootloader):

```bash
avrdude -c usbasp -p m8 \
  -U lfuse:w:0xE1:m \
  -U hfuse:w:0xD9:m
```

Internal 8 MHz RC, no bootloader, EEPROM preserved:

```bash
avrdude -c usbasp -p m8 \
  -U lfuse:w:0xE4:m \
  -U hfuse:w:0xD9:m
```

External crystal, no bootloader:

```bash
avrdude -c usbasp -p m8 \
  -U lfuse:w:0x9F:m \
  -U hfuse:w:0xC1:m
```

Bootloader enabled:

```bash
avrdude -c usbasp -p m8 \
  -U lfuse:w:0xE1:m \
  -U hfuse:w:0xD8:m
```

**Slow-clock tip:** If the chip is running on its internal 1 MHz oscillator, the default ISP clock can be too fast. Add `-B 125kHz` (or `-B 10.0`) to slow it down:

```bash
avrdude -c usbasp -p m8 -B 125kHz \
  -U lfuse:w:0xE1:m \
  -U hfuse:w:0xD9:m
```

The `-B` flag is optional for syntax but often necessary in practice with slow clocks.

**Verify:** always re-read fuses after writing and confirm they match your intent. Use a fuse calculator (e.g., the Engbedded AVR Fuse Calculator) to cross-check.

---

## 3. The RESET Pin (PC6)

The RESET pin is shared with **PC6** (pin 1 on the 28-pin PDIP). Behavior depends on the `RSTDISBL` fuse:

- **RSTDISBL unprogrammed (default, bit = 1):** PC6 is the **Reset input**. A low level longer than the minimum pulse width resets the MCU, even without a clock.
- **RSTDISBL programmed (bit = 0):** PC6 becomes a **general-purpose I/O pin**; external reset is disabled. Only use this if you have a high-voltage programmer or another recovery path.

### Practical reset circuit

The manufacturer recommends an **external pull-up** in noisy environments. Standard practice: a **10 kΩ resistor from RESET to VCC**. A push-button from RESET to GND gives manual reset.

```text
VCC ──[ 10 kΩ ]── RESET (pin 1, PC6)
                  │
                  └──[ push-button ]── GND
```

Press → RESET pulled low → CPU restarts. Release → 10 kΩ pulls RESET back to VCC.

**Note:** If you program `RSTDISBL`, this circuit no longer resets the chip; PC6 becomes I/O and you lose ISP.

---

## 4. Pins and Ports of the ATmega8

The 28-pin PDIP has **Port B (8 bits)**, **Port C (7 bits)**, and **Port D (8 bits)**. Most pins are **multiplexed** with alternate functions (ADC, timers, UART, SPI, I²C).

### 4.1 Pin Overview (PDIP-28)

| Pin | Port / Function | Typical Alternate Functions |
|---|---|---|
| 1 | **PC6 / RESET** | Reset input (or I/O if RSTDISBL programmed) |
| 2 | PD0 | RXD (UART receive) |
| 3 | PD1 | TXD (UART transmit) |
| 4 | PD2 | INT0 (external interrupt 0) |
| 5 | PD3 | INT1 (external interrupt 1) |
| 6 | PD4 | XCK / T0 (timer/counter external clock) |
| 7 | VCC | Digital supply |
| 8 | GND | Ground |
| 9 | PB6 | XTAL1 / TOSC1 |
| 10 | PB7 | XTAL2 / TOSC2 |
| 11 | PD5 | T1 (timer/counter external clock) |
| 12 | PD6 | AIN0 (analog comparator +) |
| 13 | PD7 | AIN1 (analog comparator −) |
| 14 | PB0 | ICP1 (timer input capture) |
| 15 | PB1 | OC1A (timer output compare) |
| 16 | PB2 | SS / OC1B |
| 17 | PB3 | MOSI / OC2 |
| 18 | PB4 | MISO |
| 19 | PB5 | SCK |
| 20 | AVCC | Analog supply for ADC |
| 21 | AREF | Analog reference |
| 22 | GND | Ground |
| 23 | PC0 | ADC0 |
| 24 | PC1 | ADC1 |
| 25 | PC2 | ADC2 |
| 26 | PC3 | ADC3 |
| 27 | PC4 | ADC4 / SDA (I²C data) |
| 28 | PC5 | ADC5 / SCL (I²C clock) |

### 4.2 Port Characteristics

- **Port B (PB7..PB0):** 8-bit bidirectional I/O with internal pull-ups. PB6/PB7 are the crystal pins when an external clock is selected. PB3–PB5 carry SPI (MOSI, MISO, SCK) when SPI is enabled.
- **Port C (PC5..PC0):** 7-bit bidirectional I/O (PC6 is reset/I/O). PC0–PC5 are ADC inputs. PC4/PC5 can be I²C SDA/SCL.
- **Port D (PD7..PD0):** 8-bit bidirectional I/O. PD0/PD1 are UART RX/TX, PD2/PD3 external interrupts, PD4–PD7 timer/comparator functions.

All ports have **selectable internal pull-ups** per bit. Enable a pull-up by writing a `1` to the PORT bit while the pin is configured as input.

### 4.3 Practical pin usage example

Blink an LED on **PB0**, read a button on **PD2**:

```c
#include <avr/io.h>
#include <util/delay.h>

int main(void) {
    DDRB |= (1 << PB0);          // PB0 as output

    DDRD &= ~(1 << PD2);         // PD2 as input
    PORTD |= (1 << PD2);         // enable internal pull-up

    while (1) {
        if (!(PIND & (1 << PD2))) {   // button pressed (active low)
            PORTB |= (1 << PB0);       // LED on
        } else {
            PORTB &= ~(1 << PB0);      // LED off
        }
        _delay_ms(10);
    }
}
```

---

## 5. Complete Example: LED + Persistent Counter

System:
1. Internal 8 MHz RC oscillator (Low Fuse `0xE4`).
2. No bootloader, EEPROM preserved (High Fuse `0xD9`).
3. RESET pin enabled (RSTDISBL unprogrammed).
4. Blink LED on **PB0**.
5. Store a counter in **EEPROM** so it persists across power cycles.

**Fuse command:**

```bash
avrdude -c usbasp -p m8 \
  -U lfuse:w:0xE4:m \
  -U hfuse:w:0xD9:m
```

**Application code:**

```c
#include <avr/io.h>
#include <avr/eeprom.h>
#include <util/delay.h>

int main(void) {
    uint8_t count;

    DDRB |= (1 << PB0);                       // PB0 output

    count = eeprom_read_byte((uint8_t*)0);    // read stored count
    if (count == 0xFF) {                      // erased EEPROM on first run
        count = 0;
    }

    while (1) {
        PORTB ^= (1 << PB0);                  // toggle LED
        _delay_ms(500);

        count++;
        eeprom_write_byte((uint8_t*)0, count); // save count
    }
}
```

This combines **Flash** (code), **EEPROM** (persistent counter), **fuses** (clock selection), and **pins** (PB0 output) into one coherent project, with RESET still available for programming.

---

## 6. Quick Reference: Common Pitfalls

| Topic | Common Mistake | Correct Approach |
|---|---|---|
| Fuses | Writing `0xFF` and thinking everything is "enabled" | Remember: **0 = programmed/enabled, 1 = unprogrammed/disabled** |
| Fuse values | Assuming `0x9F` is internal 1 MHz RC | `0x9F` selects an **external crystal**; `0xE1` is the factory internal 1 MHz RC default |
| Clock fuse | Setting an external crystal fuse without a crystal | Start with `0xE1` or `0xE4` until your hardware is ready |
| RSTDISBL | Programming RSTDISBL accidentally | Only with a high-voltage programmer; otherwise you lose ISP |
| EEPROM | Writing in a tight loop | Endurance is ~100k cycles; update infrequently |
| Reset pin | Leaving RESET floating | Add a **10 kΩ pull-up** to VCC |
| Pin multiplexing | Using a pin without checking alternate functions | Check the pinout table (ADC, SPI, UART, timers) |
| Slow clock ISP | ISP fails on 1 MHz internal RC | Add `-B 125kHz` to AVRDUDE |

---

## 7. Verifying Your Fuse Bytes

Before writing any fuse, do this:

1. Read current values: `avrdude -c usbasp -p m8 -U lfuse:r:-:h -U hfuse:r:-:h`
2. Compute your intended byte from the bit tables in Section 2 (remember 0 = programmed).
3. Cross-check with a fuse calculator.
4. Write, then read back to confirm.

**Example walk-through:** to get internal 8 MHz RC with BOD disabled and longest startup:
- `CKSEL = 0100` (8 MHz internal) → bits 3..0 = 0100
- `SUT = 10` → bits 5..4 = 10
- `BODEN = 1` (disabled) → bit 6 = 1
- `BODLEVEL = 1` → bit 7 = 1
- Byte = `1110 0100` = **`0xE4`** ✔

---


## Conclusion

The ATmega8 becomes clear once you separate its systems:

- **Flash** stores the program (8 KB, ~10k cycles).
- **EEPROM** stores persistent data (512 bytes, ~100k cycles).
- **SRAM** holds volatile runtime data (1 KB).
- **Fuses** are non-volatile config bits (Low and High bytes; no Extended byte) — **0 means programmed**.
- The **RESET pin** (PC6) is an active-low input; pull it up with 10 kΩ; it can be disabled via `RSTDISBL`.
- **Pins** are grouped into Ports B, C, D with internal pull-ups and multiplexed alternate functions.

With the corrected fuse values (`0xE1`/`0xD9` factory default, `0xE4` for internal 8 MHz, `0x9F` for external crystal) and AVRDUDE commands matching the official documentation (`avrdudes.github.io`, Appendix C/D), you can configure and program the ATmega8 with confidence.