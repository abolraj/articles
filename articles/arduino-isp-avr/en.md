---
title: Using an Arduino as an ISP Programmer for AVR Chips
date: 2026-12-20
excerpt: Arduino ISP AVR
---

# Using an Arduino as an ISP Programmer for AVR Chips

> Turn any Arduino (Uno, Nano, Mega...) into a programmer that can burn bootloaders, set fuses and upload code to bare AVR chips such as the **ATmega8, ATmega16, ATmega328P, ATtiny85** and many more.

---

## 1. The idea

Bare AVR chips have no USB. They are programmed through **ISP (In-System Programming)**, which uses four signal wires:

| Signal | Function |
|---|---|
| **MOSI** | Data from programmer to chip |
| **MISO** | Data from chip to programmer |
| **SCK** | Clock |
| **RESET** | Puts the chip in programming mode |

plus **VCC** and **GND**.

The **ArduinoISP** sketch makes your Arduino speak the STK500 protocol over USB. Your computer (avrdude or the Arduino IDE) sees a normal programmer, and the Arduino passes the commands to the target chip over SPI.

```
 PC  ──USB──►  Arduino running ArduinoISP  ──SPI wires──►  Target AVR chip
 (avrdude)         (the "programmer")                      (the "target")
```

---

## 2. What you need

