---
title: Working with the ATmega8: Pins, Arduino IDE and AVR C (avr-gcc)
date: 2026-12-22
excerpt: ATmega8 Arduino AVR C
---

# 🔧 Working with the ATmega8

### Pins, the Arduino IDE, and AVR C with avr-gcc, learned through 22 working examples

> The **ATmega8** is a small, cheap, breadboard-friendly microcontroller. It is a perfect chip for learning how microcontrollers really work. In this guide you will learn **how to read its pinout, how pins are named and chosen in code, and how to program it in two ways**: the **Arduino IDE** (fast and easy) and **plain C with avr-gcc** (small, fast, full control).

**What you need:** an ATmega8 chip, an Arduino Mega or Uno set up as an ISP programmer (see the *Arduino as ISP* guide), a breadboard, jumper wires, LEDs, 330 Ω resistors, push buttons, and a 10 kΩ potentiometer.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400" width="100%" role="img" aria-label="ATmega8 DIP-28 chip overview with colour-coded pins and key specifications" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" style="max-width:720px;height:auto;display:block;background:none;margin: 0 auto;">
<rect x="20" y="18" width="11" height="11" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="#3e63dd"/>
<text x="36" y="28" font-size="11">Port B</text>
<rect x="100" y="18" width="11" height="11" rx="2" fill="#30a46c" fill-opacity=".4" stroke="#30a46c"/>
<text x="116" y="28" font-size="11">Port C · analog</text>
<rect x="225" y="18" width="11" height="11" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="#8e4ec6"/>
<text x="241" y="28" font-size="11">Port D</text>
<rect x="305" y="18" width="11" height="11" rx="2" fill="#e5484d" fill-opacity=".4" stroke="#e5484d"/>
<text x="321" y="28" font-size="11">Power</text>
<rect x="385" y="18" width="11" height="11" rx="2" fill="#f76b15" fill-opacity=".4" stroke="#f76b15"/>
<text x="401" y="28" font-size="11">RESET</text>
<rect x="465" y="18" width="11" height="11" rx="2" fill="#d19900" fill-opacity=".4" stroke="#d19900"/>
<text x="481" y="28" font-size="11">Crystal / AREF</text>
<rect x="590" y="18" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="606" y="28" font-size="11">GND</text>
<rect x="220" y="250" width="14" height="20" rx="2" fill="#f76b15" fill-opacity=".4" stroke="currentColor"/>
<text x="227" y="264" font-size="9" text-anchor="middle">1</text>
<rect x="220" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="227" y="104" font-size="9" text-anchor="middle">28</text>
<rect x="240" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="247" y="264" font-size="9" text-anchor="middle">2</text>
<rect x="240" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="247" y="104" font-size="9" text-anchor="middle">27</text>
<rect x="260" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="267" y="264" font-size="9" text-anchor="middle">3</text>
<rect x="260" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="267" y="104" font-size="9" text-anchor="middle">26</text>
<rect x="280" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="287" y="264" font-size="9" text-anchor="middle">4</text>
<rect x="280" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="287" y="104" font-size="9" text-anchor="middle">25</text>
<rect x="300" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="307" y="264" font-size="9" text-anchor="middle">5</text>
<rect x="300" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="307" y="104" font-size="9" text-anchor="middle">24</text>
<rect x="320" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="327" y="264" font-size="9" text-anchor="middle">6</text>
<rect x="320" y="90" width="14" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="327" y="104" font-size="9" text-anchor="middle">23</text>
<rect x="340" y="250" width="14" height="20" rx="2" fill="#e5484d" fill-opacity=".4" stroke="currentColor"/>
<text x="347" y="264" font-size="9" text-anchor="middle">7</text>
<rect x="340" y="90" width="14" height="20" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="347" y="104" font-size="9" text-anchor="middle">22</text>
<rect x="360" y="250" width="14" height="20" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="367" y="264" font-size="9" text-anchor="middle">8</text>
<rect x="360" y="90" width="14" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="367" y="104" font-size="9" text-anchor="middle">21</text>
<rect x="380" y="250" width="14" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="387" y="264" font-size="9" text-anchor="middle">9</text>
<rect x="380" y="90" width="14" height="20" rx="2" fill="#e5484d" fill-opacity=".4" stroke="currentColor"/>
<text x="387" y="104" font-size="9" text-anchor="middle">20</text>
<rect x="400" y="250" width="14" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="407" y="264" font-size="9" text-anchor="middle">10</text>
<rect x="400" y="90" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="407" y="104" font-size="9" text-anchor="middle">19</text>
<rect x="420" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="427" y="264" font-size="9" text-anchor="middle">11</text>
<rect x="420" y="90" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="427" y="104" font-size="9" text-anchor="middle">18</text>
<rect x="440" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="447" y="264" font-size="9" text-anchor="middle">12</text>
<rect x="440" y="90" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="447" y="104" font-size="9" text-anchor="middle">17</text>
<rect x="460" y="250" width="14" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="467" y="264" font-size="9" text-anchor="middle">13</text>
<rect x="460" y="90" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="467" y="104" font-size="9" text-anchor="middle">16</text>
<rect x="480" y="250" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="487" y="264" font-size="9" text-anchor="middle">14</text>
<rect x="480" y="90" width="14" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="487" y="104" font-size="9" text-anchor="middle">15</text>
<rect x="210" y="110" width="300" height="140" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/>
<path d="M210 170a10 10 0 0 1 0 20" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="228" cy="234" r="3.5"/>
<text x="360" y="168" font-size="28" text-anchor="middle" font-weight="bold">ATmega8</text>
<text x="360" y="192" font-size="12" text-anchor="middle" fill-opacity=".8">8-bit AVR microcontroller</text>
<text x="360" y="212" font-size="12" text-anchor="middle" fill-opacity=".8">DIP-28 · 28-pin package</text>
<text x="200" y="184" font-size="10" text-anchor="end" fill-opacity=".7">notch</text>
<text x="227" y="288" font-size="10" text-anchor="middle" fill-opacity=".7">pin 1</text>
<rect x="30" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="80" y="331" font-size="18" text-anchor="middle" font-weight="bold">8 KB</text>
<text x="80" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">Flash</text>
<rect x="142" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="192" y="331" font-size="18" text-anchor="middle" font-weight="bold">1 KB</text>
<text x="192" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">SRAM</text>
<rect x="254" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="304" y="331" font-size="18" text-anchor="middle" font-weight="bold">512 B</text>
<text x="304" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">EEPROM</text>
<rect x="366" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="416" y="331" font-size="18" text-anchor="middle" font-weight="bold">23</text>
<text x="416" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">I/O pins</text>
<rect x="478" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="528" y="331" font-size="18" text-anchor="middle" font-weight="bold">10-bit</text>
<text x="528" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">ADC · 6 ch</text>
<rect x="590" y="304" width="100" height="58" rx="8" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="640" y="331" font-size="18" text-anchor="middle" font-weight="bold">3</text>
<text x="640" y="350" font-size="11" text-anchor="middle" fill-opacity=".8">PWM outputs</text>
<text x="360" y="388" font-size="12" text-anchor="middle" fill-opacity=".8">Peripherals: UART · SPI · I²C (TWI) · Timer0 / Timer1 / Timer2</text>
</svg>

---

## 📑 Contents

