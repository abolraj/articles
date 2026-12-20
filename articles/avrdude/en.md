---
title: The Complete avrdude Guide for Programming AVR Chips
date: 2026-12-20
excerpt: avrdude AVR
---

# avrdude: The Complete Beginner's Guide

> **avrdude** (AVR Downloader/UploaDEr) is the command-line tool that reads and writes the memory of AVR microcontrollers (ATmega8, ATmega16, ATmega328P, ATtiny85, ...). The Arduino IDE uses it behind the scenes every time you click Upload.

---

## 1. What avrdude can do

| Action | Example use |
|---|---|
| Upload a program | Write a `.hex` file into flash |
| Back up a chip | Read flash/EEPROM into a file |
| Verify | Compare chip memory with a file |
| Read/write **fuses** | Change the clock source, brown-out, etc. |
| Set **lock bits** | Protect your code from being read |
| Read the **signature** | Identify the exact chip |
| Erase | Clear the whole chip |
| Terminal mode | Interactive access to memory |

---

## 2. Installing on Ubuntu

```bash
sudo apt update
sudo apt install avrdude
avrdude -?          # shows help and the version
```

### Serial port permission

Without this you get "Permission denied" on `/dev/ttyACM0` or `/dev/ttyUSB0`:

```bash
sudo usermod -aG dialout $USER
# then log out and back in
```

### The avrdude that comes with the Arduino IDE

The IDE ships its own copy. With the snap version it is here:

```
/snap/arduino/97/hardware/tools/avr/bin/avrdude
/snap/arduino/97/hardware/tools/avr/etc/avrdude.conf
```

For the config file, pass it with `-C`.

> **Version warning:** avrdude 1.6.3 (bundled with the IDE) and avrdude 7.x/8.x behave differently with some programmers. If one version gives `not in sync` errors, try the other. This really happens with `stk500v1` and ArduinoISP.

---

## 3. Anatomy of a command

```bash
avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200 -U flash:w:blink.hex:i
        |            |      |              |         |
        |            |      |              |         +-- what to do (memory operation)
        |            |      |              +------------ baud rate (serial programmers)
        |            |      +--------------------------- port
        |            +---------------------------------- part (chip)
        +----------------------------------------------- programmer type
```

### The main options

| Option | Meaning |
|---|---|
| `-p <part>` | Target chip, e.g. `m8`, `m16`, `m328p`, `t85` |
| `-c <programmer>` | Programmer type, e.g. `stk500v1`, `usbasp`, `arduino` |
| `-P <port>` | Port, e.g. `/dev/ttyACM0`, or `usb` |
| `-b <baud>` | Baud rate for serial programmers |
| `-B <bitclock>` | SPI clock period in microseconds (bigger = slower) |
| `-U <op>` | Memory operation (see section 4) |
| `-e` | Erase the chip |
| `-v` | Verbose; `-vv` for more |
| `-n` | Dry run: do not write anything |
| `-D` | Do not auto-erase before writing flash |
| `-F` | Force: ignore a wrong signature (**use with care**) |
| `-t` | Interactive terminal mode |
| `-C <file>` | Use a specific `avrdude.conf` |

### Listing what avrdude supports

```bash
avrdude -c ?        # list all programmers
avrdude -p ?        # list all parts
```

---

## 4. The `-U` memory operation

Format:

```
-U <memtype>:<op>:<file>:<format>
```

### Memory types

| memtype | What it is |
|---|---|
| `flash` | Program memory |
| `eeprom` | Non-volatile data memory |
| `lfuse` | Low fuse byte |
| `hfuse` | High fuse byte |
| `efuse` | Extended fuse byte (not on ATmega8/16) |
| `lock` | Lock bits |
| `signature` | 3-byte chip ID (read only) |
| `calibration` | Oscillator calibration byte(s) |

### Operations

| op | Meaning |
|---|---|
| `r` | Read chip into file |
| `w` | Write file into chip |
| `v` | Verify chip against file |

### File formats

| Letter | Format |
|---|---|
| `i` | Intel Hex (`.hex`), the normal one |
| `r` | Raw binary |
| `s` | Motorola S-record |
| `m` | **Immediate value** typed on the command line (used for fuses) |
| `h` | Hex text printed on screen (for reading values) |
| `b` | Binary text (e.g. `0b11100001`) |
| `a` | Auto-detect (reading only) |

### Examples

```bash
# upload
avrdude ... -U flash:w:blink.hex:i

# upload and verify
avrdude ... -U flash:w:blink.hex:i -U flash:v:blink.hex:i

# back up flash and EEPROM
avrdude ... -U flash:r:backup_flash.hex:i -U eeprom:r:backup_eeprom.hex:i

# read fuses and lock bits, shown on screen
avrdude ... -U lfuse:r:-:h -U hfuse:r:-:h -U lock:r:-:h

# write fuses (immediate values)
avrdude ... -U lfuse:w:0xE1:m -U hfuse:w:0xD9:m

# read the signature
avrdude ... -U signature:r:-:h
```