- An Arduino with the ArduinoISP sketch (Uno, Nano, Mega, ...)
- The target AVR chip and a breadboard
- Jumper wires
- A **10 µF capacitor** (a 22 µF one also works)
- A 0.1 µF ceramic capacitor (recommended, between the target's VCC and GND)
- Optional: 3 LEDs with resistors for status, and a 10 kΩ resistor on the target's RESET to 5V
- Arduino IDE (and/or `arduino-cli`) and avrdude

> **Voltage warning:** Uno, Nano and Mega are 5 V boards, which matches normal AVR chips. Do **not** use a 3.3 V board (Due, Zero, ESP) as the programmer for 5 V chips, and don't put 5 V into a 3.3 V-only device.

---

## 3. Step 1: Upload ArduinoISP to the programmer Arduino

1. Connect the Arduino by USB.
2. In the Arduino IDE choose:
   - **Tools → Board** → your programmer board (e.g. *Arduino Mega or Mega 2560*)
   - **Tools → Port** → its port
3. Open **File → Examples → 11.ArduinoISP → ArduinoISP**
4. Click **Upload** (the normal arrow).

Make sure no capacitor is on RESET during this upload. It blocks the normal upload.

The sketch is about 400 lines and starts with `// ArduinoISP`. An empty `setup()`/`loop()` is not it.

### Status LEDs (optional)

| Programmer pin | Meaning |
|---|---|
| 9 | **Heartbeat**: slowly fading means the sketch is running |
| 8 | **Error** |
| 7 | **Programming**: lights while talking to the target |

### Linux serial permission

```bash
sudo usermod -aG dialout $USER     # then log out and in again
ls /dev/ttyACM* /dev/ttyUSB*       # find your port
```

---

## 4. Step 2: Wire programmer to target

The target RESET always connects to **programmer pin 10**. The other three SPI wires depend on your programmer board.

### Programmer side

| Signal | Uno / Nano / Pro Mini | Mega 2560 | Leonardo / Micro |
|---|---|---|---|
| MOSI | 11 | **51** | ICSP header |
| MISO | 12 | **50** | ICSP header |
| SCK | 13 | **52** | ICSP header |
| RESET (target) | 10 | 10 | 10 |
| Power | 5V and GND | 5V and GND | 5V and GND |

> On a Mega, pins 11, 12, 13 are **not** the SPI pins. Use 50, 51, 52 (or its ICSP header).

### Target side (pin numbers differ for every chip)

| Signal | ATmega8 / 328P (DIP-28) | ATmega16 / 32 (DIP-40) | ATtiny85 (DIP-8) | ATtiny13 (DIP-8) |
|---|---|---|---|---|
| MOSI | 17 | 6 | 5 | 5 |
| MISO | 18 | 7 | 6 | 6 |
| SCK | 19 | 8 | 7 | 7 |
| RESET | 1 | 9 | 1 | 1 |
| VCC | 7 (and AVCC 20) | 10 (and AVCC 30) | 8 | 8 |
| GND | 8 (and 22) | 11 (and 31) | 4 | 4 |

Always check your chip's datasheet pinout. For chips with an AVCC pin, **connect AVCC to VCC**, and connect **all GND pins**.

### Example: Mega 2560 → ATmega8

```
Mega 51 (MOSI) ─────────► ATmega8 pin 17
Mega 50 (MISO) ─────────► ATmega8 pin 18
Mega 52 (SCK)  ─────────► ATmega8 pin 19
Mega 10        ─────────► ATmega8 pin 1  (RESET)
Mega 5V        ─────────► ATmega8 pin 7 (VCC) and pin 20 (AVCC)
Mega GND       ─────────► ATmega8 pin 8 and pin 22 (GND)
```

### Counting DIP pins

Hold the chip with the notch/dot at the top. Pin 1 is top-left. Count **down the left side**, then **up the right side** (anticlockwise).

---

## 5. Step 3: Stop the programmer from auto-resetting

Every time a serial program opens the Arduino's port, the Arduino resets. That breaks avrdude's first command and gives `not in sync` errors.

**Fix:** after ArduinoISP is uploaded, put a **10 µF capacitor between the programmer's RESET and GND**:

- **+ (long leg)** to RESET
- **- (short leg, stripe)** to GND

To upload sketches to the programmer again, remove the capacitor first.

---

## 6. Step 4: Test the connection

Using avrdude (for an ATmega8 on `/dev/ttyACM0`):

```bash
avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200 -v
```

Use `-b 19200` for ArduinoISP (the sketch's default). The **Arduino IDE's bundled avrdude** is at, for the snap version:

```bash
/snap/arduino/97/hardware/tools/avr/bin/avrdude \
  -C/snap/arduino/97/hardware/tools/avr/etc/avrdude.conf \
  -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200 -v
```

### How to read the result

| Output | Meaning | What to do |
|---|---|---|
| `Device signature = 0x1e9307` (your chip's ID) | **Everything works** | Continue |
| `programmer is not responding` / `not in sync` | The *programmer* is not answering | Check the ArduinoISP upload, port, capacitor; try avrdude 1.6.3 from the IDE |
| `Device signature = 0x000000` | Programmer works, **target silent** | Check power, wiring, pin counting, and whether the chip expects a crystal |
| `Device signature = 0xffffff` | MISO or RESET problem | Check those wires |
| `Yikes! Invalid device signature` | Wrong chip chosen or no connection | Fix `-p` or wiring |

### Test the programmer alone first

Run the command with **no target connected**. If you see `Firmware Version: 1.18` and `AVR device initialized and ready to accept instructions`, the programmer side is good, and any remaining error (like signature `0x000000`) is on the target side.

### Used chips and a missing clock

A chip that was used before may have fuses set for an **external crystal**. Without a clock it cannot answer, and you get `0x000000`. Fix: connect a crystal across the XTAL pins (ATmega8: pins 9 and 10, ATmega16: pins 12 and 13) with two 22 pF capacitors to GND, then rewrite the clock fuse to internal. New chips ship with the internal oscillator enabled.

---

## 7. Step 5: Use it from the Arduino IDE

### Install core support for your chip

| Target chip | Core | Boards Manager URL |
|---|---|---|
| ATmega8 / 48 / 88 / 168 / 328 | **MiniCore** | `https://mcudude.github.io/MiniCore/package_MCUdude_MiniCore_index.json` |
| ATmega16 / 32 / 164 / 324 / 644 / 1284 | **MightyCore** | `https://mcudude.github.io/MightyCore/package_MCUdude_MightyCore_index.json` |
| ATtiny85 / 45 / 25 | **ATTinyCore** | `http://drazzy.com/package_drazzy.com_index.json` |

Add the URL in **File → Preferences → Additional Boards Manager URLs**, then install the core in **Tools → Board → Boards Manager**.

### Settings

- **Board:** your target chip (e.g. *MiniCore → ATmega8*)
- **Clock:** internal 1 MHz or 8 MHz, or external if you have a crystal
- **Programmer:** **Arduino as ISP**
- **Port:** the programmer's port

### Burn Bootloader (sets fuses)

**Tools → Burn Bootloader.** This writes the fuse bytes for the chosen clock and, if the core has one, uploads the bootloader. Do this **once** whenever you change the clock setting.

### Upload your sketch

Use **Sketch → Upload Using Programmer** (Ctrl+Shift+U). The normal **Upload** arrow will not work, because the chip has no bootloader.

> **If Burn Bootloader fails with sync errors but your manual avrdude test works:** the core may ship a newer avrdude (8.x) that doesn't work well with ArduinoISP. Use the manual avrdude commands in section 8.

---

## 8. Step 6: Use it from the command line

### arduino-cli

```bash
# find the exact board name
arduino-cli board listall | grep -i atmega8

# compile
arduino-cli compile -b MiniCore:avr:8 MySketch

# upload with the programmer
arduino-cli upload -b MiniCore:avr:8 -p /dev/ttyACM0 -P arduinoasisp MySketch
```

### Plain avrdude (the most predictable method)

```bash
AVRDUDE="avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200"

$AVRDUDE -v                                        # test
$AVRDUDE -U lfuse:r:-:h -U hfuse:r:-:h             # read fuses
$AVRDUDE -U lfuse:w:0xE1:m -U hfuse:w:0xD9:m       # set fuses (1 MHz internal)
$AVRDUDE -U flash:w:blink.hex:i                    # upload
```

Get the `.hex` file with **Sketch → Export Compiled Binary** (use the file without "with_bootloader").

For full avrdude details, see the *avrdude guide*.

---

## 9. Speed and reliability

| Situation | Setting |
|---|---|
| Normal 1 MHz or faster chip | Default works |
| Verify errors or unstable link | Shorten wires, add `-B 10` |
| Target on a very slow clock (e.g. 128 kHz) | Lower `SPI_CLOCK` in the sketch (e.g. `128000/6`) and re-upload |
| Fast uploads wanted | Raise `BAUDRATE` in the sketch (and use the same `-b`) |

Rule: the SPI clock must be less than a quarter of the **target's** clock.

---

## 10. Other things you can do

- **Put a bootloader on a bare ATmega328P** to make your own Arduino Uno-compatible board: select *Arduino Uno* (or MiniCore ATmega328P), programmer *Arduino as ISP*, then **Burn Bootloader**.
- **Rescue a chip with wrong fuses** (as long as RESET and SPI are still enabled).
- **Program a chip in place** on a finished board using a 6-pin ICSP header.
- **Back up the firmware** of a chip that isn't locked.

### ICSP 6-pin header pinout (looking at the header)

```
   MISO  1 ● ● 2  VCC
   SCK   3 ● ● 4  MOSI
   RESET 5 ● ● 6  GND
```

---

## 11. Troubleshooting checklist

Work in this order. Stop when the problem is fixed.

1. **Is the right sketch on the programmer?** (ArduinoISP, not Blink or an empty sketch.)
2. **Is the port right?** `ls /dev/ttyACM*`. The name can change after uploading.
3. **Is the capacitor on the programmer's RESET to GND?** (And removed while uploading ArduinoISP.)
4. **Does avrdude 1.6.3 work where 8.x fails?** Try the Arduino IDE's bundled copy.
5. **Power:** is there 5 V on VCC and AVCC, and ground on every GND pin?
6. **Pin counting:** is the notch at the top and are you counting anticlockwise?
7. **Wires:** MOSI to MOSI, MISO to MISO (not crossed like UART), SCK to SCK, programmer pin 10 to target RESET.
8. **Breadboard:** wiggle every wire; bad contacts are very common.
9. **Clock:** a used chip may need a crystal temporarily.
10. **Is the target RESET fuse still enabled?** If RSTDISBL was programmed, ISP no longer works.
11. **Last resort:** try another chip, another programmer Arduino, or another USB cable.

### Quick error lookup

| Error | First thing to check |
|---|---|
| `Permission denied` | `dialout` group |
| `not in sync: resp=0x00` | ArduinoISP missing, wrong port, or avrdude version |
| `signature = 0x000000` | Target power, wires, crystal/clock fuse |
| `signature = 0xffffff` | MISO or RESET wire |
| `Wrong signature` | Wrong board/chip selected |

---

## 12. Safety notes

- **Never disable the RESET pin** (RSTDISBL fuse). It locks you out of ISP programming.
- **Never select an external crystal fuse without a crystal fitted.**
- Double-check fuse values with an AVR fuse calculator before writing.
- Disconnect the target's power if it has its own supply, or make sure grounds are shared.
- Don't connect the target's 5 V to the programmer's 5 V if the target is separately powered at a different voltage.

---

## 13. Summary

1. Upload **ArduinoISP** to the programmer Arduino.
2. Wire **MOSI, MISO, SCK, RESET (pin 10), VCC and GND** to the target.
3. Add a **10 µF capacitor** between the programmer's RESET and GND.
4. Test: `avrdude -c stk500v1 -p <part> -P <port> -b 19200 -v`
5. Get the right **signature** before doing anything else.
6. Set fuses (once), then upload with **Upload Using Programmer** or `avrdude -U flash:w:file.hex:i`.