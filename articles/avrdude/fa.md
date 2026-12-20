---
title: راهنمای کامل avrdude برای پروگرمری تراشه‌های AVR
date: 2026-12-20
excerpt: avrdude AVR
---

<div dir="rtl">

# راهنمای کامل avrdude برای مبتدیان

> **avrdude** (مخفف AVR Downloader/UploaDEr) ابزار خط فرمانی است که حافظه‌ی میکروکنترلرهای AVR (مثل ATmega8، ATmega16، ATmega328P و ATtiny85) را می‌خواند و می‌نویسد. محیط Arduino IDE هم هر بار که دکمه‌ی Upload را می‌زنید، پشت صحنه از همین ابزار استفاده می‌کند.

---

## ۱. avrdude چه کارهایی می‌تواند انجام دهد؟

| عملیات | کاربرد |
|---|---|
| آپلود برنامه | نوشتن فایل `.hex` در حافظه‌ی فلش |
| پشتیبان‌گیری | خواندن فلش/EEPROM داخل یک فایل |
| تأیید (Verify) | مقایسه‌ی حافظه‌ی تراشه با فایل |
| خواندن/نوشتن **فیوزها** | تغییر منبع کلاک، Brown-out و غیره |
| تنظیم **Lock bit** | محافظت از کد در برابر خوانده‌شدن |
| خواندن **Signature** | شناسایی دقیق تراشه |
| پاک‌کردن | پاک‌کردن کامل تراشه |
| حالت Terminal | دسترسی تعاملی به حافظه |

---

## ۲. نصب روی اوبونتو

</div>

```bash
sudo apt update
sudo apt install avrdude
avrdude -?          # shows help and the version
```

<div dir="rtl">

### دسترسی به پورت سریال

بدون این مرحله روی `/dev/ttyACM0` یا `/dev/ttyUSB0` خطای «Permission denied» می‌گیرید:

</div>

```bash
sudo usermod -aG dialout $USER
# then log out and back in
```

<div dir="rtl">

(بعد از اجرای دستور، یک بار از سیستم خارج شوید و دوباره وارد شوید.)

### avrdude همراه Arduino IDE

خود IDE یک نسخه‌ی avrdude همراه دارد. در نسخه‌ی snap مسیرش این است:

</div>

```
/snap/arduino/97/hardware/tools/avr/bin/avrdude
/snap/arduino/97/hardware/tools/avr/etc/avrdude.conf
```

<div dir="rtl">

فایل تنظیمات را با گزینه‌ی `-C` به آن بدهید.

> **هشدار درباره‌ی نسخه:** avrdude نسخه‌ی 1.6.3 (همراه IDE) و نسخه‌های 7.x/8.x با بعضی پروگرمرها رفتار متفاوتی دارند. اگر یکی از نسخه‌ها خطای `not in sync` داد، نسخه‌ی دیگر را امتحان کنید. این مشکل واقعاً با `stk500v1` و ArduinoISP پیش می‌آید.

---

## ۳. ساختار یک دستور

</div>

```bash
avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200 -U flash:w:blink.hex:i
        |            |      |              |         |
        |            |      |              |         +-- what to do (memory operation)
        |            |      |              +------------ baud rate (serial programmers)
        |            |      +--------------------------- port
        |            +---------------------------------- part (chip)
        +----------------------------------------------- programmer type
```

<div dir="rtl">

### گزینه‌های اصلی

| گزینه | معنی |
|---|---|
| `-p <part>` | تراشه‌ی مقصد، مثل `m8`، `m16`، `m328p`، `t85` |
| `-c <programmer>` | نوع پروگرمر، مثل `stk500v1`، `usbasp`، `arduino` |
| `-P <port>` | پورت، مثل `/dev/ttyACM0` یا `usb` |
| `-b <baud>` | سرعت (baud rate) برای پروگرمرهای سریال |
| `-B <bitclock>` | دوره‌ی کلاک SPI بر حسب میکروثانیه (عدد بزرگ‌تر = کندتر) |
| `-U <op>` | عملیات حافظه (بخش ۴) |
| `-e` | پاک‌کردن تراشه |
| `-v` | خروجی مفصل؛ `-vv` برای جزئیات بیشتر |
| `-n` | اجرای آزمایشی: چیزی نوشته نمی‌شود |
| `-D` | قبل از نوشتن فلش، پاک‌سازی خودکار انجام نشود |
| `-F` | اجبار: نادیده گرفتن Signature اشتباه (**با احتیاط**) |
| `-t` | حالت Terminal تعاملی |
| `-C <file>` | استفاده از یک فایل `avrdude.conf` مشخص |

### دیدن لیست پشتیبانی‌شده‌ها

</div>

```bash
avrdude -c ?        # list all programmers
avrdude -p ?        # list all parts
```

