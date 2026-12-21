---
title: "💓 ضربان قلب سیلیکون: کلاک پردازنده به زبان ساده با ATmega"
date: 2026-12-21
excerpt: "چرا میکروکنترلر به کلاک نیاز دارد؟ گشتی دوستانه در فلیپ‌فلاپ‌ها، سیکل کلاک، زمان‌بندی و تنظیمات واقعی ATmega328P، از فیوز و پرِاسکیلر تا تایمر."
---

# 💓 ضربان قلب سیلیکون

### چرا میکروکنترلر شما به کلاک نیاز دارد؟ توضیح با ATmega

> 🎼 *پردازنده‌ی بدون کلاک مثل ارکستر بدون رهبر است: همه‌ی نوازنده‌ها می‌توانند بنوازند، اما هیچ‌کس نمی‌داند چه وقت.*

برد Arduino Uno شما یک کلاک **16 MHz** دارد. یعنی **16 میلیون تیک در هر ثانیه**، یا یک تیک در هر **62.5 نانوثانیه**. ⚡

در هر تیک چه اتفاقی می‌افتد؟ چرا تراشه نمی‌تواند «هر چه سریع‌تر» کار کند؟ بیایید ببینیم.

---

## 🧩 ۱. پردازنده انبوهی از کلید است

درون میکروکنترلر تعداد بسیار زیادی کلید کوچک (ترانزیستور) هست که با آن‌ها دو نوع مدار ساخته می‌شود:

| مدار | کارش چیست | حافظه دارد؟ |
|---|---|---|
| 🧮 **منطق ترکیبی** (گیت‌ها، جمع‌کننده‌ها) | جواب را از ورودی‌های فعلی حساب می‌کند | ❌ خیر |
| 🗄️ **منطق ترتیبی** (فلیپ‌فلاپ‌ها، رجیسترها) | مقدارها را نگه می‌دارد | ✅ بله |

پردازنده یک حلقه‌ی ساده را تکرار می‌کند:

1. 📖 آنچه را اکنون در حافظه دارد می‌خواند.
2. 🧮 حساب می‌کند بعدش چه باید باشد.
3. 💾 نتیجه را ذخیره می‌کند.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 140" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:480px" role="img" aria-label="حلقه‌ی پردازنده: رجیسترها به منطق داده می‌دهند و نتیجه در تیک کلاک ذخیره می‌شود" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="30" y="20" width="150" height="60" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="105" y="46" direction="rtl">رجیسترها</text>
<text x="105" y="66" direction="rtl">(حافظه)</text>
<rect x="300" y="20" width="150" height="60" rx="8" fill="#f59e0b" fill-opacity="0.15" stroke="#f59e0b" stroke-width="2"/>
<text x="375" y="46" direction="rtl">منطق</text>
<text x="375" y="66" direction="rtl">(محاسبه)</text>
<path d="M180 50H292" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M300 50l-10-5v10z"/>
<path d="M375 80V125H105V88" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M105 80l-5 10h10z"/>
<text x="240" y="115" direction="rtl">ذخیره در هر تیک ⏰</text>
</svg>

کلاک به یک سؤال جواب می‌دهد: **چه وقت ذخیره کردن امن است؟**

---

## 🐢 ۲. مشکل: برق آنی عمل نمی‌کند

هر گیت منطقی برای تغییر وضعیت کمی زمان لازم دارد. به آن **تأخیر انتشار** (Propagation Delay) می‌گویند.

جمع <code dir="ltr">0111 + 0001</code> را در نظر بگیرید. رقم نقلی (Carry) باید مثل دومینو 🁢🁢🁢 از بیتی به بیت دیگر برود. در یک جمع‌کننده‌ی ساده، خروجی ممکن است برای لحظه‌ای این‌طور شود:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 85" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:490px" role="img" aria-label="خروجی جمع‌کننده پیش از رسیدن به مقدار درست 1000 مقدارهای غلط نشان می‌دهد" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="10" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="55" y="36" font-family="monospace" font-size="18">0110</text>
<text x="55" y="72" direction="rtl">غلط</text>
<text x="118" y="35" font-size="18">→</text>
<rect x="135" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="180" y="36" font-family="monospace" font-size="18">0100</text>
<text x="180" y="72" direction="rtl">هنوز غلط</text>
<text x="243" y="35" font-size="18">→</text>
<rect x="260" y="10" width="90" height="40" rx="8" fill="#ef4444" fill-opacity="0.15" stroke="#ef4444" stroke-width="2"/>
<text x="305" y="36" font-family="monospace" font-size="18">0000</text>
<text x="305" y="72" direction="rtl">هنوز غلط</text>
<text x="368" y="35" font-size="18">→</text>
<rect x="385" y="10" width="90" height="40" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="430" y="36" font-family="monospace" font-size="18">1000</text>
<text x="430" y="72" direction="rtl">درست!</text>
</svg>