Tip: `-` as the filename means "the screen".

---

## 5. A handy shortcut

Put your long command in a variable (or a shell alias) so you only type the changing part:

```bash
AVRDUDE="avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200"

$AVRDUDE -v                          # test connection
$AVRDUDE -U lfuse:r:-:h              # read low fuse
$AVRDUDE -U flash:w:blink.hex:i      # upload
```

With the Arduino IDE's copy:

```bash
AVRDUDE="/snap/arduino/97/hardware/tools/avr/bin/avrdude \
 -C/snap/arduino/97/hardware/tools/avr/etc/avrdude.conf \
 -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200"
```

---

## 6. Step 1 of everything: check the signature

Always confirm the chip answers before doing anything else:

```bash
$AVRDUDE -v
```

Good output ends with something like:

```
avrdude: Device signature = 0x1e9307 (probably m8)
```

### Common signatures

| Chip | Signature | Part name (`-p`) |
|---|---|---|
| ATmega8 / 8A | `0x1e9307` | `m8` |
| ATmega16 | `0x1e9403` | `m16` |
| ATmega32 | `0x1e9502` | `m32` |
| ATmega168 | `0x1e9406` | `m168` |
| ATmega328P | `0x1e950f` | `m328p` |
| ATmega2560 | `0x1e9801` | `m2560` |
| ATtiny85 | `0x1e930b` | `t85` |

### What a bad signature tells you