<div dir="rtl">

---

## ۴. عملیات حافظه با `-U`

قالب:

</div>

```
-U <memtype>:<op>:<file>:<format>
```

<div dir="rtl">

### انواع حافظه (memtype)

| نوع | توضیح |
|---|---|
| `flash` | حافظه‌ی برنامه |
| `eeprom` | حافظه‌ی داده‌ی غیرفرار |
| `lfuse` | بایت فیوز پایین |
| `hfuse` | بایت فیوز بالا |
| `efuse` | بایت فیوز توسعه‌یافته (روی ATmega8/16 وجود ندارد) |
| `lock` | بیت‌های قفل |
| `signature` | شناسه‌ی ۳ بایتی تراشه (فقط خواندنی) |
| `calibration` | بایت(های) کالیبراسیون اسیلاتور |

### عملیات (op)

| حرف | معنی |
|---|---|
| `r` | خواندن از تراشه داخل فایل |
| `w` | نوشتن فایل داخل تراشه |
| `v` | مقایسه‌ی تراشه با فایل |

### قالب فایل

| حرف | قالب |
|---|---|
| `i` | Intel Hex (همان `.hex`)، قالب معمول |
| `r` | باینری خام |
| `s` | Motorola S-record |
| `m` | **مقدار مستقیم** که روی خط فرمان تایپ می‌شود (برای فیوزها) |
| `h` | متن هگزا که روی صفحه چاپ می‌شود (برای دیدن مقدارها) |
| `b` | متن باینری (مثلاً `0b11100001`) |
| `a` | تشخیص خودکار (فقط برای خواندن) |

### مثال‌ها

</div>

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

<div dir="rtl">

نکته: اگر به‌جای نام فایل از `-` استفاده کنید، یعنی «صفحه‌ی نمایش».

---

## ۵. یک میان‌بر کاربردی

دستور طولانی را در یک متغیر (یا alias) بگذارید تا فقط بخش متغیر را تایپ کنید:

</div>

```bash
AVRDUDE="avrdude -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200"

$AVRDUDE -v                          # test connection
$AVRDUDE -U lfuse:r:-:h              # read low fuse
$AVRDUDE -U flash:w:blink.hex:i      # upload
```

<div dir="rtl">

با نسخه‌ی avrdude همراه IDE:

</div>

```bash
AVRDUDE="/snap/arduino/97/hardware/tools/avr/bin/avrdude \
 -C/snap/arduino/97/hardware/tools/avr/etc/avrdude.conf \
 -c stk500v1 -p m8 -P /dev/ttyACM0 -b 19200"
```

<div dir="rtl">

---

## ۶. قدم اول هر کاری: بررسی Signature

همیشه قبل از هر کار دیگری مطمئن شوید تراشه جواب می‌دهد:

</div>

```bash
$AVRDUDE -v
```

<div dir="rtl">

خروجی درست به این شکل تمام می‌شود:

</div>

```
avrdude: Device signature = 0x1e9307 (probably m8)
```

<div dir="rtl">

### Signature تراشه‌های رایج

| تراشه | Signature | نام (`-p`) |
|---|---|---|
| ATmega8 / 8A | `0x1e9307` | `m8` |
| ATmega16 | `0x1e9403` | `m16` |
| ATmega32 | `0x1e9502` | `m32` |
| ATmega168 | `0x1e9406` | `m168` |
| ATmega328P | `0x1e950f` | `m328p` |
| ATmega2560 | `0x1e9801` | `m2560` |
| ATtiny85 | `0x1e930b` | `t85` |

### Signature بد چه می‌گوید؟

| چه می‌بینید | معمولاً یعنی |
|---|---|
| `0x000000` | تراشه جواب نمی‌دهد: تغذیه ندارد، سیم‌کشی غلط است، یا **کلاک ندارد** (فیوزها روی کریستال خارجی تنظیم شده‌اند ولی کریستالی وصل نیست) |
| `0xffffff` | MISO وصل نیست یا RESET کنترل نمی‌شود |
| Signature معتبر ولی متفاوت | `-p` اشتباه انتخاب شده |
| `not in sync` / `programmer is not responding` | مشکل از پروگرمر است، نه تراشه (پورت اشتباه، فریمور پروگرمر نیست، یا ریست خودکار) |

---

## ۷. فیوزها

فیوزها بایت‌های تنظیماتی داخل تراشه هستند. آن‌ها **منبع کلاک**، **تشخیص افت ولتاژ (Brown-out)**، فعال‌بودن پایه‌های **Reset/JTAG/SPI**، **اندازه‌ی بوت‌لودر** و چیزهای دیگر را تعیین می‌کنند.

**قانون طلایی: در فیوزهای AVR مقدار بیت `0` یعنی *پروگرمری‌شده* (فعال) و `1` یعنی *پروگرمری‌نشده*.**