این مقدارهای غلط و زودگذر **گلیچ** (Glitch) نام دارند. باگ نیستند؛ بخشی عادی از رفتار مدارها هستند.

> 💡 **نکته‌ی کلیدی:** فقط وقتی می‌توان به جواب اعتماد کرد که مدار فرصت پایدار شدن داشته باشد.

اگر رجیسترها دائم مقدارها را ذخیره می‌کردند، ممکن بود یک گلیچ را ذخیره کنند. پس فقط در **یک لحظه‌ی دقیق** به ورودی نگاه می‌کنند: **لبه‌ی کلاک**.

---

## 🚪 ۳. فلیپ‌فلاپ: حافظه‌ای با یک در

یک **فلیپ‌فلاپ D** یک بیت را نگه می‌دارد. درست در لحظه‌ی بالا رفتن کلاک، از ورودی خود (**D**) یک «عکس» 📸 می‌گیرد و آن را تا لبه‌ی بالارونده‌ی بعدی روی خروجی (**Q**) نشان می‌دهد.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 190" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:460px" role="img" aria-label="نمودار زمانی: Q در هر لبه‌ی بالارونده مقدار D را می‌گیرد" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M100 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M220 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M340 10V160" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<text x="25" y="40">CLK</text>
<text x="25" y="90">D</text>
<text x="25" y="140">Q</text>
<path d="M60 45H100V20H160V45H220V20H280V45H340V20H400V45H440" fill="none" stroke="#3b82f6" stroke-width="2"/>
<path d="M60 70H270V95H440" fill="none" stroke="#f59e0b" stroke-width="2"/>
<path d="M60 145H100V120H340V145H440" fill="none" stroke="#22c55e" stroke-width="2"/>
<text x="100" y="180" direction="rtl">ذخیره‌ی 1</text>
<text x="220" y="180" direction="rtl">ذخیره‌ی 1</text>
<text x="340" y="180" direction="rtl">ذخیره‌ی 0</text>
</svg>

درون آن دو لَچ (Latch) کوچک هست که مثل **اتاقک هوابند** 🚀 با دو در کار می‌کنند؛ درهایی که هیچ‌وقت هم‌زمان باز نیستند:

- 🔽 **کلاک پایین:** در اول باز است. داده‌ی جدید وارد لَچ اول می‌شود، اما خروجی تغییر نمی‌کند.
- 🔼 **کلاک بالا:** در اول بسته و در دوم باز می‌شود. مقدار گرفته‌شده به خروجی می‌رود.

هشت فلیپ‌فلاپ کنار هم یک رجیستر ۸ بیتی می‌سازند، مثل رجیسترهای ATmega شما.

### 🔢 کلاک و داده در کنار هم

در یک برد 5 ولتی، ولتاژ بالا (نزدیک 5 ولت) یعنی **1** و ولتاژ پایین (نزدیک 0 ولت) یعنی **0**. در این شکل، داده در لبه‌های پایین‌رونده عوض می‌شود تا هنگام خوانده شدن در هر لبه‌ی بالارونده پایدار باشد.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 175" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:480px" role="img" aria-label="خط داده با بیت‌های 10110010 که در هر لبه‌ی بالارونده خوانده می‌شود" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M95 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M145 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M195 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M245 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M295 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M345 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M395 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M445 20V145" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<text x="30" y="50" direction="rtl">کلاک</text>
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

## ⏱️ ۴. قانون‌های زمان‌بندی

اگر سوژه تکان بخورد، عکس فلیپ‌فلاپ تار می‌شود. پس دو قانون داریم:

- 🛑 **زمان آماده‌سازی (Setup time):** ورودی باید کمی **پیش از** لبه پایدار باشد.
- ✋ **زمان نگهداری (Hold time):** ورودی باید کمی **پس از** لبه هم پایدار بماند.

تغییر خروجی پس از لبه نیز کمی طول می‌کشد (**تأخیر کلاک تا خروجی**).

و این ما را به قانون طلایی می‌رساند:

> 🏆 **یک دوره‌ی کلاک باید آن‌قدر طولانی باشد که داده از یک فلیپ‌فلاپ خارج شود، از کندترین مسیر منطقی بگذرد و در فلیپ‌فلاپ بعدی آماده باشد.**