1. [The ATmega8 at a glance](#1-the-atmega8-at-a-glance)
2. [The pinout](#2-the-pinout)
3. [How pins are picked in a program](#3-how-pins-are-picked-in-a-program)
4. [The minimum circuit](#4-the-minimum-circuit)
5. [Method A: the Arduino IDE (9 examples)](#5-method-a-the-arduino-ide)
6. [Method B: AVR C with avr-gcc (13 examples)](#6-method-b-avr-c-with-avr-gcc)
7. [Arduino vs AVR C, side by side](#7-arduino-vs-avr-c-side-by-side)
8. [Clock and fuses](#8-clock-and-fuses)
9. [Troubleshooting](#9-troubleshooting)
10. [Learning path and project ideas](#10-learning-path-and-project-ideas)
11. [Quick reference card](#11-quick-reference-card)

---

## 1. The ATmega8 at a glance

| Feature | Value |
|---|---|
| 📦 Package | DIP-28 (fits a breadboard) |
| 💾 Flash (program) | 8 KB |
| 🧠 SRAM | 1 KB |
| 🗃️ EEPROM | 512 bytes |
| 🔌 I/O pins | 23, in three ports: **B**, **C**, **D** |
| 📈 ADC | 10-bit, 6 channels (ADC0 to ADC5) |
| ⏱️ Timers | Timer0 (8-bit), Timer1 (16-bit), Timer2 (8-bit) |
| 🌗 PWM outputs | 3 (OC1A, OC1B, OC2) |
| 💬 Serial buses | 1 UART, 1 SPI, 1 I²C (called TWI) |
| 🕐 Default clock | Internal RC oscillator, 1 MHz |

### Which version do you have?

Read the text printed on the chip:

| Marking | Voltage range | Max speed |
|---|---|---|
| **ATmega8A-PU** | 2.7 to 5.5 V | 16 MHz (at 4.5 V and up) |
| **ATmega8L-8PU** | 2.7 to 5.5 V | 8 MHz |
| **ATmega8-16PU** | 4.5 to 5.5 V | 16 MHz |

> [!NOTE]
> A single Li-ion cell (3.0 to 4.2 V) is within spec only for the **A** and **L** versions. The plain ATmega8-16PU is rated for 4.5 V and up.

---

## 2. The pinout

Hold the chip with the **notch at the top**. Pin 1 is at the top left. Count **down the left side**, then **up the right side**.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 640" width="100%" role="img" aria-label="ATmega8 DIP-28 detailed pinout with port names, alternate functions and Arduino numbers" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" style="max-width:760px;height:auto;display:block;background:none;margin: 0 auto;">
<text x="24" y="32" font-size="11" font-weight="bold" fill-opacity=".7">Arduino #</text>
<text x="736" y="32" font-size="11" text-anchor="end" font-weight="bold" fill-opacity=".7">Arduino #</text>
<rect x="300" y="60" width="160" height="516" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/>
<path d="M360 60a20 20 0 0 0 40 0" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="318" cy="80" r="4"/>
<text transform="translate(378 318) rotate(-90)" font-size="28" font-weight="bold" text-anchor="middle">ATmega8</text>
<text transform="translate(420 318) rotate(-90)" font-size="12" text-anchor="middle" fill-opacity=".7">DIP-28 · top view</text>
<rect x="282" y="74" width="18" height="20" rx="2" fill="#f76b15" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="88" font-size="11" text-anchor="middle">1</text>
<rect x="460" y="74" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="88" font-size="11" text-anchor="middle">28</text>
<text x="274" y="89" font-size="13" text-anchor="end"><tspan fill-opacity=".75">RESET</tspan><tspan dx="8" font-weight="bold" fill="#f76b15">PC6</tspan></text>
<text x="488" y="89" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC5</tspan><tspan dx="8" fill-opacity=".75">ADC5 / SCL</tspan></text>
<text x="736" y="89" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A5</text>
<rect x="282" y="110" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="124" font-size="11" text-anchor="middle">2</text>
<rect x="460" y="110" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="124" font-size="11" text-anchor="middle">27</text>
<text x="274" y="125" font-size="13" text-anchor="end"><tspan fill-opacity=".75">RXD</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD0</tspan></text>
<text x="24" y="125" font-size="12" font-weight="bold" fill="#8e4ec6">D0</text>
<text x="488" y="125" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC4</tspan><tspan dx="8" fill-opacity=".75">ADC4 / SDA</tspan></text>
<text x="736" y="125" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A4</text>
<rect x="282" y="146" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="160" font-size="11" text-anchor="middle">3</text>
<rect x="460" y="146" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="160" font-size="11" text-anchor="middle">26</text>
<text x="274" y="161" font-size="13" text-anchor="end"><tspan fill-opacity=".75">TXD</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD1</tspan></text>
<text x="24" y="161" font-size="12" font-weight="bold" fill="#8e4ec6">D1</text>
<text x="488" y="161" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC3</tspan><tspan dx="8" fill-opacity=".75">ADC3</tspan></text>
<text x="736" y="161" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A3</text>
<rect x="282" y="182" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="196" font-size="11" text-anchor="middle">4</text>
<rect x="460" y="182" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="196" font-size="11" text-anchor="middle">25</text>
<text x="274" y="197" font-size="13" text-anchor="end"><tspan fill-opacity=".75">INT0</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD2</tspan></text>
<text x="24" y="197" font-size="12" font-weight="bold" fill="#8e4ec6">D2</text>
<text x="488" y="197" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC2</tspan><tspan dx="8" fill-opacity=".75">ADC2</tspan></text>
<text x="736" y="197" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A2</text>
<rect x="282" y="218" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="232" font-size="11" text-anchor="middle">5</text>
<rect x="460" y="218" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="232" font-size="11" text-anchor="middle">24</text>
<text x="274" y="233" font-size="13" text-anchor="end"><tspan fill-opacity=".75">INT1</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD3</tspan></text>
<text x="24" y="233" font-size="12" font-weight="bold" fill="#8e4ec6">D3</text>
<text x="488" y="233" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC1</tspan><tspan dx="8" fill-opacity=".75">ADC1</tspan></text>
<text x="736" y="233" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A1</text>
<rect x="282" y="254" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="268" font-size="11" text-anchor="middle">6</text>
<rect x="460" y="254" width="18" height="20" rx="2" fill="#30a46c" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="268" font-size="11" text-anchor="middle">23</text>
<text x="274" y="269" font-size="13" text-anchor="end"><tspan fill-opacity=".75">T0</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD4</tspan></text>
<text x="24" y="269" font-size="12" font-weight="bold" fill="#8e4ec6">D4</text>
<text x="488" y="269" font-size="13"><tspan font-weight="bold" fill="#30a46c">PC0</tspan><tspan dx="8" fill-opacity=".75">ADC0</tspan></text>
<text x="736" y="269" font-size="12" text-anchor="end" font-weight="bold" fill="#30a46c">A0</text>
<rect x="282" y="290" width="18" height="20" rx="2" fill="#e5484d" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="304" font-size="11" text-anchor="middle">7</text>
<rect x="460" y="290" width="18" height="20" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="469" y="304" font-size="11" text-anchor="middle">22</text>
<text x="274" y="305" font-size="13" text-anchor="end"><tspan fill-opacity=".75">+ power</tspan><tspan dx="8" font-weight="bold" fill="#e5484d">VCC</tspan></text>
<text x="488" y="305" font-size="13"><tspan font-weight="bold" fill="currentColor">GND</tspan><tspan dx="8" fill-opacity=".75">ground</tspan></text>
<rect x="282" y="326" width="18" height="20" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="291" y="340" font-size="11" text-anchor="middle">8</text>
<rect x="460" y="326" width="18" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="340" font-size="11" text-anchor="middle">21</text>
<text x="274" y="341" font-size="13" text-anchor="end"><tspan fill-opacity=".75">ground</tspan><tspan dx="8" font-weight="bold" fill="currentColor">GND</tspan></text>
<text x="488" y="341" font-size="13"><tspan font-weight="bold" fill="#d19900">AREF</tspan><tspan dx="8" fill-opacity=".75">ADC reference</tspan></text>
<rect x="282" y="362" width="18" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="376" font-size="11" text-anchor="middle">9</text>
<rect x="460" y="362" width="18" height="20" rx="2" fill="#e5484d" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="376" font-size="11" text-anchor="middle">20</text>
<text x="274" y="377" font-size="13" text-anchor="end"><tspan fill-opacity=".75">XTAL1</tspan><tspan dx="8" font-weight="bold" fill="#d19900">PB6</tspan></text>
<text x="488" y="377" font-size="13"><tspan font-weight="bold" fill="#e5484d">AVCC</tspan><tspan dx="8" fill-opacity=".75">+ analog power</tspan></text>
<rect x="282" y="398" width="18" height="20" rx="2" fill="#d19900" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="412" font-size="11" text-anchor="middle">10</text>
<rect x="460" y="398" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="412" font-size="11" text-anchor="middle">19</text>
<text x="274" y="413" font-size="13" text-anchor="end"><tspan fill-opacity=".75">XTAL2</tspan><tspan dx="8" font-weight="bold" fill="#d19900">PB7</tspan></text>
<text x="488" y="413" font-size="13"><tspan font-weight="bold" fill="#3e63dd">PB5</tspan><tspan dx="8" fill-opacity=".75">SCK</tspan></text>
<text x="736" y="413" font-size="12" text-anchor="end" font-weight="bold" fill="#3e63dd">D13</text>
<rect x="282" y="434" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="448" font-size="11" text-anchor="middle">11</text>
<rect x="460" y="434" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="448" font-size="11" text-anchor="middle">18</text>
<text x="274" y="449" font-size="13" text-anchor="end"><tspan fill-opacity=".75">T1</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD5</tspan></text>
<text x="24" y="449" font-size="12" font-weight="bold" fill="#8e4ec6">D5</text>
<text x="488" y="449" font-size="13"><tspan font-weight="bold" fill="#3e63dd">PB4</tspan><tspan dx="8" fill-opacity=".75">MISO</tspan></text>
<text x="736" y="449" font-size="12" text-anchor="end" font-weight="bold" fill="#3e63dd">D12</text>
<rect x="282" y="470" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="484" font-size="11" text-anchor="middle">12</text>
<rect x="460" y="470" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="484" font-size="11" text-anchor="middle">17</text>
<text x="274" y="485" font-size="13" text-anchor="end"><tspan fill-opacity=".75">AIN0</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD6</tspan></text>
<text x="24" y="485" font-size="12" font-weight="bold" fill="#8e4ec6">D6</text>
<text x="488" y="485" font-size="13"><tspan font-weight="bold" fill="#3e63dd">PB3</tspan><tspan dx="8" fill-opacity=".75">MOSI / OC2</tspan><tspan dx="8" font-weight="bold" fill="#e93d82">PWM</tspan></text>
<text x="736" y="485" font-size="12" text-anchor="end" font-weight="bold" fill="#3e63dd">D11</text>
<rect x="282" y="506" width="18" height="20" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="520" font-size="11" text-anchor="middle">13</text>
<rect x="460" y="506" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="520" font-size="11" text-anchor="middle">16</text>
<text x="274" y="521" font-size="13" text-anchor="end"><tspan fill-opacity=".75">AIN1</tspan><tspan dx="8" font-weight="bold" fill="#8e4ec6">PD7</tspan></text>
<text x="24" y="521" font-size="12" font-weight="bold" fill="#8e4ec6">D7</text>
<text x="488" y="521" font-size="13"><tspan font-weight="bold" fill="#3e63dd">PB2</tspan><tspan dx="8" fill-opacity=".75">SS / OC1B</tspan><tspan dx="8" font-weight="bold" fill="#e93d82">PWM</tspan></text>
<text x="736" y="521" font-size="12" text-anchor="end" font-weight="bold" fill="#3e63dd">D10</text>
<rect x="282" y="542" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="291" y="556" font-size="11" text-anchor="middle">14</text>
<rect x="460" y="542" width="18" height="20" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="currentColor"/>
<text x="469" y="556" font-size="11" text-anchor="middle">15</text>
<text x="274" y="557" font-size="13" text-anchor="end"><tspan fill-opacity=".75">ICP1</tspan><tspan dx="8" font-weight="bold" fill="#3e63dd">PB0</tspan></text>
<text x="24" y="557" font-size="12" font-weight="bold" fill="#3e63dd">D8</text>
<text x="488" y="557" font-size="13"><tspan font-weight="bold" fill="#3e63dd">PB1</tspan><tspan dx="8" fill-opacity=".75">OC1A</tspan><tspan dx="8" font-weight="bold" fill="#e93d82">PWM</tspan></text>
<text x="736" y="557" font-size="12" text-anchor="end" font-weight="bold" fill="#3e63dd">D9</text>
<rect x="40" y="608" width="11" height="11" rx="2" fill="#3e63dd" fill-opacity=".4" stroke="#3e63dd"/>
<text x="56" y="618" font-size="11">Port B</text>
<rect x="120" y="608" width="11" height="11" rx="2" fill="#30a46c" fill-opacity=".4" stroke="#30a46c"/>
<text x="136" y="618" font-size="11">Port C · analog</text>
<rect x="250" y="608" width="11" height="11" rx="2" fill="#8e4ec6" fill-opacity=".4" stroke="#8e4ec6"/>
<text x="266" y="618" font-size="11">Port D</text>
<rect x="325" y="608" width="11" height="11" rx="2" fill="#e5484d" fill-opacity=".4" stroke="#e5484d"/>
<text x="341" y="618" font-size="11">Power</text>
<rect x="395" y="608" width="11" height="11" rx="2" fill="#f76b15" fill-opacity=".4" stroke="#f76b15"/>
<text x="411" y="618" font-size="11">RESET</text>
<rect x="470" y="608" width="11" height="11" rx="2" fill="#d19900" fill-opacity=".4" stroke="#d19900"/>
<text x="486" y="618" font-size="11">Crystal / AREF</text>
<rect x="600" y="608" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".25" stroke="currentColor"/>
<text x="616" y="618" font-size="11">GND</text>
<rect x="660" y="608" width="11" height="11" rx="2" fill="#e93d82" fill-opacity=".4" stroke="#e93d82"/>
<text x="676" y="618" font-size="11">PWM</text>
</svg>

### Full pin table (with Arduino numbers)

The Arduino numbers below are for **MiniCore**, the Arduino core for the ATmega8. It follows the same layout as an Arduino Uno.

| Physical pin | Port | Arduino number | Special functions |
|:---:|:---:|:---:|---|
| 1 | PC6 | (reset) | ⚠️ **RESET**, don't use as I/O |
| 2 | PD0 | 0 | UART RX |
| 3 | PD1 | 1 | UART TX |
| 4 | PD2 | 2 | External interrupt INT0 |
| 5 | PD3 | 3 | External interrupt INT1 |
| 6 | PD4 | 4 | Timer0 input T0 |
| 7 | VCC | | ➕ Power |
| 8 | GND | | ➖ Ground |
| 9 | PB6 | (crystal) | XTAL1 |
| 10 | PB7 | (crystal) | XTAL2 |
| 11 | PD5 | 5 | Timer1 input T1 |
| 12 | PD6 | 6 | Analog comparator AIN0 |
| 13 | PD7 | 7 | Analog comparator AIN1 |
| 14 | PB0 | 8 | Input capture ICP1 |
| 15 | PB1 | 9 | 🌗 **PWM** (OC1A) |
| 16 | PB2 | 10 | 🌗 **PWM** (OC1B), SS |
| 17 | PB3 | 11 | 🌗 **PWM** (OC2), SPI MOSI |
| 18 | PB4 | 12 | SPI MISO |
| 19 | PB5 | 13 | SPI SCK |
| 20 | AVCC | | ➕ Analog power |
| 21 | AREF | | ADC reference |
| 22 | GND | | ➖ Ground |
| 23 | PC0 | A0 | 📈 ADC0 |
| 24 | PC1 | A1 | 📈 ADC1 |
| 25 | PC2 | A2 | 📈 ADC2 |
| 26 | PC3 | A3 | 📈 ADC3 |
| 27 | PC4 | A4 | 📈 ADC4, I²C SDA |
| 28 | PC5 | A5 | 📈 ADC5, I²C SCL |

> [!IMPORTANT]
> Pins **7 and 20** are both power (+), and pins **8 and 22** are both ground. **Connect all four.**

---

## 3. How pins are picked in a program

One physical pin has **three different names**. Beginners get confused because each tool uses a different one.

| Name type | Example (the same pin) | Used by |
|---|:---:|---|
| **Physical pin number** | 14 | You, when wiring on the breadboard |
| **Port name** | PB0 | avr-gcc (AVR C) and the datasheet |
| **Arduino number** | 8 | Arduino IDE: `pinMode(8, ...)` |

So **physical pin 14 = PB0 = Arduino pin 8**. It is one wire, with three names.

### Ports, bits, and registers

The AVR groups its pins into 8-bit **ports**: B, C and D. A name like `PD2` means **port D, bit 2**. Each port has three registers:

| Register | Name | What it does |
|---|---|---|
| `DDRx` | Data Direction | `1` = output, `0` = input |
| `PORTx` | Port output | Output pin: `1` = HIGH, `0` = LOW. Input pin: `1` = turn on the pull-up resistor |
| `PINx` | Pin input | Read the current level of the pins |

Replace `x` with `B`, `C` or `D`. For pin `PD2`, you use `DDRD`, `PORTD`, `PIND` and bit number 2.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 178" width="100%" role="img" aria-label="PORTD register: eight bits PD7 to PD0, with PD2 highlighted as port D bit 2" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" style="max-width:640px;height:auto;display:block;background:none;margin: 0 auto;">
<text x="20" y="24" font-size="14" font-weight="bold">PORTD register (8 bits)</text>
<text x="20" y="58" font-size="12" fill-opacity=".7">bit</text>
<text x="20" y="93" font-size="12" fill-opacity=".7">pin</text>
<text x="100" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">7</text>
<rect x="70" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="100" y="93" font-size="14" text-anchor="middle">PD7</text>
<text x="164" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">6</text>
<rect x="134" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="164" y="93" font-size="14" text-anchor="middle">PD6</text>
<text x="228" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">5</text>
<rect x="198" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="228" y="93" font-size="14" text-anchor="middle">PD5</text>
<text x="292" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">4</text>
<rect x="262" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="292" y="93" font-size="14" text-anchor="middle">PD4</text>
<text x="356" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">3</text>
<rect x="326" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="356" y="93" font-size="14" text-anchor="middle">PD3</text>
<text x="420" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">2</text>
<rect x="390" y="66" width="60" height="44" rx="6" fill="#8e4ec6" fill-opacity=".35" stroke="#8e4ec6" stroke-width="2.5"/>
<text x="420" y="93" font-size="14" text-anchor="middle" font-weight="bold">PD2</text>
<text x="484" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">1</text>
<rect x="454" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="484" y="93" font-size="14" text-anchor="middle">PD1</text>
<text x="548" y="58" font-size="12" text-anchor="middle" fill-opacity=".75">0</text>
<rect x="518" y="66" width="60" height="44" rx="6" fill="none" stroke="currentColor" stroke-opacity=".7"/>
<text x="548" y="93" font-size="14" text-anchor="middle">PD0</text>
<path d="M420 114V130" fill="none" stroke="#8e4ec6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<polygon points="420,136 414,127 426,127" fill="#8e4ec6"/>
<text x="420" y="154" font-size="14" text-anchor="middle" font-weight="bold" fill="#8e4ec6">PD2 = port D, bit 2</text>
<text x="420" y="171" font-size="12" text-anchor="middle" fill-opacity=".8">Arduino pin 2 · physical pin 4</text>
</svg>

### What the Arduino core does behind the scenes

`pinMode(8, OUTPUT)` looks up "pin 8" in a table and finds "port B, bit 0". Then it sets that bit in `DDRB`. `digitalWrite(8, HIGH)` sets the bit in `PORTB`. Same chip, same result: just easier to type (and slower).

### How to choose a pin: start from the *function*

Some functions work only on certain pins, so decide the function first:

| You need | Use these pins |
|---|---|
| 📈 Analog input (sensor, potentiometer) | PC0 to PC5 (A0 to A5) |
| 🌗 PWM (dimming, motor speed) | PB1, PB2, PB3 (Arduino 9, 10, 11) |
| 💬 Serial (UART) | PD0 (RX), PD1 (TX) |
| 🔗 I²C | PC4 (SDA), PC5 (SCL) |
| 🔄 SPI | PB3, PB4, PB5 (shared with programming) |
| ⚡ External interrupt | PD2 (INT0), PD3 (INT1) |
| 💡 Plain LEDs and buttons | Any other pin (PB0, PD4 to PD7 are good) |

### Pins to be careful with

| Pin | Why |
|---|---|
| **PC6 (pin 1)** | It is RESET. Never use it as I/O. |
| **PB6, PB7** | Crystal pins. Leave them alone. |
| **PB3, PB4, PB5** | Used by the programmer. A light load like an LED is fine, but disconnect strong loads while uploading. |
| **PD0, PD1** | Used by serial. Don't use them for other things if you use `Serial`. |

### Electrical limits

| Limit | Value |
|---|---|
| Max current per pin | 40 mA (keep it **under 20 mA** in practice) |
| Max current for the whole chip | 200 mA |
| LED resistor at 5 V | 220 to 470 Ω |
| LED resistor at 3.3 to 3.7 V | 150 to 330 Ω |

> [!WARNING]
> Never drive a motor, relay or buzzer straight from a pin. Use a transistor or a MOSFET.

### 📝 Pin planner template

Before wiring anything, fill in a table like this and keep it as a comment in your code:

| Physical pin | Port | Arduino # | Connected to | Direction |
|:---:|:---:|:---:|---|---|
| 14 | PB0 | 8 | LED (through 330 Ω) | Output |
| 4 | PD2 | 2 | Button to GND | Input (pull-up) |
| 23 | PC0 | A0 | Potentiometer wiper | Analog input |
| 15 | PB1 | 9 | LED, dimmed | PWM output |

---

## 4. The minimum circuit

Every project starts with this base. Power, a decoupling capacitor, and a pull-up on RESET:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" width="100%" role="img" aria-label="Minimum circuit: 5 V to pins 7 and 20, ground to pins 8 and 22, 10 kilo-ohm pull-up on RESET, 0.1 microfarad capacitor across the supply" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" style="max-width:640px;height:auto;display:block;background:none;margin: 0 auto;">
<text x="40" y="30" font-size="14" font-weight="bold" fill="#e5484d">+5V</text>
<text x="40" y="284" font-size="14" font-weight="bold">GND</text>
<path d="M40 40H400V110M400 80H440M160 40V130M320 40V75" fill="none" stroke="#e5484d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M320 115V160H440" fill="none" stroke="#f76b15" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M160 142V260M40 260H400V200M400 200H440M400 225H440" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M145 130H175M145 142H175" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="312" y="75" width="16" height="40" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="320" cy="40" r="3.5" fill="#e5484d"/>
<circle cx="160" cy="40" r="3.5" fill="#e5484d"/>
<circle cx="400" cy="80" r="3.5" fill="#e5484d"/>
<circle cx="160" cy="260" r="3.5"/>
<circle cx="400" cy="225" r="3.5"/>
<text x="336" y="98" font-size="12">10 kΩ</text>
<text x="336" y="114" font-size="11" fill-opacity=".75">pull-up</text>
<text x="182" y="138" font-size="12">0.1 µF</text>
<text x="182" y="154" font-size="11" fill-opacity=".75">next to pins 7, 8</text>
<rect x="440" y="60" width="140" height="190" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2"/>
<text x="450" y="84" font-size="12">7 · VCC</text>
<text x="450" y="114" font-size="12">20 · AVCC</text>
<text x="450" y="164" font-size="12">1 · RESET</text>
<text x="450" y="204" font-size="12">8 · GND</text>
<text x="450" y="229" font-size="12">22 · GND</text>
<text x="545" y="136" font-size="16" text-anchor="middle" font-weight="bold">ATmega8</text>
</svg>

When you program with the Mega, add the SPI wires:

| Mega 2560 | ATmega8 pin |
|:---:|:---:|
| 51 (MOSI) | 17 |
| 50 (MISO) | 18 |
| 52 (SCK) | 19 |
| 10 | 1 (RESET) |
| 5V | 7 and 20 |
| GND | 8 and 22 |

> [!WARNING]
> **Never power the chip from a battery and from the Mega at the same time.** Two power sources fighting each other can damage the chip, the Mega, or the battery. Unplug USB whenever you change wires.

---

## 5. Method A: the Arduino IDE

### One-time setup

1. Add this URL in **File → Preferences → Additional Boards Manager URLs**:
   `https://mcudude.github.io/MiniCore/package_MCUdude_MiniCore_index.json`
2. Install **MiniCore** in **Tools → Board → Boards Manager**.
3. In **Tools**, choose:

| Setting | Value |
|---|---|
| Board | **MiniCore → ATmega8** |
| Clock | **Internal 1 MHz** |
| Bootloader | **No bootloader** |
| Programmer | **Arduino as ISP** |

4. Upload with **Sketch → Upload Using Programmer** (Ctrl+Shift+U), not the normal arrow.

> [!TIP]
> Your new chip already has the right fuses (`lfuse 0xE1`, `hfuse 0xD9`), so **don't click Burn Bootloader**.

### Wiring snippets used below

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 385" width="100%" role="img" aria-label="Wiring snippets: LED with resistor to ground, push button to ground with internal pull-up, potentiometer between 5 V and ground" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" style="max-width:560px;height:auto;display:block;background:none;margin: 0 auto;">
<text x="20" y="22" font-size="14" font-weight="bold">LED on any output pin</text>
<text x="20" y="59" font-size="13">pin</text>
<path d="M48 55H140" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="140" y="45" width="50" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="165" y="38" font-size="12" text-anchor="middle">330 Ω</text>
<path d="M190 55H258" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<polygon points="258,40 258,70 288,55" fill="#e5484d" fill-opacity=".45" stroke="#e5484d" stroke-width="2" stroke-linejoin="round"/>
<path d="M288 40V70" fill="none" stroke="#e5484d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M288 55H360V68" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M348 68h24M352 73h16M356 78h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<path d="M272 34l9-10M283 38l9-10" fill="none" stroke="#e5484d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
<text x="385" y="78" font-size="12" fill-opacity=".8">GND</text>
<text x="20" y="98" font-size="12" fill-opacity=".75">long leg (+) toward the resistor, short leg (−) toward GND</text>
<text x="20" y="132" font-size="14" font-weight="bold">Push button on any input pin</text>
<text x="20" y="169" font-size="13">pin</text>
<path d="M48 165H180" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="180" cy="165" r="3.5"/>
<circle cx="260" cy="165" r="3.5"/>
<path d="M180 165L256 145" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M218 155V132M205 132H231" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M260 165H340V178" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M328 178h24M332 183h16M336 188h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<text x="365" y="188" font-size="12" fill-opacity=".8">GND</text>
<text x="20" y="214" font-size="12" fill-opacity=".75">enable the internal pull-up: no external resistor needed</text>
<text x="20" y="250" font-size="14" font-weight="bold">Potentiometer on an analog pin</text>
<text x="140" y="276" font-size="13" text-anchor="middle" font-weight="bold" fill="#e5484d">+5V</text>
<path d="M140 282V298" fill="none" stroke="#e5484d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="130" y="298" width="20" height="56" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M140 354V364" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M128 364h24M132 369h16M136 374h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
<text x="165" y="376" font-size="12" fill-opacity=".8">GND</text>
<path d="M258 326H156" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<polygon points="152,326 164,320 164,332"/>
<text x="270" y="331" font-size="13">wiper → analog pin (A0 to A5)</text>
</svg>

---

### A1. Blink ⭐

**Wiring:** LED on pin 14 (PB0).

```cpp
void setup() {
  pinMode(8, OUTPUT);       // PB0, physical pin 14
}

void loop() {
  digitalWrite(8, HIGH);
  delay(500);
  digitalWrite(8, LOW);
  delay(500);
}
```

**You learn:** `pinMode`, `digitalWrite`, `delay`.

### A2. Button holds the LED on ⭐

**Wiring:** LED on pin 14 (PB0), button between pin 4 (PD2) and GND.

```cpp
const uint8_t LED = 8;      // PB0, pin 14
const uint8_t BTN = 2;      // PD2, pin 4

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {
  // pressed = LOW, because the button connects the pin to GND
  digitalWrite(LED, digitalRead(BTN) == LOW);
}
```

**You learn:** inputs and the internal pull-up.

### A3. Button toggles the LED (with debounce) ⭐⭐

Same wiring as A2. Each press flips the LED. Debounce stops one press from counting twice.

```cpp
const uint8_t LED = 8;
const uint8_t BTN = 2;

bool ledOn = false;
bool lastState = HIGH;
unsigned long lastChange = 0;

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}

void loop() {
  bool state = digitalRead(BTN);

  if (state != lastState && millis() - lastChange > 30) {   // 30 ms debounce
    lastChange = millis();
    lastState = state;
    if (state == LOW) {                                     // button just pressed
      ledOn = !ledOn;
      digitalWrite(LED, ledOn);
    }
  }
}
```

**You learn:** detecting a press (an *edge*) instead of a level, and `millis()`.

### A4. Breathing LED (PWM fade) ⭐⭐

**Wiring:** LED on pin 15 (PB1, Arduino 9), through 330 Ω to GND.

```cpp
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  for (int i = 0; i <= 255; i++) {      // fade in
    analogWrite(9, i);
    delay(4);
  }
  for (int i = 255; i >= 0; i--) {      // fade out
    analogWrite(9, i);
    delay(4);
  }
}
```

**You learn:** PWM. Only pins 9, 10 and 11 support `analogWrite`.

### A5. Blink without `delay()` ⭐⭐

Same LED as A1. The chip stays free to do other work while "waiting".

```cpp
const uint8_t LED = 8;
unsigned long lastToggle = 0;
const unsigned long INTERVAL = 500;
bool state = false;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - lastToggle >= INTERVAL) {
    lastToggle = millis();
    state = !state;
    digitalWrite(LED, state);
  }
  // other work can run here at full speed
}
```

**You learn:** non-blocking timing, which is the base of almost every real project.

### A6. Knight Rider with five LEDs ⭐⭐

**Wiring:** five LEDs (each with 330 Ω to GND) on Arduino pins 3, 4, 5, 6, 7 (physical pins 5, 6, 11, 12, 13).

```cpp
const uint8_t leds[] = {3, 4, 5, 6, 7};
const uint8_t N = sizeof(leds);

void show(uint8_t on) {
  for (uint8_t j = 0; j < N; j++) {
    digitalWrite(leds[j], j == on);
  }
}

void setup() {
  for (uint8_t j = 0; j < N; j++) pinMode(leds[j], OUTPUT);
}

void loop() {
  for (uint8_t i = 0; i < N; i++)       { show(i); delay(100); }   // go right
  for (uint8_t i = N - 2; i > 0; i--)   { show(i); delay(100); }   // come back
}
```

**You learn:** arrays of pins, so you never repeat code.

### A7. Potentiometer controls the blink speed ⭐⭐

**Wiring:** LED on pin 14 (PB0), potentiometer wiper on pin 23 (PC0 / A0).

```cpp
void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  int d = map(analogRead(A0), 0, 1023, 50, 1000);   // 50 to 1000 ms
  digitalWrite(8, HIGH);
  delay(d);
  digitalWrite(8, LOW);
  delay(d);
}
```

**You learn:** `analogRead` (0 to 1023) and `map()`.

### A8. Potentiometer dims an LED ⭐⭐

**Wiring:** potentiometer wiper on pin 23 (PC0 / A0), LED on pin 15 (PB1, Arduino 9).

```cpp
void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  analogWrite(9, analogRead(A0) / 4);     // 0..1023 becomes 0..255
}
```

### A9. Traffic light state machine ⭐⭐⭐

**Wiring:** red LED on Arduino pin 5, yellow on 6, green on 7 (physical pins 11, 12, 13), each through 330 Ω to GND.

```cpp
const uint8_t RED = 5, YELLOW = 6, GREEN = 7;

enum State { S_GREEN, S_YELLOW, S_RED };
State state = S_GREEN;
unsigned long stateStart = 0;

void setLights(bool r, bool y, bool g) {
  digitalWrite(RED, r);
  digitalWrite(YELLOW, y);
  digitalWrite(GREEN, g);
}

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
  setLights(false, false, true);
  stateStart = millis();
}

void loop() {
  unsigned long elapsed = millis() - stateStart;

  switch (state) {
    case S_GREEN:
      if (elapsed >= 5000) { state = S_YELLOW; setLights(false, true, false); stateStart = millis(); }
      break;
    case S_YELLOW:
      if (elapsed >= 1500) { state = S_RED;    setLights(true, false, false); stateStart = millis(); }
      break;
    case S_RED:
      if (elapsed >= 5000) { state = S_GREEN;  setLights(false, false, true); stateStart = millis(); }
      break;
  }
}
```

**You learn:** a *state machine*, the clean way to structure programs that do several things.

### Bonus: serial output

The ATmega8 has no USB. Use a **USB-to-serial adapter**: adapter RX to **chip TX (pin 3)**, adapter GND to chip GND, and make sure the voltage level matches (5 V chip with a 5 V adapter).

```cpp
void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(analogRead(A0));
  delay(500);
}
```

> [!TIP]
> At 1 MHz the baud rate may have a small error. If the text is garbled, try `Serial.begin(4800)` or switch the chip to 8 MHz internal.

### Exporting the hex file

**Sketch → Export Compiled Binary** creates a `.hex` file. You can upload it with avrdude:

```bash
avrdude8 -U flash:w:Blink.ino.hex:i
```

(`avrdude8` is the shell function from the earlier guides.)

---

## 6. Method B: AVR C with avr-gcc

This is closer to the hardware. Programs are tiny, fast, and you see exactly what the chip does.

### Install the toolchain

```bash
sudo apt update
sudo apt install gcc-avr avr-libc binutils-avr
avr-gcc --version
```

### The skeleton of every AVR C program

```c
#ifndef F_CPU
#define F_CPU 1000000UL     // must match the real clock (1 MHz internal)
#endif

#include <avr/io.h>         // register names (DDRB, PORTB, PB0 ...)
#include <util/delay.h>     // _delay_ms()

int main(void)
{
    // 1) setup: configure pins and peripherals

    while (1) {
        // 2) loop: the main program
    }
}
```

Compare to Arduino: `setup()` is the code before `while (1)`, and `loop()` is the code inside it.

### The five bit operations you need

Replace `PORTB` and `PB0` with any port and bit.

| Goal | Code |
|---|---|
| Set a bit to 1 | `PORTB \|= (1 << PB0);` |
| Clear a bit to 0 | `PORTB &= ~(1 << PB0);` |
| Toggle a bit | `PORTB ^= (1 << PB0);` |
| Test if a bit is 1 | `if (PINB & (1 << PB0)) { ... }` |
| Test if a bit is 0 | `if (!(PINB & (1 << PB0))) { ... }` |

`(1 << PB0)` makes the number `0b00000001`. `(1 << PD2)` makes `0b00000100`. This "mask" selects the pin you want and leaves the others alone.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 190" width="100%" role="img" aria-label="Setting and clearing a bit with a mask: PORTD or-equals 1 shifted left by PD2, and PORTD and-equals the inverse of it" fill="currentColor" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" style="max-width:720px;height:auto;display:block;background:none;margin: 0 auto;">
<text x="10" y="22" font-size="14" font-weight="bold">PORTD |= (1 &lt;&lt; PD2);</text>
<text x="10" y="42" font-size="12" fill="#30a46c">set a bit</text>
<text x="10" y="60" font-size="11" fill-opacity=".7">bit</text>
<text x="101" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">7</text>
<text x="131" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">6</text>
<text x="161" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">5</text>
<text x="191" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">4</text>
<text x="221" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">3</text>
<text x="251" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">2</text>
<text x="281" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">1</text>
<text x="311" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">0</text>
<rect x="236" y="63" width="30" height="94" rx="4" fill="#8e4ec6" fill-opacity=".22"/>
<text x="10" y="84" font-size="12" fill-opacity=".85">before</text>
<rect x="86" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="101" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="116" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="131" y="84" font-size="14" text-anchor="middle">1</text>
<rect x="146" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="161" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="176" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="191" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="206" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="221" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="236" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="251" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="266" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="281" y="84" font-size="14" text-anchor="middle">1</text>
<rect x="296" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="311" y="84" font-size="14" text-anchor="middle">0</text>
<text x="10" y="114" font-size="12" fill-opacity=".85">mask</text>
<rect x="86" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="101" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="116" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="131" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="146" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="161" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="176" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="191" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="206" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="221" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="236" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="251" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="266" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="281" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="296" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="311" y="114" font-size="14" text-anchor="middle">0</text>
<text x="10" y="144" font-size="12" fill-opacity=".85">OR =</text>
<rect x="86" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="101" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="116" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="131" y="144" font-size="14" text-anchor="middle">1</text>
<rect x="146" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="161" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="176" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="191" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="206" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="221" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="236" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="251" y="144" font-size="14" text-anchor="middle" font-weight="bold" fill="#30a46c">1</text>
<rect x="266" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="281" y="144" font-size="14" text-anchor="middle">1</text>
<rect x="296" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="311" y="144" font-size="14" text-anchor="middle">0</text>
<text x="10" y="178" font-size="12" fill-opacity=".8">bit 2 becomes 1, others unchanged</text>
<text x="370" y="22" font-size="14" font-weight="bold">PORTD &amp;= ~(1 &lt;&lt; PD2);</text>
<text x="370" y="42" font-size="12" fill="#e5484d">clear a bit</text>
<text x="370" y="60" font-size="11" fill-opacity=".7">bit</text>
<text x="461" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">7</text>
<text x="491" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">6</text>
<text x="521" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">5</text>
<text x="551" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">4</text>
<text x="581" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">3</text>
<text x="611" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">2</text>
<text x="641" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">1</text>
<text x="671" y="60" font-size="11" text-anchor="middle" fill-opacity=".7">0</text>
<rect x="596" y="63" width="30" height="94" rx="4" fill="#8e4ec6" fill-opacity=".22"/>
<text x="370" y="84" font-size="12" fill-opacity=".85">before</text>
<rect x="446" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="461" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="476" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="491" y="84" font-size="14" text-anchor="middle">1</text>
<rect x="506" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="521" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="536" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="551" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="566" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="581" y="84" font-size="14" text-anchor="middle">0</text>
<rect x="596" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="611" y="84" font-size="14" text-anchor="middle">1</text>
<rect x="626" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="641" y="84" font-size="14" text-anchor="middle">1</text>
<rect x="656" y="66" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="671" y="84" font-size="14" text-anchor="middle">0</text>
<text x="370" y="114" font-size="12" fill-opacity=".85">~mask</text>
<rect x="446" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="461" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="476" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="491" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="506" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="521" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="536" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="551" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="566" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="581" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="596" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="611" y="114" font-size="14" text-anchor="middle">0</text>
<rect x="626" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="641" y="114" font-size="14" text-anchor="middle">1</text>
<rect x="656" y="96" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="671" y="114" font-size="14" text-anchor="middle">1</text>
<text x="370" y="144" font-size="12" fill-opacity=".85">AND =</text>
<rect x="446" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="461" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="476" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="491" y="144" font-size="14" text-anchor="middle">1</text>
<rect x="506" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="521" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="536" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="551" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="566" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="581" y="144" font-size="14" text-anchor="middle">0</text>
<rect x="596" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="611" y="144" font-size="14" text-anchor="middle" font-weight="bold" fill="#e5484d">0</text>
<rect x="626" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="641" y="144" font-size="14" text-anchor="middle">1</text>
<rect x="656" y="126" width="30" height="26" fill="none" stroke="currentColor" stroke-opacity=".6"/>
<text x="671" y="144" font-size="14" text-anchor="middle">0</text>
<text x="370" y="178" font-size="12" fill-opacity=".8">bit 2 becomes 0, others unchanged</text>
</svg>

### Optional helper macros

```c
#define SET_BIT(reg, bit)    ((reg) |=  (1 << (bit)))
#define CLEAR_BIT(reg, bit)  ((reg) &= ~(1 << (bit)))
#define TOGGLE_BIT(reg, bit) ((reg) ^=  (1 << (bit)))
#define READ_BIT(reg, bit)   (((reg) >> (bit)) & 1)
```

### Compile and upload

Save any example below as `main.c`, then:

```bash
avr-gcc -mmcu=atmega8 -DF_CPU=1000000UL -Os -Wall -o main.elf main.c
avr-objcopy -O ihex -R .eeprom main.elf main.hex
avr-size --format=avr --mcu=atmega8 main.elf
avrdude8 -U flash:w:main.hex:i
```

> [!NOTE]
> Always compile with **`-Os`**. The delay functions depend on optimization to be accurate. The `#ifndef F_CPU` guard in the examples means you can pass `-DF_CPU` on the command line or rely on the define in the file, without a conflict.

### Makefile (build and flash with one command)

The indented lines must start with a **Tab**, not spaces.

```make
MCU    = atmega8
F_CPU  = 1000000UL
TARGET = main
PORT   = /dev/ttyACM0

AVRDUDE_BIN  = /home/abolfazl/snap/arduino/97/.arduino15/packages/MiniCore/tools/avrdude/8.3/bin/avrdude
AVRDUDE_CONF = /home/abolfazl/snap/arduino/97/.arduino15/packages/MiniCore/tools/avrdude/8.3/etc/avrdude.conf

CFLAGS = -mmcu=$(MCU) -DF_CPU=$(F_CPU) -Os -Wall

all: $(TARGET).hex

$(TARGET).elf: $(TARGET).c
	avr-gcc $(CFLAGS) -o $@ $<

$(TARGET).hex: $(TARGET).elf
	avr-objcopy -O ihex -R .eeprom $< $@
	avr-size --format=avr --mcu=$(MCU) $<

flash: $(TARGET).hex
	$(AVRDUDE_BIN) -C$(AVRDUDE_CONF) -p$(MCU) -cstk500v1 -P$(PORT) -b19200 -U flash:w:$<:i

clean:
	rm -f *.elf *.hex
```

Then use `make` to build and `make flash` to upload.

---

### C1. Blink ⭐

**Wiring:** LED on pin 14 (PB0).

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <util/delay.h>

int main(void)
{
    DDRB |= (1 << PB0);              // PB0 as output

    while (1) {
        PORTB ^= (1 << PB0);         // toggle the LED
        _delay_ms(500);
    }
}
```

### C2. Button holds the LED on ⭐

**Wiring:** LED on pin 14 (PB0), button between pin 4 (PD2) and GND.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>

int main(void)
{
    DDRB  |=  (1 << PB0);            // PB0 output (LED)
    DDRD  &= ~(1 << PD2);            // PD2 input (button)
    PORTD |=  (1 << PD2);            // enable the pull-up on PD2

    while (1) {
        if (!(PIND & (1 << PD2))) {      // pressed = LOW
            PORTB |= (1 << PB0);         // LED on
        } else {
            PORTB &= ~(1 << PB0);        // LED off
        }
    }
}
```

### C3. Button toggles the LED (debounced) ⭐⭐

Same wiring as C2.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <util/delay.h>

#define BTN_PRESSED()  (!(PIND & (1 << PD2)))

int main(void)
{
    DDRB  |=  (1 << PB0);
    DDRD  &= ~(1 << PD2);
    PORTD |=  (1 << PD2);

    uint8_t prev = 0;                        // 0 = released, 1 = pressed

    while (1) {
        uint8_t now = BTN_PRESSED();

        if (now != prev) {                   // something changed
            _delay_ms(20);                   // wait for the bounce to end
            now = BTN_PRESSED();             // read again
            if (now != prev) {
                if (now) PORTB ^= (1 << PB0);    // toggle on press only
                prev = now;
            }
        }
    }
}
```

### C4. Eight-LED chaser on PORTD ⭐

**Wiring:** eight LEDs on PD0 to PD7 (pins 2, 3, 4, 5, 6, 11, 12, 13), each with its own 330 Ω to GND.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <util/delay.h>

int main(void)
{
    DDRD = 0xFF;                      // all of PORTD are outputs

    while (1) {
        for (uint8_t i = 0; i < 8; i++) {
            PORTD = (1 << i);         // only LED i is on
            _delay_ms(100);
        }
    }
}
```

**You learn:** one register write controls all eight pins at once.

### C5. Knight Rider ⭐⭐

Same eight LEDs as C4. The light goes right, then comes back.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <util/delay.h>

int main(void)
{
    DDRD = 0xFF;

    while (1) {
        for (uint8_t i = 0; i < 8; i++)  { PORTD = (1 << i); _delay_ms(80); }
        for (uint8_t i = 6; i > 0; i--)  { PORTD = (1 << i); _delay_ms(80); }
    }
}
```

### C6. Potentiometer dims an LED (ADC → PWM) ⭐⭐⭐

**Wiring:** potentiometer wiper on pin 23 (PC0), LED on pin 15 (PB1, OC1A) through 330 Ω to GND.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>

static void adc_init(void)
{
    ADMUX  = (1 << REFS0);                                  // reference = AVCC
    ADCSRA = (1 << ADEN) | (1 << ADPS1) | (1 << ADPS0);     // enable ADC, clock / 8
}

static uint16_t adc_read(uint8_t channel)
{
    ADMUX = (ADMUX & 0xF0) | (channel & 0x0F);              // select the channel
    ADCSRA |= (1 << ADSC);                                  // start a conversion
    while (ADCSRA & (1 << ADSC)) { }                        // wait until done
    return ADC;                                             // 0 to 1023
}

static void pwm_init(void)
{
    DDRB  |= (1 << PB1);                                    // OC1A as output
    TCCR1A = (1 << COM1A1) | (1 << WGM10);                  // fast PWM, 8-bit, non-inverting
    TCCR1B = (1 << WGM12)  | (1 << CS10);                   // no prescaler
}

int main(void)
{
    adc_init();
    pwm_init();

    while (1) {
        OCR1A = adc_read(0) >> 2;                           // 10-bit to 8-bit
    }
}
```

**You learn:** the ADC (analog to digital) and hardware PWM from Timer1.

### C7. Serial: hello and echo ⭐⭐⭐

**Wiring:** USB-to-serial adapter: adapter RX to **PD1 (pin 3, TX)**, adapter TX to **PD0 (pin 2, RX)**, GND to GND. Open a serial monitor at 9600 baud. LED on pin 14 (PB0) blinks for each received character.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>

static void uart_init(void)
{
    UBRRH = 0;
    UBRRL = 12;                                              // 9600 baud at 1 MHz with U2X
    UCSRA = (1 << U2X);                                      // double speed for lower error
    UCSRB = (1 << RXEN) | (1 << TXEN);                       // enable receiver and transmitter
    UCSRC = (1 << URSEL) | (1 << UCSZ1) | (1 << UCSZ0);      // 8 data bits, no parity, 1 stop bit
}

static void uart_putc(char c)
{
    while (!(UCSRA & (1 << UDRE))) { }                       // wait until the buffer is free
    UDR = c;
}

static void uart_puts(const char *s)
{
    while (*s) uart_putc(*s++);
}

static char uart_getc(void)
{
    while (!(UCSRA & (1 << RXC))) { }                        // wait for a received byte
    return UDR;
}

int main(void)
{
    DDRB |= (1 << PB0);
    uart_init();
    uart_puts("ATmega8 ready. Type something:\r\n");

    while (1) {
        char c = uart_getc();
        PORTB ^= (1 << PB0);                                 // blink on each character
        uart_putc(c);                                        // echo it back
    }
}
```

> [!NOTE]
> On the ATmega8, `UCSRC` shares an address with `UBRRH`, so you must set the `URSEL` bit when writing `UCSRC`. It is a classic beginner trap.

### C8. Read a potentiometer and print it ⭐⭐⭐

**Wiring:** potentiometer wiper on pin 23 (PC0), plus the serial adapter as in C7. This example adds `itoa()` to turn a number into text.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <stdlib.h>
#include <util/delay.h>

static void uart_init(void)
{
    UBRRH = 0;
    UBRRL = 12;
    UCSRA = (1 << U2X);
    UCSRB = (1 << TXEN);
    UCSRC = (1 << URSEL) | (1 << UCSZ1) | (1 << UCSZ0);
}

static void uart_putc(char c)
{
    while (!(UCSRA & (1 << UDRE))) { }
    UDR = c;
}

static void uart_puts(const char *s)
{
    while (*s) uart_putc(*s++);
}

static void adc_init(void)
{
    ADMUX  = (1 << REFS0);
    ADCSRA = (1 << ADEN) | (1 << ADPS1) | (1 << ADPS0);
}

static uint16_t adc_read(uint8_t ch)
{
    ADMUX = (ADMUX & 0xF0) | (ch & 0x0F);
    ADCSRA |= (1 << ADSC);
    while (ADCSRA & (1 << ADSC)) { }
    return ADC;
}

int main(void)
{
    char buf[8];
    uart_init();
    adc_init();

    while (1) {
        itoa(adc_read(0), buf, 10);       // number to text (base 10)
        uart_puts("ADC0 = ");
        uart_puts(buf);
        uart_puts("\r\n");
        _delay_ms(500);
    }
}
```

### C9. Timer interrupt: blink without waiting ⭐⭐⭐

**Wiring:** LED on pin 14 (PB0). The LED blinks from an **interrupt**, so `main()` is completely free.

At 1 MHz with a /64 prescaler, Timer0 overflows every 16.384 ms. After 61 overflows, about 1 second has passed.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <avr/interrupt.h>

volatile uint8_t ticks = 0;

ISR(TIMER0_OVF_vect)                          // runs every 16.384 ms
{
    if (++ticks >= 61) {                      // about 1 second
        ticks = 0;
        PORTB ^= (1 << PB0);
    }
}

int main(void)
{
    DDRB  |= (1 << PB0);
    TCCR0  = (1 << CS01) | (1 << CS00);       // prescaler /64
    TIMSK |= (1 << TOIE0);                    // enable the Timer0 overflow interrupt
    sei();                                    // enable interrupts globally

    while (1) {
        // free for other work
    }
}
```

**You learn:** timers, interrupts, and `volatile` (needed for variables shared between an ISR and `main`).

### C10. External interrupt: a button toggles the LED ⭐⭐⭐

**Wiring:** LED on pin 14 (PB0), button between pin 4 (PD2 / INT0) and GND.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <avr/interrupt.h>

ISR(INT0_vect)                                // runs on every falling edge of PD2
{
    PORTB ^= (1 << PB0);
}

int main(void)
{
    DDRB  |=  (1 << PB0);
    DDRD  &= ~(1 << PD2);
    PORTD |=  (1 << PD2);                     // pull-up

    MCUCR |=  (1 << ISC01);                   // ISC01:ISC00 = 10 means falling edge
    MCUCR &= ~(1 << ISC00);
    GICR  |=  (1 << INT0);                    // enable INT0
    sei();

    while (1) { }
}
```

> [!NOTE]
> A real button bounces, so the LED may sometimes toggle twice. For a reliable result, add a small hardware filter (a 100 nF capacitor across the button) or use the polling method from C3.

### C11. Seven-segment counter ⭐⭐

**Wiring (common cathode display):** segments **a to g** on **PD0 to PD6** (pins 2, 3, 4, 5, 6, 11, 12), each through a 330 Ω resistor. The display's common pin goes to GND.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 235" width="100%" role="img" aria-label="Seven-segment display with segments a to g mapped to PD0 to PD6" fill="currentColor" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" style="max-width:420px;height:auto;display:block;background:none;margin: 0 auto;">
<g fill="none" stroke="#8e4ec6" stroke-width="10" stroke-linecap="round" stroke-opacity=".85">
<path d="M52 30H108"/>
<path d="M120 42V94"/>
<path d="M120 106V158"/>
<path d="M52 170H108"/>
<path d="M40 106V158"/>
<path d="M40 42V94"/>
<path d="M52 100H108"/>
</g>
<text x="80" y="16" font-size="13" text-anchor="middle" font-weight="bold">a</text>
<text x="142" y="72" font-size="13" text-anchor="middle" font-weight="bold">b</text>
<text x="142" y="136" font-size="13" text-anchor="middle" font-weight="bold">c</text>
<text x="80" y="198" font-size="13" text-anchor="middle" font-weight="bold">d</text>
<text x="18" y="136" font-size="13" text-anchor="middle" font-weight="bold">e</text>
<text x="18" y="72" font-size="13" text-anchor="middle" font-weight="bold">f</text>
<text x="80" y="128" font-size="13" text-anchor="middle" font-weight="bold">g</text>
<text x="200" y="34" font-size="13" font-weight="bold">segment = pin</text>
<rect x="200" y="50" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="60" font-size="13">a = PD0 (pin 2)</text>
<rect x="200" y="72" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="82" font-size="13">b = PD1 (pin 3)</text>
<rect x="200" y="94" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="104" font-size="13">c = PD2 (pin 4)</text>
<rect x="200" y="116" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="126" font-size="13">d = PD3 (pin 5)</text>
<rect x="200" y="138" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="148" font-size="13">e = PD4 (pin 6)</text>
<rect x="200" y="160" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="170" font-size="13">f = PD5 (pin 11)</text>
<rect x="200" y="182" width="10" height="10" rx="2" fill="#8e4ec6" fill-opacity=".6"/>
<text x="216" y="192" font-size="13">g = PD6 (pin 12)</text>
<text x="200" y="220" font-size="12" fill-opacity=".8">common pin → GND</text>
</svg>

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <util/delay.h>

// digit patterns for a common-cathode display (bit 0 = a ... bit 6 = g)
static const uint8_t SEG[10] = {
    0x3F, 0x06, 0x5B, 0x4F, 0x66,    // 0 1 2 3 4
    0x6D, 0x7D, 0x07, 0x7F, 0x6F     // 5 6 7 8 9
};

int main(void)
{
    DDRD = 0x7F;                      // PD0..PD6 are outputs
    uint8_t n = 0;

    while (1) {
        PORTD = SEG[n];
        n = (n + 1) % 10;
        _delay_ms(1000);
    }
}
```

> [!TIP]
> For a **common anode** display, connect the common pin to +5V and write `PORTD = ~SEG[n] & 0x7F;` instead.

### C12. A counter that survives power-off (EEPROM) ⭐⭐⭐

**Wiring:** eight LEDs on PORTD (as in C4) show the count in binary. A button between pin 14 (PB0) and GND adds one. The count is saved in **EEPROM**, so it comes back after power-off.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <avr/eeprom.h>
#include <util/delay.h>

uint8_t EEMEM saved_count;                     // this variable lives in EEPROM

#define BTN_PRESSED()  (!(PINB & (1 << PB0)))

int main(void)
{
    DDRD  = 0xFF;                              // LEDs
    DDRB  &= ~(1 << PB0);                      // button
    PORTB |=  (1 << PB0);                      // pull-up

    uint8_t count = eeprom_read_byte(&saved_count);
    if (count == 0xFF) count = 0;              // a blank EEPROM reads 0xFF
    PORTD = count;

    while (1) {
        if (BTN_PRESSED()) {
            _delay_ms(20);                     // debounce
            if (BTN_PRESSED()) {
                count++;
                PORTD = count;
                eeprom_update_byte(&saved_count, count);   // writes only if the value changed
                while (BTN_PRESSED()) { }      // wait for release
                _delay_ms(20);
            }
        }
    }
}
```

> [!WARNING]
> EEPROM cells survive about 100,000 writes each. Don't write in a fast loop. Save only when a value really changes.

### C13. Deep sleep, wake on a button ⭐⭐⭐

Great for battery projects. The chip sleeps (using only microamps), and a button press wakes it. It then blinks the LED three times and goes back to sleep.

**Wiring:** LED on pin 14 (PB0), button between pin 4 (PD2 / INT0) and GND.

```c
#ifndef F_CPU
#define F_CPU 1000000UL
#endif
#include <avr/io.h>
#include <avr/interrupt.h>
#include <avr/sleep.h>
#include <util/delay.h>

ISR(INT0_vect)
{
    GICR &= ~(1 << INT0);                  // disable INT0 so it doesn't fire again and again
}

int main(void)
{
    DDRB  |=  (1 << PB0);
    DDRD  &= ~(1 << PD2);
    PORTD |=  (1 << PD2);                  // pull-up

    set_sleep_mode(SLEEP_MODE_PWR_DOWN);

    while (1) {
        for (uint8_t i = 0; i < 3; i++) {  // do the "work"
            PORTB |=  (1 << PB0);
            _delay_ms(200);
            PORTB &= ~(1 << PB0);
            _delay_ms(200);
        }

        MCUCR &= ~((1 << ISC01) | (1 << ISC00));   // low level triggers INT0 (needed in power-down)
        GICR  |= (1 << INT0);
        sei();
        sleep_mode();                      // sleep here until the button is pressed
    }
}
```

> [!TIP]
> In power-down mode, only a *level* interrupt on INT0 or INT1 can wake the chip, which is why this example uses low level instead of falling edge. For the lowest consumption, also turn off the brown-out detector with the fuses (check them with a fuse calculator first).

---

## 7. Arduino vs AVR C, side by side

| Task | Arduino | AVR C |
|---|---|---|
| Pin as output | `pinMode(8, OUTPUT);` | `DDRB \|= (1 << PB0);` |
| Pin as input | `pinMode(2, INPUT);` | `DDRD &= ~(1 << PD2);` |
| Input with pull-up | `pinMode(2, INPUT_PULLUP);` | `DDRD &= ~(1 << PD2); PORTD \|= (1 << PD2);` |
| Write HIGH | `digitalWrite(8, HIGH);` | `PORTB \|= (1 << PB0);` |
| Write LOW | `digitalWrite(8, LOW);` | `PORTB &= ~(1 << PB0);` |
| Toggle | `digitalWrite(8, !digitalRead(8));` | `PORTB ^= (1 << PB0);` |
| Read pin | `digitalRead(2)` | `PIND & (1 << PD2)` |
| Delay | `delay(500);` | `_delay_ms(500);` |
| Time since start | `millis()` | Count timer interrupts (C9) |
| Analog read | `analogRead(A0)` | `ADMUX` and `ADCSRA` (C6) |
| PWM | `analogWrite(9, 128);` | Set up Timer1, then `OCR1A = 128;` |
| Serial | `Serial.begin(9600);` | `UBRR` and `UCSR` registers (C7) |
| Interrupt | `attachInterrupt(...)` | `ISR(INT0_vect)` (C10) |
| EEPROM | `EEPROM.read()` | `eeprom_read_byte()` (C12) |

### Which one should you use?

| | 🟢 Arduino IDE | 🔵 AVR C (avr-gcc) |
|---|---|---|
| Start-up speed | Very fast | Slower at first |
| Code size | Larger | **Tiny** |
| Run speed | Slower (function calls) | **Fast** (direct registers) |
| Exact timing | Hard | **Easy** |
| Libraries | Thousands | Few, you write your own |
| What you learn | How to use a board | **How the chip works** |

> [!TIP]
> Use both. Start in the Arduino IDE to get ideas working, then rewrite the parts that need speed, small size, or low power in C.

---

## 8. Clock and fuses

| Clock | `lfuse` | `F_CPU` in code |
|---|:---:|---|
| Internal 1 MHz (factory) | `0xE1` | `1000000UL` |
| Internal 8 MHz | `0xE4` | `8000000UL` |
| External crystal | check with a calculator | the crystal's frequency |

Your chip already reads `lfuse 0xE1` and `hfuse 0xD9`, which is right for every example in this guide.

### Rules

1. ✅ **`F_CPU` in your code must match the real clock.** A mismatch makes delays and baud rates wrong.
2. ✅ If you change the clock, change **both** the fuse and `F_CPU` (and the *Clock* setting in the Arduino IDE).
3. ✅ **Read the fuses before changing them:** `avrdude8 -U lfuse:r:-:h -U hfuse:r:-:h`
4. ✅ Check any new fuse value with an **AVR fuse calculator** before writing.
5. ❌ **Never disable RESET (RSTDISBL).** You could no longer program the chip this way.
6. ❌ **Never select an external crystal without one connected.** The chip loses its clock and stops answering.

---

## 9. Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| LED does not light | Wrong pin number, LED backwards, no resistor, or wrong pin counting | Check the pin table, flip the LED (long leg toward the resistor) |
| LED blinks at the wrong speed | `F_CPU` or the IDE clock doesn't match the fuses | Match them (1 MHz internal for your chip) |
| Button does nothing | Pull-up not enabled, or button wired to VCC | Use `INPUT_PULLUP` (or `PORTD \|= ...`) and wire the button to GND |
| Button counts twice | Contact bounce | Add a 20 to 50 ms debounce |
| Garbled serial text | Wrong baud rate or clock | Check `F_CPU`, use `U2X`, or switch to 8 MHz |
| `analogWrite` does nothing | Pin has no PWM | Use Arduino 9, 10 or 11 |
| Upload sync error | Port changed, or wrong avrdude | `ls /dev/ttyACM*`, use `-cstk500v1 -b19200` |
| Chip stops answering after a fuse write | Wrong clock fuse | Connect a crystal or clock source, then restore `lfuse` |
| Random resets | No reset pull-up or decoupling capacitor | Add the 10 kΩ resistor and the 0.1 µF capacitor |
| Analog values jump around | Noisy supply or floating input | Add capacitors on VCC/AVCC and AREF, keep wires short |
| `_delay_ms` is far too slow or fast | Compiled without `-Os`, or wrong `F_CPU` | Use `-Os` and set `F_CPU` correctly |
| Interrupt never fires | `sei()` missing, or the enable bit isn't set | Check `sei()`, `GICR` or `TIMSK` |

---

## 10. Learning path and project ideas

### Suggested path

1. ✅ **Blink** in the Arduino IDE (done).
2. Buttons and LEDs: A2, A3.
3. PWM and analog: A4, A7, A8.
4. Rebuild the same projects in **AVR C**: C1 to C6.
5. Learn **bit manipulation** until `(1 << PB0)` feels natural.
6. **Serial** for debugging: C7, C8.
7. **Timers and interrupts:** C9, C10.
8. **Memory and power:** C12, C13.
9. Read the datasheet sections *I/O Ports*, *Timers*, *ADC* and *USART*.

### Project ideas

| Project | Parts | Skills used | Level |
|---|---|---|:---:|
| Night light | Photoresistor, LED | ADC, PWM | ⭐⭐ |
| Reaction timer game | Button, LED, 7-seg | Timers, display | ⭐⭐⭐ |
| Digital dice | Button, 7 LEDs | Random numbers, I/O | ⭐⭐ |
| Battery voltage monitor | Voltage divider, LEDs | ADC | ⭐⭐ |
| Temperature logger | LM35 or NTC sensor, UART | ADC, serial | ⭐⭐⭐ |
| Morse code sender | Button, buzzer through a transistor | Timing | ⭐⭐ |
| Stopwatch | 4-digit 7-seg, buttons | Timers, multiplexing | ⭐⭐⭐⭐ |
| Low-power sensor node | Battery, sensor | Sleep, interrupts | ⭐⭐⭐⭐ |

### References

- ATmega8 datasheet: search "ATmega8 datasheet Microchip"
- avr-libc manual: <https://avrdudes.github.io/avr-libc/avr-libc-user-manual/>
- MiniCore: <https://github.com/MCUdude/MiniCore>
- AVR fuse calculator: search "AVR fuse calculator"

---

## 11. Quick reference card

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 520" width="100%" role="img" aria-label="ATmega8 quick reference card: pin map, register operations, compile and upload commands, default fuses" fill="currentColor" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" style="max-width:720px;height:auto;display:block;background:none;margin: 0 auto;">
<rect x="1" y="1" width="718" height="518" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="30" y="36" font-size="16" font-weight="bold">ATmega8 DIP-28 · quick reference</text>
<path d="M1 50H719" stroke="currentColor" stroke-opacity=".35" fill="none"/>
<text x="30" y="76" font-size="13" font-weight="bold" fill="#8e4ec6">PD0–PD7</text>
<text x="130" y="76" font-size="13">= Arduino 0–7</text>
<text x="310" y="76" font-size="13">physical 2, 3, 4, 5, 6, 11, 12, 13</text>
<text x="30" y="98" font-size="13" font-weight="bold" fill="#3e63dd">PB0–PB5</text>
<text x="130" y="98" font-size="13">= Arduino 8–13</text>
<text x="310" y="98" font-size="13">physical 14–19</text>
<text x="30" y="120" font-size="13" font-weight="bold" fill="#30a46c">PC0–PC5</text>
<text x="130" y="120" font-size="13">= A0–A5</text>
<text x="310" y="120" font-size="13">physical 23–28</text>
<text x="30" y="148" font-size="13" font-weight="bold" fill="#f76b15">RESET</text>
<text x="78" y="148" font-size="13">= pin 1</text>
<text x="190" y="148" font-size="13" font-weight="bold" fill="#e5484d">VCC</text>
<text x="222" y="148" font-size="13">= 7, 20</text>
<text x="340" y="148" font-size="13" font-weight="bold">GND</text>
<text x="372" y="148" font-size="13">= 8, 22</text>
<text x="490" y="148" font-size="13" font-weight="bold" fill="#d19900">AREF</text>
<text x="530" y="148" font-size="13">= 21</text>
<text x="30" y="170" font-size="13" font-weight="bold" fill="#e93d82">PWM</text>
<text x="86" y="170" font-size="13">= Arduino 9, 10, 11 (PB1, PB2, PB3)</text>
<text x="30" y="192" font-size="13" font-weight="bold">INT0</text>
<text x="86" y="192" font-size="13">= PD2 (pin 4)</text>
<text x="310" y="192" font-size="13" font-weight="bold">INT1</text>
<text x="366" y="192" font-size="13">= PD3 (pin 5)</text>
<text x="30" y="214" font-size="13" font-weight="bold">UART</text>
<text x="86" y="214" font-size="13">RX = PD0 (pin 2)</text>
<text x="310" y="214" font-size="13">TX = PD1 (pin 3)</text>
<text x="30" y="236" font-size="13" font-weight="bold">I²C</text>
<text x="86" y="236" font-size="13">SDA = PC4 (pin 27)</text>
<text x="310" y="236" font-size="13">SCL = PC5 (pin 28)</text>
<path d="M1 256H719" stroke="currentColor" stroke-opacity=".35" fill="none"/>
<text x="30" y="282" font-size="13" fill-opacity=".9">Registers per port: DDRx direction · PORTx output / pull-up · PINx input</text>
<text x="30" y="308" font-size="13" fill-opacity=".75">Set bit</text>
<text x="130" y="308" font-size="13" fill="#30a46c">PORTB |= (1 &lt;&lt; PB0);</text>
<text x="30" y="330" font-size="13" fill-opacity=".75">Clear bit</text>
<text x="130" y="330" font-size="13" fill="#e5484d">PORTB &amp;= ~(1 &lt;&lt; PB0);</text>
<text x="30" y="352" font-size="13" fill-opacity=".75">Toggle</text>
<text x="130" y="352" font-size="13" fill="#3e63dd">PORTB ^= (1 &lt;&lt; PB0);</text>
<text x="30" y="374" font-size="13" fill-opacity=".75">Read</text>
<text x="130" y="374" font-size="13" fill="#8e4ec6">if (PIND &amp; (1 &lt;&lt; PD2)) { ... }</text>
<path d="M1 394H719" stroke="currentColor" stroke-opacity=".35" fill="none"/>
<text x="30" y="420" font-size="12" fill-opacity=".75">Compile</text>
<text x="120" y="420" font-size="12">avr-gcc -mmcu=atmega8 -DF_CPU=1000000UL -Os -o m.elf m.c</text>
<text x="30" y="442" font-size="12" fill-opacity=".75">HEX file</text>
<text x="120" y="442" font-size="12">avr-objcopy -O ihex -R .eeprom m.elf m.hex</text>
<text x="30" y="464" font-size="12" fill-opacity=".75">Upload</text>
<text x="120" y="464" font-size="12">avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200 -U flash:w:m.hex:i</text>
<path d="M1 484H719" stroke="currentColor" stroke-opacity=".35" fill="none"/>
<text x="30" y="508" font-size="13" font-weight="bold">Default fuses: lfuse 0xE1 (1 MHz internal) · hfuse 0xD9</text>
</svg>

Happy building! 🚀