| You see | Usually means |
|---|---|
| `0x000000` | The chip does not answer: no power, wrong wires, or **no clock** (fuses set to an external crystal you don't have) |
| `0xffffff` | MISO not connected, or RESET not controlled |
| Wrong but valid signature | You selected the wrong `-p` part |
| `not in sync` / `programmer is not responding` | The problem is with the programmer, not the chip (wrong port, programmer firmware missing, auto-reset) |

---

## 7. Fuses explained

Fuses are configuration bytes stored in the chip. They decide the **clock source**, **brown-out detection**, whether **reset/JTAG/SPI** pins work, **bootloader size**, and more.

**Golden rule: in AVR fuses, a bit value of `0` means *programmed* (enabled) and `1` means *unprogrammed*.**

### ATmega8 defaults

| Fuse | Default | Notes |
|---|---|---|
| lfuse | `0xE1` | Internal 1 MHz RC oscillator |
| hfuse | `0xD9` | Boot size, SPI enabled, reset enabled |

Common ATmega8 low fuse values:

| lfuse | Clock |
|---|---|
| `0xE1` | Internal 1 MHz |
| `0xE4` | Internal 8 MHz |
| `0xFF` | External crystal (slow-rising power) |
| `0xEF` | External crystal (fast-rising power) |

### ATmega16 defaults

| Fuse | Default |
|---|---|
| lfuse | `0xE1` (internal 1 MHz) |
| hfuse | `0x99` (JTAG enabled) |

`hfuse 0xD9` is the same but with JTAG disabled, which frees pins PC2 to PC5 for normal use.

### ATmega328P defaults (Arduino Uno chip)

| Fuse | Default |
|---|---|
| lfuse | `0x62` (internal 8 MHz, divided by 8) |
| hfuse | `0xD9` |
| efuse | `0xFF` (or `0x07`, same thing) |

An Arduino Uno runs with lfuse `0xFF`, hfuse `0xDE` and efuse `0xFD`.

### Always double-check with a calculator

Search for **"AVR fuse calculator"**, choose your chip, tick the options, and compare the hex values with what you are about to write. Never guess fuse values.

### Fuse safety rules

1. **Never program RSTDISBL** (ATmega8: hfuse bit 7; ATtiny: in hfuse). The reset pin becomes a normal I/O pin and you cannot use ISP programming any more. Recovery needs a 12 V high-voltage programmer.
2. **SPIEN** cannot be changed over SPI, so it is safe, but never try to turn it off with a parallel programmer by accident.
3. **Do not select an external crystal or external clock if you don't have one connected.** The chip stops answering. Fix: attach a crystal (or feed a clock signal into XTAL1) and set the fuses back.
4. **Read the fuses first and write them down** before changing anything.
5. Change only the byte you mean to change.

---

## 8. Lock bits

Lock bits protect your firmware.

```bash
# read
$AVRDUDE -U lock:r:-:h

# write (example: 0xFC on ATmega8 = no further programming and verify of flash allowed)
$AVRDUDE -U lock:w:0xFC:m
```

Lock bits can only be reset by a **chip erase** (`-e`), which also wipes your program. This is by design.

---

## 9. Erase

```bash
$AVRDUDE -e
```

Erases flash and EEPROM and clears the lock bits. Fuses are not changed. Note that normal flash writes already erase automatically, unless you pass `-D`.

> Note: if the EESAVE fuse is programmed, EEPROM survives a chip erase.

---

## 10. Terminal mode

For interactive exploration:

```bash
$AVRDUDE -t
```

Useful commands inside the terminal:

```
avrdude> part               # show chip memory layout
avrdude> dump flash 0 64    # show first 64 bytes of flash
avrdude> dump eeprom 0 16
avrdude> read lfuse 0 1
avrdude> write eeprom 0 0x42
avrdude> quit
```

---

## 11. Programmers you can use with avrdude

| `-c` name | Hardware | Notes |
|---|---|---|
| `stk500v1` | Arduino as ISP (ArduinoISP sketch) | Needs `-b 19200`, auto-reset capacitor |
| `arduino` | Arduino bootloader (Uno, Nano) | Uses `-b 115200` (Uno) or `57600` (old Nano) |
| `wiring` | Mega 2560 bootloader | `-b 115200` |
| `usbasp` | USBasp dongle | `-P usb`, no baud needed |
| `usbtiny` | USBtinyISP / Adafruit | `-P usb` |
| `avrispmkII` | Atmel AVRISP mkII | `-P usb` |
| `atmelice_isp` | Atmel-ICE | `-P usb` |
| `stk500v2` | STK500v2-compatible | |

---

## 12. Typical workflow, start to finish

1. **Wire** the chip and the programmer.
2. **Test the connection:** `$AVRDUDE -v` and check the signature.
3. **Read and save the fuses:** `$AVRDUDE -U lfuse:r:-:h -U hfuse:r:-:h`
4. **Back up** the old program if it matters: `-U flash:r:backup.hex:i`
5. **Set fuses** if needed (clock, JTAG, brown-out).
6. **Upload:** `-U flash:w:program.hex:i`
7. **Verify** (avrdude does this automatically after writes unless you pass `-V`).

### Getting a `.hex` file from the Arduino IDE

*Sketch → Export Compiled Binary.* Use the `.hex` file that does **not** have "with_bootloader" in its name, unless you really want the bootloader included.

---

## 13. Troubleshooting table

| Problem | Likely cause | Fix |
|---|---|---|
| `Permission denied` on port | Not in `dialout` group | `sudo usermod -aG dialout $USER`, log out/in |
| `No such file or directory` on port | Port name changed | `ls /dev/ttyACM* /dev/ttyUSB*` |
| `programmer is not responding` / `not in sync` | ArduinoISP not uploaded, wrong port, auto-reset, or an avrdude version problem | Re-upload ArduinoISP, check the port, add the capacitor, try avrdude 1.6.3 |
| Signature `0x000000` | No power, wires, or no clock | Check VCC/GND/AVCC, check wiring, try a crystal |
| Signature `0xffffff` | MISO or RESET problem | Check those wires |
| `Yikes! Invalid device signature` | Same as above, or wrong `-p` | Fix connection or choose the right part |
| Works at first, then fails after fuse write | Bad clock fuse | Connect a crystal / clock source and restore fuses |
| Verify mismatch | Poor connection, slow clock | Shorter wires, add `-B 10` or higher |
| Snap app can't see serial port | Snap confinement | `sudo snap connect arduino:raw-usb` and `sudo snap connect arduino:serial-port` |

### Slow clock chips

If the target runs on a slow clock (for example 128 kHz), the ISP clock must be at most a quarter of the target clock. Slow avrdude down with `-B`:

```bash
$AVRDUDE -B 32 -v     # SCK period 32 microseconds
```

---

## 14. Cheat sheet

```bash
# Connection test
avrdude -c PROG -p PART -P PORT [-b BAUD] -v

# Read all useful info
... -U signature:r:-:h -U lfuse:r:-:h -U hfuse:r:-:h -U lock:r:-:h

# Upload
... -U flash:w:file.hex:i

# Backup
... -U flash:r:backup.hex:i -U eeprom:r:eeprom.hex:i

# Fuses
... -U lfuse:w:0xE1:m -U hfuse:w:0xD9:m

# Erase
... -e

# Dry run (nothing written)
... -n -U flash:w:file.hex:i

# Interactive
... -t
```

---

## 15. Further reading

- avrdude manual: <https://avrdudes.github.io/avrdude/>
- Engbedded AVR fuse calculator (search "AVR fuse calculator")
- The datasheet of your chip: the sections *Memory Programming* and *Fuse Bits* are the authority for fuse meaning.