به این کندترین مسیر **مسیر بحرانی** (Critical Path) می‌گویند. مثل کندترین کوهنورد گروه 🥾، سرعت همه را تعیین می‌کند.

به همین دلیل اورکلاک حدی دارد. اگر تیک زودتر از موعد برسد، تراشه مقداری را ذخیره می‌کند که هنوز آماده نیست. 💥

---

## 🔄 ۵. سیکل کلاک چیست؟

**سیکل** فاصله‌ی زمانی یک لبه‌ی بالارونده تا لبه‌ی بالارونده‌ی بعدی است.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 150" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:470px" role="img" aria-label="اجزای سیگنال کلاک: دوره، سطح بالا و پایین، لبه‌ها" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<path d="M60 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M180 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M300 20V120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>
<path d="M20 100H60V50H120V100H180V50H240V100H300V50H360V100H420V50H450" fill="none" stroke="#3b82f6" stroke-width="2"/>
<path d="M64 25H176M70 20L64 25L70 30M170 20L176 25L170 30" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="120" y="17" direction="rtl">یک سیکل (تناوب)</text>
<text x="210" y="42" fill="#22c55e" direction="rtl">بالا (1)</text>
<text x="270" y="118" fill="#ef4444" direction="rtl">پایین (0)</text>
<text x="60" y="140" fill="#22c55e" direction="rtl">↑ لبه‌ی بالارونده</text>
<text x="360" y="140" fill="#ef4444" direction="rtl">↓ لبه‌ی پایین‌رونده</text>
</svg>

طول هر سیکل برابر است با **۱ ÷ فرکانس**:

| کلاک | طول یک سیکل |
|---|---|
| 1 MHz | 1000 ns |
| 8 MHz | 125 ns |
| 16 MHz | 62.5 ns |
| 20 MHz | 50 ns |

---

## 🏃 ۶. سیکل‌ها و دستورها در ATmega

هزینه‌ی همه‌ی دستورها یکسان نیست. چند نمونه از ATmega328P:

| دستور | کارش چیست | سیکل |
|---|---|---|
| `ADD`، `MOV`، `LDI` | جمع، کپی، بارگذاری عدد | 1 |
| `MUL` | ضرب | 2 |
| `LD`، `ST` | خواندن یا نوشتن حافظه‌ی داده | معمولاً 2 |
| `SBI`، `CBI` | یک یا صفر کردن یک بیت I/O | 2 |
| `BREQ`، `BRNE` | پرش شرطی | 1 (بدون پرش) یا 2 (با پرش) |
| `RJMP` | پرش کوتاه | 2 |
| `CALL`، `RET` | فراخوانی تابع، بازگشت | 4 |

### 🏭 خط لوله‌ی دو مرحله‌ای

هسته‌ی AVR دو کار را هم‌زمان انجام می‌دهد: وقتی یک دستور را **اجرا** می‌کند، دستور بعدی را **واکشی** (Fetch) می‌کند.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 170" width="100%" style="direction:ltr;display:block;margin:0 auto;max-width:490px" role="img" aria-label="خط لوله‌ی دو مرحله‌ای: هر دستور هنگام اجرای دستور قبلی واکشی می‌شود" direction="ltr" font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<text x="175" y="20" direction="rtl">سیکل 1</text>
<text x="265" y="20" direction="rtl">سیکل 2</text>
<text x="355" y="20" direction="rtl">سیکل 3</text>
<text x="445" y="20" direction="rtl">سیکل 4</text>
<text x="65" y="55" direction="rtl">دستور 1</text>
<rect x="135" y="32" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="175" y="55" direction="rtl">واکشی</text>
<rect x="225" y="32" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="265" y="55" direction="rtl">اجرا</text>
<text x="65" y="100" direction="rtl">دستور 2</text>
<rect x="225" y="77" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="265" y="100" direction="rtl">واکشی</text>
<rect x="315" y="77" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="355" y="100" direction="rtl">اجرا</text>
<text x="65" y="145" direction="rtl">دستور 3</text>
<rect x="315" y="122" width="80" height="36" rx="8" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="2"/>
<text x="355" y="145" direction="rtl">واکشی</text>
<rect x="405" y="122" width="80" height="36" rx="8" fill="#22c55e" fill-opacity="0.15" stroke="#22c55e" stroke-width="2"/>
<text x="445" y="145" direction="rtl">اجرا</text>
</svg>