### مقادیر پیش‌فرض ATmega8

| فیوز | پیش‌فرض | توضیح |
|---|---|---|
| lfuse | `0xE1` | اسیلاتور داخلی ۱ مگاهرتز |
| hfuse | `0xD9` | اندازه‌ی بوت، SPI فعال، Reset فعال |

مقادیر رایج فیوز پایین ATmega8:

| lfuse | کلاک |
|---|---|
| `0xE1` | داخلی ۱ مگاهرتز |
| `0xE4` | داخلی ۸ مگاهرتز |
| `0xFF` | کریستال خارجی (بالا آمدن آهسته‌ی تغذیه) |
| `0xEF` | کریستال خارجی (بالا آمدن سریع تغذیه) |

### مقادیر پیش‌فرض ATmega16

| فیوز | پیش‌فرض |
|---|---|
| lfuse | `0xE1` (داخلی ۱ مگاهرتز) |
| hfuse | `0x99` (JTAG فعال) |

مقدار `hfuse 0xD9` مشابه همین است ولی JTAG غیرفعال می‌شود و پایه‌های PC2 تا PC5 برای استفاده‌ی عادی آزاد می‌شوند.

### مقادیر پیش‌فرض ATmega328P (تراشه‌ی آردوینو Uno)

| فیوز | پیش‌فرض |
|---|---|
| lfuse | `0x62` (داخلی ۸ مگاهرتز، تقسیم بر ۸) |
| hfuse | `0xD9` |
| efuse | `0xFF` (یا `0x07`، هر دو یکی هستند) |

آردوینو Uno با lfuse برابر `0xFF`، hfuse برابر `0xDE` و efuse برابر `0xFD` کار می‌کند.

### همیشه با ماشین‌حساب فیوز دوباره چک کنید

عبارت **"AVR fuse calculator"** را جستجو کنید، تراشه‌ی خود را انتخاب کنید، گزینه‌ها را تیک بزنید و مقدار هگزای حاصل را با چیزی که می‌خواهید بنویسید مقایسه کنید. هرگز مقدار فیوز را حدسی ننویسید.

### قوانین ایمنی فیوز

1. **هرگز RSTDISBL را فعال (programmed) نکنید** (در ATmega8: بیت ۷ از hfuse). پایه‌ی Reset تبدیل به پایه‌ی I/O معمولی می‌شود و دیگر نمی‌توانید با ISP پروگرمری کنید. بازیابی آن به پروگرمر ولتاژ بالا (۱۲ ولت) نیاز دارد.
2. **SPIEN** از طریق SPI قابل تغییر نیست، پس امن است، اما هرگز اشتباهی آن را با پروگرمر موازی غیرفعال نکنید.
3. **اگر کریستال یا کلاک خارجی وصل نیست، فیوز کریستال خارجی را انتخاب نکنید.** تراشه دیگر جواب نمی‌دهد. راه‌حل: یک کریستال (یا سیگنال کلاک روی XTAL1) وصل کنید و فیوزها را برگردانید.
4. **قبل از هر تغییر، فیوزها را بخوانید و یادداشت کنید.**
5. فقط همان بایتی را که می‌خواهید تغییر دهید، بنویسید.

---

## ۸. Lock bit ها

Lock bit ها از فریمور شما محافظت می‌کنند.

</div>

```bash
# read
$AVRDUDE -U lock:r:-:h

# write (example: 0xFC on ATmega8 = no further programming and verify of flash allowed)
$AVRDUDE -U lock:w:0xFC:m
```

<div dir="rtl">

Lock bit ها فقط با **پاک‌کردن کامل تراشه** (`-e`) ریست می‌شوند که برنامه‌ی شما را هم پاک می‌کند. طراحی‌اش همین است.

---

## ۹. پاک‌کردن (Erase)

</div>

```bash
$AVRDUDE -e
```

<div dir="rtl">

فلش و EEPROM را پاک می‌کند و Lock bit ها را پاک می‌کند. فیوزها تغییر نمی‌کنند. توجه کنید که نوشتن عادی فلش هم خودکار پاک‌سازی انجام می‌دهد، مگر اینکه `-D` بدهید.

> نکته: اگر فیوز EESAVE فعال باشد، EEPROM از پاک‌کردن کامل تراشه جان سالم به در می‌برد.

---

## ۱۰. حالت Terminal

برای کاوش تعاملی:

</div>

```bash
$AVRDUDE -t
```

<div dir="rtl">

دستورهای مفید داخل ترمینال:

</div>

```
avrdude> part               # show chip memory layout
avrdude> dump flash 0 64    # show first 64 bytes of flash
avrdude> dump eeprom 0 16
avrdude> read lfuse 0 1
avrdude> write eeprom 0 0x42
avrdude> quit
```