مثل یک خط تولید کوچک است. به همین دلیل بسیاری از دستورها با آهنگ یک دستور در هر سیکل تمام می‌شوند. وقتی برنامه پرش می‌کند، دستورِ از پیش واکشی‌شده دور ریخته می‌شود؛ این یکی از دلایل گران‌تر بودن پرش‌هاست. 🗑️

### 📊 CPI و IPC

- **CPI** یعنی میانگین **سیکل به ازای هر دستور**.
- **IPC** یعنی میانگین **دستور به ازای هر سیکل** (برابر با <code dir="ltr">1 ÷ CPI</code>).

> ⏳ **زمان اجرا = تعداد دستورها × CPI × طول یک سیکل**

مقدار IPC در ATmega بسته به کد شما کمی **کمتر از 1** است. پردازنده‌های بزرگ رومیزی با انجام موازی کارها می‌توانند چند دستور را در هر سیکل تمام کنند. پس **مگاهرتز به‌تنهایی سرعت تراشه را نشان نمی‌دهد.**

### 🔬 حسابش را امتحان کنید

<div dir="ltr">

```asm
loop:
    sbi  PINB, 5    ; toggle pin PB5     (2 cycles)
    rjmp loop       ; go back            (2 cycles)
```

</div>

وضعیت پایه هر 4 سیکل یک بار برعکس می‌شود؛ در 16 MHz یعنی هر **250 ns**. دو بار برعکس شدن یک موج کامل می‌سازد، پس یک **موج مربعی 2 MHz** داریم. 🎯 می‌توانید آن را دقیق پیش‌بینی کنید و این یکی از نقاط قوت بزرگ میکروکنترلرهاست.

(در برد Uno، پایه‌ی PB5 همان پین دیجیتال 13 است. ابتدا باید آن را خروجی تنظیم کنید.)

---

## 🕰️ ۷. کلاک ATmega از کجا می‌آید؟

در ATmega328P می‌توانید منبع کلاک را انتخاب کنید:

| منبع | مناسب برای | به خاطر داشته باشید |
|---|---|---|
| 🏠 **RC داخلی، 8 MHz** | ارزان، بدون قطعه‌ی اضافه | دقت کمتر (با کالیبراسیون کارخانه حدود 10 درصد خطا) |
| 💎 **کریستال خارجی** | UART، مبدل‌های USB، زمان‌بندی دقیق | قطعه‌ی اضافه و دو پایه می‌خواهد |
| 🪨 **رزوناتور سرامیکی** | انتخابی میانه | دقتش از کریستال کمتر است |
| 🐌 **نوسان‌ساز داخلی 128 kHz** | کارهای بسیار کند و کم‌مصرف | دقیق نیست |
| 🔌 **سیگنال کلاک خارجی** | کلاک مشترک با سخت‌افزارهای دیگر | برای کار تراشه باید سیگنال وصل باشد |

📦 **تنظیم کارخانه:** تراشه‌ی نو از نوسان‌ساز داخلی 8 MHz با تقسیم بر 8 استفاده می‌کند، پس با **1 MHz** کار می‌کند.

🔧 **فیوزبیت‌ها** منبع کلاک را تعیین می‌کنند. ⚠️ آن‌ها را دو بار بررسی کنید! اگر کلاک خارجی را انتخاب کنید ولی سیگنالی وصل نباشد، تراشه تا زمان اتصال سیگنال از کار افتاده به نظر می‌رسد.

⚡ **ولتاژ مهم است.** بیشترین سرعت تقریباً **4 MHz در 1.8 ولت**، **10 MHz در 2.7 ولت** و **20 MHz در 4.5 ولت** است. ولتاژ کمتر باعث می‌شود ترانزیستورها کندتر تغییر وضعیت دهند.

---

## 🎚️ ۸. تغییر سرعت: پرِاسکیلر

**پرِاسکیلر کلاک سیستم** (تقسیم‌کننده) کلاک را بر 1، 2، 4 و همین‌طور تا 256 تقسیم می‌کند، حتی هنگام اجرای برنامه.

<div dir="ltr">

```c
#include <avr/power.h>

clock_prescale_set(clock_div_2);   // 16 MHz becomes 8 MHz
```

</div>

🔋 کلاک کندتر توان کمتری مصرف می‌کند. **حالت‌های خواب** (Sleep modes) با متوقف کردن بخش‌هایی از سیستم کلاک، حتی بیشتر صرفه‌جویی می‌کنند.

⚠️ توابعی مانند `_delay_ms()` به مقدار `F_CPU` که به کامپایلر داده‌اید وابسته‌اند. اگر کلاک واقعی فرق داشته باشد، تأخیرها اشتباه می‌شوند. تغییر پرِاسکیلر در زمان اجرا مقدار `F_CPU` را به‌روز نمی‌کند.

---

## ⏲️ ۹. تایمرها: به کار گرفتن ضربان قلب

**تایمر** یک شمارنده‌ی سخت‌افزاری است که با کلاک (یا منبعی دیگر) می‌شمارد. وقتی برنامه مشغول کارهای دیگر است، تایمر به شمارش ادامه می‌دهد. 🙌

می‌خواهید در 16 MHz کاری **هر یک ثانیه یک بار** انجام شود؟

1. کلاک را بر 256 تقسیم کنید: نتیجه **62,500 تیک در ثانیه** است.
2. کاری کنید Timer1 از **0 تا 62,499** بشمارد (یعنی 62,500 تیک).

<div dir="ltr">

```c
TCCR1A = 0;
TCCR1B = (1 << WGM12) | (1 << CS12);  // CTC mode, divide by 256
OCR1A  = 62499;                       // top value
TIMSK1 = (1 << OCIE1A);               // enable compare interrupt
// then call sei() and write ISR(TIMER1_COMPA_vect)
```

</div>

سایر واحدهای جانبی هم به سرعت کلاک مناسب نیاز دارند. **UART** برای رسیدن به نرخ باود درست به کلاک دقیق نیاز دارد و **ADC** برای دقت کامل بهتر است با کلاک **50 تا 200 kHz** کار کند.

---

## 🎲 ۱۰. وقتی دنیای بیرون از کلاک شما پیروی نمی‌کند

فشردن دکمه ممکن است در **هر** لحظه‌ای رخ دهد، حتی درست روی لبه‌ی کلاک. این کار قانون‌های Setup و Hold را نقض می‌کند و فلیپ‌فلاپ ممکن است **نیمه‌پایدار** (Metastable) شود: برای مدت کوتاهی بین 0 و 1 گیر می‌کند، مثل سکه‌ای که روی لبه‌اش می‌چرخد 🪙.

راه‌حل، **همگام‌ساز** (Synchronizer) است که پیش از استفاده‌ی پردازنده به مقدار فرصت پایدار شدن می‌دهد. پایه‌های ورودی ATmega یک همگام‌ساز داخلی دارند. احتمال خطا را بسیار ناچیز می‌کند و حدود 0.5 تا 1.5 سیکل تأخیر می‌افزاید.

🔘 این کار **لرزش کلید** (Bounce) را برطرف **نمی‌کند**. آن یک مشکل مکانیکی است و همچنان به دی‌بانس نیاز دارید.

---

## 🤔 ۱۱. آیا کلاک واقعاً لازم است؟

اگر دقیق بگوییم، **نه**. پردازنده‌های **ناهمگام** (Asynchronous)، مانند تراشه‌های تحقیقاتی **AMULET** بر پایه‌ی ARM، کلاک سراسری ندارند. بخش‌هایشان با سیگنال‌های «آماده‌ام» و «دریافت شد» 🤝 هماهنگ می‌شوند.

این روش می‌تواند مصرف توان را کم کند، اما طراحی و آزمودن چنین تراشه‌هایی سخت‌تر است. به همین دلیل طراحی‌های کلاک‌دار بسیار رایج‌ترند.

---

## ✅ جمع‌بندی

| مفهوم | در یک جمله |
|---|---|
| ⏰ کلاک | سیگنالی مشترک که می‌گوید «حالا» |
| 🚪 فلیپ‌فلاپ | یک بیت را در لبه‌ی کلاک ذخیره می‌کند |
| 🐢 تأخیر انتشار | منطق برای تولید جواب درست زمان می‌خواهد |
| 🥾 مسیر بحرانی | کندترین مسیر، سرعت را محدود می‌کند |
| 🔄 سیکل | فاصله‌ی دو لبه‌ی بالارونده‌ی پیاپی |
| 📊 CPI | میانگین تعداد سیکل لازم برای هر دستور |
| 🎚️ پرِاسکیلر | کلاک را متناسب با کار و برای صرفه‌جویی تقسیم می‌کند |

> 💓 **کلاک منبع انرژی تراشه نیست؛ چیزی است که آن را هماهنگ نگه می‌دارد:** منطق بین تیک‌ها فکر می‌کند و فلیپ‌فلاپ‌ها در هر تیک به خاطر می‌سپارند.