<div dir="rtl">

---

## ۱۱. پروگرمرهایی که با avrdude کار می‌کنند

| نام `-c` | سخت‌افزار | نکته |
|---|---|---|
| `stk500v1` | آردوینو به‌عنوان ISP (اسکچ ArduinoISP) | به `-b 19200` و خازن ضدریست نیاز دارد |
| `arduino` | بوت‌لودر آردوینو (Uno، Nano) | از `-b 115200` (Uno) یا `57600` (Nano قدیمی) استفاده کنید |
| `wiring` | بوت‌لودر Mega 2560 | `-b 115200` |
| `usbasp` | دانگل USBasp | `-P usb`، baud لازم نیست |
| `usbtiny` | USBtinyISP / Adafruit | `-P usb` |
| `avrispmkII` | Atmel AVRISP mkII | `-P usb` |
| `atmelice_isp` | Atmel-ICE | `-P usb` |
| `stk500v2` | سازگار با STK500v2 | |

---

## ۱۲. روند کار معمول، از ابتدا تا انتها

1. تراشه و پروگرمر را **سیم‌کشی** کنید.
2. **اتصال را تست کنید:** `$AVRDUDE -v` و Signature را ببینید.
3. **فیوزها را بخوانید و ذخیره کنید:** `$AVRDUDE -U lfuse:r:-:h -U hfuse:r:-:h`
4. اگر برنامه‌ی قبلی مهم است، **پشتیبان بگیرید:** `-U flash:r:backup.hex:i`
5. در صورت نیاز **فیوزها را تنظیم کنید** (کلاک، JTAG، Brown-out).
6. **آپلود کنید:** `-U flash:w:program.hex:i`
7. **تأیید کنید** (avrdude بعد از نوشتن خودکار Verify می‌کند، مگر اینکه `-V` بدهید).

### گرفتن فایل `.hex` از Arduino IDE

*Sketch ← Export Compiled Binary.* از فایل `.hex` که در نامش «with_bootloader» نیست استفاده کنید، مگر اینکه واقعاً بوت‌لودر را هم بخواهید.

---

## ۱۳. جدول عیب‌یابی

| مشکل | علت محتمل | راه‌حل |
|---|---|---|
| `Permission denied` روی پورت | عضو گروه `dialout` نیستید | `sudo usermod -aG dialout $USER` و خروج/ورود دوباره |
| `No such file or directory` روی پورت | نام پورت عوض شده | `ls /dev/ttyACM* /dev/ttyUSB*` |
| `programmer is not responding` / `not in sync` | ArduinoISP آپلود نشده، پورت غلط، ریست خودکار، یا مشکل نسخه‌ی avrdude | دوباره ArduinoISP را آپلود کنید، پورت را چک کنید، خازن بگذارید، avrdude نسخه‌ی 1.6.3 را امتحان کنید |
| Signature برابر `0x000000` | تغذیه، سیم‌کشی، یا نبود کلاک | VCC/GND/AVCC و سیم‌ها را چک کنید، یک کریستال امتحان کنید |
| Signature برابر `0xffffff` | مشکل MISO یا RESET | آن سیم‌ها را چک کنید |
| `Yikes! Invalid device signature` | همان بالا، یا `-p` اشتباه | اتصال را درست کنید یا تراشه‌ی درست را انتخاب کنید |
| اول کار می‌کند ولی بعد از نوشتن فیوز خراب می‌شود | فیوز کلاک اشتباه | کریستال/منبع کلاک وصل کنید و فیوزها را برگردانید |
| عدم تطابق در Verify | اتصال ضعیف، کلاک کند | سیم‌های کوتاه‌تر، یا `-B 10` و بزرگ‌تر |
| برنامه‌ی Snap پورت سریال را نمی‌بیند | محدودیت‌های Snap | `sudo snap connect arduino:raw-usb` و `sudo snap connect arduino:serial-port` |

### تراشه‌هایی با کلاک کند

اگر تراشه‌ی مقصد با کلاک کند کار می‌کند (مثلاً ۱۲۸ کیلوهرتز)، کلاک ISP باید حداکثر یک‌چهارم کلاک تراشه باشد. avrdude را با `-B` کند کنید:

</div>

```bash
$AVRDUDE -B 32 -v     # SCK period 32 microseconds
```

<div dir="rtl">

---

## ۱۴. برگه‌ی تقلب

</div>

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

<div dir="rtl">

---

## ۱۵. منابع بیشتر

- راهنمای avrdude: <https://avrdudes.github.io/avrdude/>
- ماشین‌حساب فیوز AVR (عبارت "AVR fuse calculator" را جستجو کنید)
- دیتاشیت تراشه‌ی شما: بخش‌های *Memory Programming* و *Fuse Bits* مرجع اصلی معنی فیوزها هستند.

</div>