---
title: راهنمای کامل سیستم‌های اعدادی، نمایش اعداد صحیح و اعشاری، و حساب بیتی
date: 2026-11-21
excerpt: سیستم‌های اعدادی، حساب دودویی، متمم دو، سرریز و رقم نقلی خروجی، اعداد ممیز شناور
---

# نحوه نمایش و پردازش اعداد در کامپیوتر

### راهنمای کامل سیستم‌های اعدادی، نمایش اعداد صحیح و اعشاری، و حساب در سطح بیت

---

## 1. مقدمه: دو دسته اصلی اطلاعات

هر چیزی که کامپیوتر ذخیره می‌کند در یکی از دو دسته کلی زیر قرار می‌گیرد:

| دسته | مثال‌ها | نحوه ذخیره‌سازی |
|---|---|---|
| **اطلاعات کاراکتری (حرفی)** | <code dir="ltr">A B ... Z</code>، <code dir="ltr">$ # @ !</code> | به‌صورت عدد کدگذاری می‌شوند (<span dir="ltr">ASCII</span> و <span dir="ltr">Unicode</span>) |
| **اطلاعات عددی** | <code dir="ltr">42</code>، <code dir="ltr">-7</code>، <code dir="ltr">3.14</code> | مستقیماً به‌صورت دودویی ذخیره می‌شوند |

اطلاعات عددی خود به دو خانواده تقسیم می‌شود:

- **اعداد صحیح** — اعداد کامل، مثبت یا منفی (<code dir="ltr">0</code>، <code dir="ltr">17</code>، <code dir="ltr">-203</code>)
- **اعداد اعشاری (ممیز شناور)** — اعدادی با بخش کسری (<code dir="ltr">3.14</code>، <code dir="ltr">-0.001</code>، <code dir="ltr">6.02 × 10²³</code>)

از آنجا که سخت‌افزار دیجیتال تنها دو حالت پایدار دارد (خاموش/روشن، ولتاژ پایین/بالا)، **کامپیوترها برای تمام نمایش‌های داخلی از مبنای 2 (دودویی) استفاده می‌کنند**. این مقاله توضیح می‌دهد که این نمایش چگونه کار می‌کند و محاسبات در واقع چگونه روی بیت‌ها انجام می‌شود.

---

## 2. سیستم‌های اعدادی (مبناها)

### 2.1 نمایش موقعیتی در مبنای 10

در ریاضیات روزمره، هر عدد با **وزن‌های موقعیتی** که توان‌هایی از 10 هستند تفسیر می‌شود:

<div dir="ltr" align="left">

$$
N = (a_{n-1}a_{n-2}\dots a_1a_0)_{10}
= a_{n-1} \times 10^{n-1} + \dots + a_2 \times 10^2 + a_1 \times 10^1 + a_0 \times 10^0
$$

</div>

**مثال:**

<div dir="ltr" align="left">

$$
(3482)_{10} = 3\times10^3 + 4\times10^2 + 8\times10^1 + 2\times10^0
$$

</div>

مبنای 10 به **10 رقم** نیاز دارد: از <code dir="ltr">0</code> تا <code dir="ltr">9</code>.

### 2.2 مبنای عمومی *b*

همین ایده موقعیتی برای هر مبنای *b* کار می‌کند:

<div dir="ltr" align="left">

$$
N = (a_{n-1}\dots a_1a_0)_b
= a_{n-1} \times b^{n-1} + \dots + a_1 \times b^1 + a_0 \times b^0
$$

</div>

در مبنای *b* دقیقاً به **b رقم** نیاز دارید: از <code dir="ltr">0</code> تا <code dir="ltr">b − 1</code>.

**مثال — مبنای 6:** ارقام مجاز <code dir="ltr">0 1 2 3 4 5</code> هستند.

- <code dir="ltr">(341)₆</code> معتبر است ✅
- <code dir="ltr">(592)₆</code> نامعتبر است ❌ (رقم 9 در مبنای 6 وجود ندارد)

### 2.3 مبناهای رایج در یک نگاه

| مبنا | نام | ارقام استفاده‌شده | کاربرد معمول |
|---|---|---|---|
| 2 | دودویی (<span dir="ltr">Binary</span>) | <code dir="ltr">0 1</code> | سخت‌افزار، تمام ذخیره‌سازی داخلی |
| 8 | هشت‌هشتی (<span dir="ltr">Octal</span>) | <code dir="ltr">0–7</code> | نمای فشرده دودویی |
| 10 | ده‌دهی (<span dir="ltr">Decimal</span>) | <code dir="ltr">0–9</code> | حساب انسانی |
| 16 | شانزده‌شانزدهی (<span dir="ltr">Hex</span>) | <code dir="ltr">0–9 A–F</code> | آدرس‌های حافظه، رنگ‌ها، اشکال‌زدایی |

---

## 3. تبدیل بین مبناها

سه تکنیک اساسی وجود دارد. تکنیکی را انتخاب کنید که با رابطه بین مبنای مبدأ و مقصد سازگار است.

### 3.1 از مبنای *b* به مبنای 10: بسط با وزن‌های موقعیتی

هر رقم را در وزن موقعیتی‌اش ضرب کنید و حاصل را جمع کنید. جمله‌ها را **از بالاترین توان به پایین‌ترین توان** بنویسید: رقم چپ‌ترین موقعیت با بزرگ‌ترین توان شروع می‌شود و رقم راست‌ترین موقعیت با توان 0 تمام می‌شود. برای مثال <code dir="ltr">(134)₅ = 1×5^2 + 3×5^1 + 4×5^0 = 25 + 15 + 4 = 44</code>.

**مثال:** تبدیل <code dir="ltr">(4205)₆</code> به ده‌دهی:

<div dir="ltr" align="left">

$$
(4205)_6 = 4\times6^3 + 2\times6^2 + 0\times6^1 + 5\times6^0
= 864 + 72 + 0 + 5 = (941)_{10}
$$

</div>

**مثال:** تبدیل <code dir="ltr">(11001001)₂</code> به ده‌دهی:

<div dir="ltr" align="left">

$$
\begin{aligned}
(11001001)_2 &= 1\cdot2^7 + 1\cdot2^6 + 0\cdot2^5 + 0\cdot2^4 + 1\cdot2^3 + 0\cdot2^2 + 0\cdot2^1 + 1\cdot2^0 \\
&= 128 + 64 + 0 + 0 + 8 + 0 + 0 + 1 = (201)_{10}
\end{aligned}
$$

</div>

### 3.2 از مبنای 10 به مبنای *b*: تقسیم‌های متوالی

عدد را به‌طور مکرر بر *b* تقسیم کنید و هر بار باقی‌مانده را ثبت کنید. **باقی‌مانده‌ها را از پایین به بالا بخوانید.**

**مثال:** تبدیل <code dir="ltr">(941)₁₀</code> به مبنای 6:

<pre dir="ltr" align="left"><code>941 ÷ 6 = 156  remainder 5
156 ÷ 6 =  26  remainder 0
 26 ÷ 6 =   4  remainder 2
  4 ÷ 6 =   0  remainder 4</code></pre>

باقی‌مانده‌ها از پایین به بالا <code dir="ltr">4 2 0 5</code> هستند؛ بنابراین **<span dir="ltr">(941)₁₀ = (4205)₆</span>** ✅

**مثال:** تبدیل <code dir="ltr">(486)₁₀</code> به دودویی:

<pre dir="ltr" align="left"><code>486 ÷ 2 = 243  remainder 0
243 ÷ 2 = 121  remainder 1
121 ÷ 2 =  60  remainder 1
 60 ÷ 2 =  30  remainder 0
 30 ÷ 2 =  15  remainder 0
 15 ÷ 2 =   7  remainder 1
  7 ÷ 2 =   3  remainder 1
  3 ÷ 2 =   1  remainder 1
  1 ÷ 2 =   0  remainder 1</code></pre>

خواندن از پایین به بالا: **<span dir="ltr">(486)₁₀ = (111100110)₂</span>** ✅

> 🔑 **ایده کلیدی:** تقسیم بر *b* ابتدا کم‌ارزش‌ترین رقم را جدا می‌کند. به همین دلیل پاسخ به‌صورت معکوس خوانده می‌شود.

### 3.3 مبناهایی که یکی توانی از دیگری است: گروه‌بندی یا بسط ارقام

این سریع‌ترین میان‌بر است. اگر یک مبنا توانی از مبنای دیگر باشد، یعنی <span dir="ltr">B = b<sup>k</sup></span>، آنگاه:

- **یک رقم در مبنای B معادل k رقم در مبنای b است.**
- **رفتن به مبنای بزرگ‌تر:** هر *k* رقم را گروه کنید تا یک رقم بسازد.
- **رفتن به مبنای کوچک‌تر:** هر رقم را به *k* رقم بسط دهید.

| تبدیل | k | گروه‌بندی |
|---|---|---|
| دودویی ↔ هشت‌هشتی | 3 | 3 بیت = 1 رقم هشت‌هشتی |
| دودویی ↔ شانزده‌شانزدهی | 4 | 4 بیت = 1 رقم هگزا |

**دودویی به هشت‌هشتی** (گروه‌بندی 3 بیتی از سمت راست، پر کردن سمت چپ با صفر):

<pre dir="ltr" align="left"><code>(10 101 110)₂  →  010 | 101 | 110  →  2 5 6  →  (256)₈</code></pre>

**هشت‌هشتی به دودویی** (بسط هر رقم به 3 بیت):

<pre dir="ltr" align="left"><code>(2 7 1)₈  →  010 111 001  →  (010111001)₂</code></pre>

**دودویی به شانزده‌شانزدهی** (گروه‌بندی 4 بیتی از سمت راست):

<pre dir="ltr" align="left"><code>(110 1011 1001)₂  →  0110 | 1011 | 1001  →  6 B 9  →  (6B9)₁₆</code></pre>

**شانزده‌شانزدهی به دودویی** (بسط هر رقم به 4 بیت):

<pre dir="ltr" align="left"><code>(A 3 E)₁₆  →  1010 0011 1110  →  (101000111110)₂</code></pre>

> 💡 **چرا هگزا محبوب است:** یک بایت 8 بیتی دقیقاً 2 رقم هگزا می‌شود و یک کلمه 16 بیتی دقیقاً 4 رقم. هگزا فشرده، خوانا و به‌سادگی قابل تبدیل به دودویی است.

### 3.4 مبناهای غیرمرتبط: عبور از مبنای 10

اگر دو مبنا توانی از یکدیگر نباشند (مثلاً مبنای 6 و مبنای 8)، ابتدا عدد را به مبنای 10 ببرید و سپس از مبنای 10 به مبنای مقصد تبدیل کنید.

**مثال:** تبدیل <code dir="ltr">(341)₆</code> به مبنای 8.

1. به ده‌دهی: <code dir="ltr">3×6^2 + 4×6^1 + 1×6^0 = 108 + 24 + 1 = 133</code>
2. تقسیم‌های متوالی بر 8 (باقی‌مانده‌ها را از پایین به بالا بخوانید):

<pre dir="ltr" align="left"><code>133 ÷ 8 = 16  remainder 5
 16 ÷ 8 =  2  remainder 0
  2 ÷ 8 =  0  remainder 2</code></pre>

**نتیجه: <span dir="ltr">(341)₆ = (205)₈</span>** ✅

### 3.5 تبدیل بخش کسری (لازم برای اعداد ممیز شناور)

**بخش کسری از مبنای 10 به دودویی:** کسر را مکرراً در 2 ضرب کنید؛ هر بار بخش صحیح حاصل‌ضرب یک بیت است و باقی کسر ادامه می‌یابد. بیت‌ها را **از بالا به پایین** بخوانید.

**مثال:** <code dir="ltr">0.625</code> به دودویی:

<pre dir="ltr" align="left"><code>0.625 × 2 = 1.25  →  bit 1   (continue with 0.25)
0.25  × 2 = 0.5   →  bit 0
0.5   × 2 = 1.0   →  bit 1   (fraction = 0, stop)

0.625 = (0.101)₂</code></pre>

**بخش کسری از دودویی به ده‌دهی:** وزن‌ها توان‌های منفی 2 هستند:

<div dir="ltr" align="left">

$$
(0.101)_2 = 1\times2^{-1} + 0\times2^{-2} + 1\times2^{-3} = 0.5 + 0.125 = 0.625
$$

</div>

بنابراین <code dir="ltr">6.5 = (110.1)₂</code> است: بخش صحیح <code dir="ltr">6 = 110</code> و بخش کسری <code dir="ltr">0.5 = 0.1</code>.

> ⚠️ **همه کسرها پایان‌پذیر نیستند.** <code dir="ltr">0.1</code> در دودویی متناوب است: <code dir="ltr">0.0001100110011…</code> (الگوی <code dir="ltr">0011</code> تکرار می‌شود). به همین دلیل <code dir="ltr">0.1</code> هرگز دقیقاً در یک ممیز شناور ذخیره نمی‌شود (بخش 8.4 را ببینید).

---

## 4. نمایش اعداد صحیح در بیت‌ها

### 4.1 اعداد صحیح بدون علامت

با **n بیت**، یک عدد صحیح بدون علامت می‌تواند مقادیر زیر را نمایش دهد:

<div dir="ltr" align="left">

$$
\boxed{\text{range} = 0 \text{ to } 2^n - 1}
$$

</div>

| بیت | بازه | کاربرد معمول |
|---|---|---|
| 8 | <code dir="ltr">0 … 255</code> | بایت، شمارنده‌های کوچک |
| 16 | <code dir="ltr">0 … 65,535</code> | <code dir="ltr">unsigned short</code> |
| 32 | <code dir="ltr">0 … 4,294,967,295</code> | <code dir="ltr">unsigned int</code> |
| 64 | <code dir="ltr">0 … 1.8 × 10¹⁹</code> | <code dir="ltr">unsigned long long</code> |

**مثال:** 1 بایت = 8 بیت، پس بیشترین مقدار <code dir="ltr">2⁸ − 1 = 255</code> است.

اما اعداد بدون علامت نمی‌توانند مقادیر منفی را نمایش دهند. برای مدیریت اعداد منفی، سه طرح توسعه یافت.

### 4.2 روش علامت-قدر مطلق (Sign-Magnitude)

- **پرارزش‌ترین بیت (MSB، چپ‌ترین بیت) بیت علامت است:** <code dir="ltr">0</code> یعنی مثبت و <code dir="ltr">1</code> یعنی منفی.
- *n − 1* بیت باقی‌مانده، قدر مطلق را نگه می‌دارند.

**مثال 8 بیتی:**

<pre dir="ltr" align="left"><code>0 1010011  =  +83
1 1010011  =  −83</code></pre>

**بازه با 8 بیت:** <span dir="ltr">−127 … +127</span>

**مشکلات:**

1. **دو صفر دارد:** <code dir="ltr">00000000</code> (‏+0) و <code dir="ltr">10000000</code> (‏−0) هر دو وجود دارند.
2. **جمع و تفریق به مدارهای جداگانه نیاز دارند** (علامت‌ها باید جداگانه بررسی شوند).

### 4.3 متمم یک (One's Complement)

- اعداد مثبت به‌صورت معمولی ذخیره می‌شوند.
- برای ذخیره یک عدد منفی: قدر مطلق را بنویسید، سپس **تمام بیت‌ها را معکوس کنید** (<code dir="ltr">0→1</code> و <code dir="ltr">1→0</code>).

**مثال: نمایش −83 در 8 بیت**

<pre dir="ltr" align="left"><code>+83  =  01010011
flip →  10101100  =  −83</code></pre>

**بازه با 8 بیت:** <span dir="ltr">−127 … +127</span> (بیت علامت اعداد مثبت همیشه <code dir="ltr">0</code> است).

**مشکلات:**

1. **باز هم دو صفر دارد:** <code dir="ltr">00000000</code> (‏+0) و <code dir="ltr">11111111</code> (‏−0).
2. جمع با یک مدار انجام می‌شود، اما **رقم نقلی خروجی باید دوباره به کم‌ارزش‌ترین بیت اضافه شود** (*end-around carry*):

<pre dir="ltr" align="left"><code>  00000101   (+5)
+ 11111100   (−3)
----------
1 00000001   → carry-out = 1
  00000001 + 1 (end-around carry) = 00000010 = +2 ✓</code></pre>

### 4.4 متمم دو (Two's Complement) ⭐ (استاندارد امروز)

- اعداد مثبت به‌صورت معمولی ذخیره می‌شوند.
- برای ذخیره یک عدد منفی: **متمم یک آن را بگیرید، سپس 1 را اضافه کنید.**

**کدگذاری −90 در 8 بیت:**

<pre dir="ltr" align="left"><code>  +90  =  01011010
  flip →  10100101   (one's complement)
  + 1  →  10100110   (two's complement)  =  −90</code></pre>

**نگاه وزنی (روش دوم برای خواندن):** در متمم دو، وزن بیت علامت برابر <span dir="ltr">−2<sup>n−1</sup></span> است و بقیه بیت‌ها وزن‌های عادی دارند:

<div dir="ltr" align="left">

$$
(10100110)_2 = -1\times2^7 + 0 + 1\times2^5 + 0 + 0 + 1\times2^2 + 1\times2^1 + 0 = -128 + 32 + 4 + 2 = -90
$$

</div>

**بازه با n بیت:**

<div dir="ltr" align="left">

$$
\boxed{-2^{n-1} \text{ to } 2^{n-1} - 1}
$$

</div>

| بیت | بازه علامت‌دار (متمم دو) |
|---|---|
| 8 | <code dir="ltr">−128 … +127</code> |
| 16 | <code dir="ltr">−32,768 … +32,767</code> |
| 32 | <code dir="ltr">−2,147,483,648 … +2,147,483,647</code> |
| 64 | <code dir="ltr">−2⁶³ … +2⁶³−1</code> |

> ⚠️ **بازه نامتقارن است:** <code dir="ltr">−128</code> قرینه مثبت ندارد (<code dir="ltr">+128</code> در 8 بیت نمی‌گنجد). در نتیجه قرینه کردن کوچک‌ترین مقدار، سرریز می‌کند: متمم دو <code dir="ltr">10000000</code> دوباره <code dir="ltr">10000000</code> است.

**چرا متمم دو برنده است:**

1. **تنها یک صفر دارد** (<code dir="ltr">00000000</code>).
2. **تفریق به جمع تبدیل می‌شود:** <span dir="ltr">$a - b = a + (-b)$</span>؛ بنابراین یک مدار جمع‌کننده هم جمع را انجام می‌دهد و هم تفریق را.
3. **همان جمع‌کننده برای اعداد بدون علامت و علامت‌دار کار می‌کند**؛ فقط تفسیر نتیجه فرق دارد (بخش 9 را ببینید).

**رمزگشایی متمم دو:**

| بیت علامت (MSB) | معنا | رویه |
|---|---|---|
| <code dir="ltr">0</code> | مثبت | بیت‌ها را مثل دودویی معمولی بخوانید |
| <code dir="ltr">1</code> | منفی | تمام بیت‌ها را معکوس کنید و 1 اضافه کنید تا قدر مطلق به دست آید؛ سپس علامت منفی بگذارید |

**مثال:** رمزگشایی <code dir="ltr">10100110</code> (8 بیتی):

<pre dir="ltr" align="left"><code>flip → 01011001
+1   → 01011010 = 90
⇒ value = −90</code></pre>

**گسترش علامت (Sign Extension):** برای تبدیل یک عدد علامت‌دار به تعداد بیت بیشتر، **بیت علامت را در سمت چپ تکرار کنید**؛ مقدار تغییر نمی‌کند:

<pre dir="ltr" align="left"><code>+5  (4-bit) 0101      →  (8-bit) 0000 0101
−3  (4-bit) 1101      →  (8-bit) 1111 1101</code></pre>

نمونه‌های تفریق با متمم دو در بخش 6.2 آمده است.

---

## 5. رقم نقلی، رقم نقلی خروجی و سرریز

این سه اصطلاح اغلب با هم اشتباه گرفته می‌شوند. به هم مرتبط‌اند اما **یکسان نیستند**.

| اصطلاح | معنا |
|---|---|
| **رقم نقلی (Carry)** | یک <code dir="ltr">1</code> که در حین جمع از یک ستون به ستون بالاتر منتقل می‌شود. |
| **رقم نقلی خروجی (Carry-out)** | رقمی که از **پرارزش‌ترین بیت** کلمه بیرون می‌زند. |
| **سرریز (Overflow)** | نتیجه ریاضی واقعی در بیت‌های موجود نمی‌گنجد؛ یعنی مقدار ذخیره‌شده نادرست است. |

**تمایز مهم:** برای اعداد **بدون علامت**، رقم نقلی خروجی همان نشانه سرریز است. اما برای اعداد **علامت‌دار** این دو یکسان نیستند: جمع می‌تواند رقم نقلی خروجی تولید کند در حالی که نتیجه کاملاً درست است، و برعکس، سرریز می‌تواند **بدون** رقم نقلی خروجی رخ دهد. جزئیات و قاعده دقیق تشخیص در بخش 9 آمده است.

### 5.1 سرریز بدون علامت: نتیجه = مجموع mod 2ⁿ

برای اعداد صحیح **n بیتی بدون علامت**:

<div dir="ltr" align="left">

$$
\text{range} = [0,\; 2^n - 1]
$$

</div>

اگر مجموع واقعی <code dir="ltr">S ≥ 2ⁿ</code> باشد، سرریز رخ داده است. مقدار ذخیره‌شده برابر است با:

<div dir="ltr" align="left">

$$
\boxed{\text{stored} = S \bmod 2^n}
$$

</div>

**مثال (4 بیتی بدون علامت، بازه <span dir="ltr">0 … 15</span>):**

<pre dir="ltr" align="left"><code>   1001   (9)
 + 1000   (8)
 ------
 1 0001   → carry-out = 1, stored = 0001 = 1</code></pre>

مجموع واقعی 17 است که از 15 بیشتر است. مقدار ذخیره‌شده <code dir="ltr">17 mod 16 = 1</code> است ✅

### 5.2 سرریز علامت‌دار: نتیجه = (S − min) mod 2ⁿ + min

برای اعداد **n بیتی علامت‌دار در متمم دو**:

<div dir="ltr" align="left">

$$
\text{range} = [\,-2^{n-1},\; 2^{n-1} - 1\,]
$$

</div>

اگر مجموع واقعی <code dir="ltr">S</code> خارج از این بازه باشد، سرریز رخ داده است. مقدار ذخیره‌شده برابر است با:

<div dir="ltr" align="left">

$$
\boxed{\text{stored} = (S - \text{min}) \bmod 2^n + \text{min}}
$$

</div>

که در آن <code dir="ltr">min = −2ⁿ⁻¹</code> است.

**مثال 1 — 4 بیتی علامت‌دار (بازه <span dir="ltr">−8 … +7</span>): 5 + 4**

مجموع واقعی 9 است، پس سرریز رخ داده (9 > 7).

<div dir="ltr" align="left">

$$
\text{stored} = (9 - (-8)) \bmod 16 + (-8) = 17 \bmod 16 - 8 = 1 - 8 = -7
$$

</div>

بررسی دودویی:

<pre dir="ltr" align="left"><code>  0101   (+5)
+ 0100   (+4)
------
  1001   → in 4-bit two's complement this is −7 ✓</code></pre>

**مثال 2 — 4 بیتی علامت‌دار: −6 + (−5)**

مجموع واقعی −11 است، پس سرریز رخ داده (−11 < −8).

<div dir="ltr" align="left">

$$
\text{stored} = (-11 + 8) \bmod 16 - 8 = (-3) \bmod 16 - 8 = 13 - 8 = 5
$$

</div>

دودویی:

<pre dir="ltr" align="left"><code>  1010   (−6)
+ 1011   (−5)
------
 10101   → discard carry-out, stored = 0101 = +5 ✓</code></pre>

**مثال 3 — 4 بیتی علامت‌دار: 7 + 1**

مجموع واقعی 8 است، پس سرریز رخ داده (8 > 7).

<div dir="ltr" align="left">

$$
\text{stored} = (8 + 8) \bmod 16 - 8 = 16 \bmod 16 - 8 = -8
$$

</div>

دودویی: <code dir="ltr">0111 + 0001 = 1000</code> که در متمم دو 4 بیتی برابر **−8** است ✅

**مثال 4 — 4 بیتی علامت‌دار: −8 + (−1)**

مجموع واقعی −9 است، پس سرریز رخ داده.

<div dir="ltr" align="left">

$$
\text{stored} = (-9 + 8) \bmod 16 - 8 = (-1) \bmod 16 - 8 = 15 - 8 = 7
$$

</div>

دودویی: <code dir="ltr">1000 + 1111 = 1 0111</code>؛ مقدار ذخیره‌شده <code dir="ltr">0111</code> یعنی **+7** ✅

> همین مثال‌ها در بخش 9 با ستون‌های «رقم نقلی ورودی» و «رقم نقلی خروجی» دوباره بررسی می‌شوند و قاعده سخت‌افزاری تشخیص سرریز از آن‌ها استخراج می‌شود.

---

## 6. حساب اعداد صحیح در سطح بیت

### 6.1 جمع — مثال‌های عمودی

در مثال‌های زیر، ردیف `carry` ارقام نقلی را بالای ستونی نشان می‌دهد که **به آن وارد می‌شوند**.

**مبنای 10 (مرجع آشنا):** <code dir="ltr">3482 + 1234</code>

<pre dir="ltr" align="left"><code>carry:   1
         3 4 8 2
       + 1 2 3 4
       ---------
         4 7 1 6</code></pre>

فقط یک رقم نقلی داریم: <code dir="ltr">8 + 3 = 11</code> یعنی نوشتن 1 و انتقال 1 به ستون صدگان.

**مبنای 2، بدون علامت:**

<pre dir="ltr" align="left"><code>carry:  1 1 1 1
          1 1 0 1   (13)
        + 1 0 1 1   (11)
        ---------
        1 1 0 0 0   (24)</code></pre>

**مبنای 2، متمم دو (علامت‌دار):**

<pre dir="ltr" align="left"><code>carry:  1 1 1
          0 0 1 1   (+3)
        + 1 1 1 0   (−2)
        ---------
        1 0 0 0 1   → discard carry-out → 0001 = +1 ✓</code></pre>

**مبنای 6:** همان ارقام <code dir="ltr">4205 + 1234</code>، اما رقم نقلی در 6 رخ می‌دهد:

<pre dir="ltr" align="left"><code>carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 3</code></pre>

بررسی: <code dir="ltr">5 + 4 = 9 = 1·6 + 3</code>؛ یعنی 3 را بنویس و 1 را انتقال بده. سپس <code dir="ltr">0 + 3 + 1 = 4</code>، <code dir="ltr">2 + 2 = 4</code> و <code dir="ltr">4 + 1 = 5</code>.

**مبنای 8:** همان ارقام، رقم نقلی در 8:

<pre dir="ltr" align="left"><code>carry:        1
          4 2 0 5
        + 1 2 3 4
        ---------
          5 4 4 1</code></pre>

بررسی: <code dir="ltr">5 + 4 = 9 = 1·8 + 1</code>؛ یعنی 1 را بنویس و 1 را انتقال بده. بقیه ستون‌ها مثل بالا هستند.

> 🔍 **توجه کنید:** الگوی یکسان ارقام در مبنای 6 نتیجه <code dir="ltr">5443</code> و در مبنای 8 نتیجه <code dir="ltr">5441</code> می‌دهد، چون آستانه رقم نقلی متفاوت است. ماهیت حساب در مبناهای مختلف همین است.

**مبنای 16:** <code dir="ltr">A3E + 1B5</code>

<pre dir="ltr" align="left"><code>carry:        1
            A 3 E
        +   1 B 5
          -------
            B F 3</code></pre>

بررسی: <code dir="ltr">E + 5 = 14 + 5 = 19 = 1·16 + 3</code>؛ 3 را بنویس و 1 را انتقال بده. سپس <code dir="ltr">3 + B + 1 = 3 + 11 + 1 = 15 = F</code> و <code dir="ltr">A + 1 = B</code>.

### 6.2 تفریق — از طریق متمم دو

سخت‌افزار **مدار جداگانه‌ای** برای تفریق ندارد. تفریق به‌صورت <span dir="ltr">$A - B = A + (-B)$</span> انجام می‌شود:

1. متمم دو <code dir="ltr">B</code> را بگیرید (تمام بیت‌ها را معکوس کنید و 1 اضافه کنید).
2. آن را با جمع‌کننده معمولی به <code dir="ltr">A</code> اضافه کنید.
3. رقم نقلی خروجی نهایی را دور بریزید.

**مثال — 8 بیتی: 53 − 22 = 31**

<pre dir="ltr" align="left"><code>   00110101   (53)
 + 11101010   (−22 in two's complement)
 ----------
 1 00011111   → carry-out = 1 (discarded) → 00011111 = 31 ✓</code></pre>

**مثال — 8 بیتی: 38 − 60 = −22**

<pre dir="ltr" align="left"><code>   00100110   (38)
 + 11000100   (−60)
 ----------
   11101010   → carry-out = 0 → negative result</code></pre>

نتیجه <code dir="ltr">11101010</code> منفی است؛ معکوس + 1 برابر <code dir="ltr">00010110 = 22</code> می‌شود، یعنی **−22** ✅

> 💡 **نکته:** اگر عملوندها را بدون علامت فرض کنیم، در تفریق <span dir="ltr">A − B = A + ~B + 1</span> رقم نقلی خروجی برابر 1 یعنی «قرض نداشتیم» (<span dir="ltr">A ≥ B</span>، مثال اول) و برابر 0 یعنی «قرض داشتیم» (<span dir="ltr">A &lt; B</span>، مثال دوم). به همین دلیل در بعضی معماری‌ها (مثل x86) پرچم قرض معکوس رقم نقلی خروجی است.

### 6.3 ضرب — انتقال و جمع

**بدون علامت:** در هر بیت ضرب‌کننده بررسی کنید؛ اگر بیت <code dir="ltr">1</code> بود، یک نسخه شیفت‌یافته از مضروب را اضافه کنید و اگر <code dir="ltr">0</code> بود، صفر اضافه کنید.

**مثال — 13 × 11 = 143 در دودویی:**

<pre dir="ltr" align="left"><code>    1101      (13)
  × 1011      (11)
--------
    1101      (bit 0 = 1 → 1101, shift 0)
   11010      (bit 1 = 1 → 1101, shift 1)
  000000      (bit 2 = 0 → 0,    shift 2)
 1101000      (bit 3 = 1 → 1101, shift 3)
--------
10001111      = 143 ✓</code></pre>

**شکل الگوریتمی:**

<pre dir="ltr" align="left"><code>product = 0
for i = 0 to n-1:
    if multiplier[i] == 1:
        product += multiplicand &lt;&lt; i</code></pre>

**ضرب علامت‌دار:**

- <code dir="ltr">|A| × |B|</code> را با روش بدون علامت محاسبه کنید.
- علامت نتیجه را برابر <code dir="ltr">sign(A) XOR sign(B)</code> بگیرید.
- اگر نتیجه منفی بود، متمم دو آن را بگیرید.
- (پیشرفته: **الگوریتم Booth** همین کار را بدون مدیریت جداگانه علامت انجام می‌دهد.)

> ⚠️ حاصل‌ضرب دو عدد n بیتی تا **2n بیت** جا می‌خواهد. اگر نتیجه را در n بیت ذخیره کنیم، ممکن است سرریز رخ دهد.

### 6.4 تقسیم — انتقال و تفریق (تقسیم با بازیابی باقی‌مانده)

تقسیم بدون علامت، مقسوم را از MSB تا LSB پردازش می‌کند و باقی‌مانده جاری را نگه می‌دارد:

<pre dir="ltr" align="left"><code>remainder = 0
for i = n-1 downto 0:
    remainder = (remainder &lt;&lt; 1) | dividend[i]
    if remainder >= divisor:
        remainder -= divisor
        quotient[i] = 1
    else:
        quotient[i] = 0</code></pre>

**مثال — 143 ÷ 13 (8 بیتی):**

مقسوم <code dir="ltr">10001111</code> و مقسوم‌علیه <code dir="ltr">00001101</code> است.

| گام | بیت ورودی | باقی‌مانده پس از شیفت | ≥ 13؟ | باقی‌مانده نهایی | بیت خارج‌قسمت |
|---|---|---|---|---|---|
| 1 | 1 | 1 | خیر | 1 | 0 |
| 2 | 0 | 2 | خیر | 2 | 0 |
| 3 | 0 | 4 | خیر | 4 | 0 |
| 4 | 0 | 8 | خیر | 8 | 0 |
| 5 | 1 | 17 | بله | 4 | 1 |
| 6 | 1 | 9 | خیر | 9 | 0 |
| 7 | 1 | 19 | بله | 6 | 1 |
| 8 | 1 | 13 | بله | 0 | 1 |

بیت‌های خارج‌قسمت <code dir="ltr">0000 1011</code> یعنی **11** و باقی‌مانده **0** است ✅

**تقسیم علامت‌دار:** قدر مطلق‌ها را تقسیم کنید؛ علامت خارج‌قسمت برابر XOR علامت عملوندهاست و باقی‌مانده علامت مقسوم را می‌گیرد (یا از قرارداد زبان پیروی می‌کند).

> ⚠️ تنها حالت سرریز در تقسیم علامت‌دار، <code dir="ltr">−2ⁿ⁻¹ ÷ (−1)</code> است (مثلاً <code dir="ltr">−128 ÷ −1 = +128</code> که در 8 بیت نمی‌گنجد). تقسیم بر صفر نیز تعریف‌نشده است.

---

## 7. اعداد اعشاری (ممیز شناور)

### 7.1 چرا ممیز شناور؟

اعداد صحیح نمی‌توانند مقادیری مانند `3.14` یا `0.001` را نمایش دهند. قالب‌های ممیز ثابت نیز برای مقادیر بسیار بزرگ یا بسیار کوچک بازه را هدر می‌دهند. **ممیز شناور** عدد را به‌صورت **نماد علمی در مبنای 2** ذخیره می‌کند:

\[
\text{value}=(-1)^S \times 1.M \times 2^E
\]

در این نمایش:

- `S` بیت علامت است.
- `M` بخش کسری مانتیس است.
- `E` نمای واقعی است که در فرمت ذخیره‌سازی با یک **بایاس** ذخیره می‌شود تا بتواند منفی هم باشد.

> **نکته — بخش کسری در هر مبنایی وجود دارد**
>
> همان‌طور که در مبنای 10 بخش اعشاری داریم (مثل `12.34`)، در **هر مبنای دیگری** هم می‌توان بعد از ممیز رقم نوشت. فقط وزن موقعیت‌ها به توان‌های منفی همان مبنا تغییر می‌کند:
>
> \[
> (a_{n-1}\dots a_0\,.\,a_{-1}a_{-2}\dots)_b
> = \sum a_i b^i
> \]
>
> یعنی ارقام بعد از ممیز وزن‌های \(b^{-1}, b^{-2}, b^{-3}, \dots\) دارند. مثلاً در مبنای 2:
>
> \[
> (100.011)_2
> = 1\cdot2^2 + 0\cdot2^1 + 0\cdot2^0
> + 0\cdot2^{-1} + 1\cdot2^{-2} + 1\cdot2^{-3}
> \]
>
> \[
> = 4 + \frac14 + \frac18
> = 4 + \frac38
> = \frac{35}{8}
> = \boxed{4.375}
> \]
>
> ⚠️ اگر بخواهیم مثالمان دقیقاً \(4.5\) باشد، عدد درست \((100.1)_2\) است:
>
> \[
> (100.1)_2 = 4 + \frac12 = \boxed{4.5}
> \]
>
> این «نماد کسری موقعیتی» با «قالب ممیز شناور در حافظه» فرق دارد؛ ممیز شناور فقط روشی برای **ذخیره‌سازی** همین عدد کسری دودویی در بیت‌هاست.

---

### 7.2 قالب 32 بیتی IEEE-754 Single Precision

برای کار واقعی با `float` 32 بیتی، از استاندارد **IEEE-754 Single Precision** استفاده می‌کنیم:

<svg style="direction:ltr;max-width:100%;height:auto" width="100%" height="400" viewBox="0 0 1000 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IEEE-754 single precision 32-bit layout with bit indices, 1.5 example bits, and colored field info">
<style>
.s-part{color:#e74c3c}
.e-part{color:#3498db}
.m-part{color:#2ecc71}
</style>
<g fill="currentColor" font-family="monospace, sans-serif">
<text x="40" y="30" font-size="18" fill="currentColor">IEEE-754 Single Precision — 32 bits — Example: 1.5</text>
<g class="s-part">
<rect x="40" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="54" y="58" text-anchor="middle" font-size="10" fill="currentColor">31</text>
<text x="54" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="54" y="150" text-anchor="middle" font-size="16" fill="currentColor">S</text>
<text x="54" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">1 bit</text>
<text x="40" y="210" font-size="14" fill="currentColor">S = 0 → positive</text>
</g>
<g class="e-part">
<rect x="68" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="96" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="124" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="152" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="180" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="208" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="236" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="264" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="82" y="58" text-anchor="middle" font-size="10" fill="currentColor">30</text>
<text x="110" y="58" text-anchor="middle" font-size="10" fill="currentColor">29</text>
<text x="138" y="58" text-anchor="middle" font-size="10" fill="currentColor">28</text>
<text x="166" y="58" text-anchor="middle" font-size="10" fill="currentColor">27</text>
<text x="194" y="58" text-anchor="middle" font-size="10" fill="currentColor">26</text>
<text x="222" y="58" text-anchor="middle" font-size="10" fill="currentColor">25</text>
<text x="250" y="58" text-anchor="middle" font-size="10" fill="currentColor">24</text>
<text x="278" y="58" text-anchor="middle" font-size="10" fill="currentColor">23</text>
<text x="82" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="110" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="138" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="166" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="194" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="222" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="250" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="278" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="180" y="150" text-anchor="middle" font-size="16" fill="currentColor">e</text>
<text x="180" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">8 bits</text>
<text x="40" y="240" font-size="14" fill="currentColor">e = 01111111₂ = 127 → E = e − 127 = 0</text>
</g>
<g class="m-part">
<rect x="292" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="320" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="348" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="376" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="404" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="432" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="460" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="488" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="516" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="544" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="572" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="600" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="628" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="656" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="684" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="712" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="740" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="768" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="796" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="824" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="852" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="880" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<rect x="908" y="70" width="28" height="56" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="306" y="58" text-anchor="middle" font-size="10" fill="currentColor">22</text>
<text x="334" y="58" text-anchor="middle" font-size="10" fill="currentColor">21</text>
<text x="362" y="58" text-anchor="middle" font-size="10" fill="currentColor">20</text>
<text x="390" y="58" text-anchor="middle" font-size="10" fill="currentColor">19</text>
<text x="418" y="58" text-anchor="middle" font-size="10" fill="currentColor">18</text>
<text x="446" y="58" text-anchor="middle" font-size="10" fill="currentColor">17</text>
<text x="474" y="58" text-anchor="middle" font-size="10" fill="currentColor">16</text>
<text x="502" y="58" text-anchor="middle" font-size="10" fill="currentColor">15</text>
<text x="530" y="58" text-anchor="middle" font-size="10" fill="currentColor">14</text>
<text x="558" y="58" text-anchor="middle" font-size="10" fill="currentColor">13</text>
<text x="586" y="58" text-anchor="middle" font-size="10" fill="currentColor">12</text>
<text x="614" y="58" text-anchor="middle" font-size="10" fill="currentColor">11</text>
<text x="642" y="58" text-anchor="middle" font-size="10" fill="currentColor">10</text>
<text x="670" y="58" text-anchor="middle" font-size="10" fill="currentColor">9</text>
<text x="698" y="58" text-anchor="middle" font-size="10" fill="currentColor">8</text>
<text x="726" y="58" text-anchor="middle" font-size="10" fill="currentColor">7</text>
<text x="754" y="58" text-anchor="middle" font-size="10" fill="currentColor">6</text>
<text x="782" y="58" text-anchor="middle" font-size="10" fill="currentColor">5</text>
<text x="810" y="58" text-anchor="middle" font-size="10" fill="currentColor">4</text>
<text x="838" y="58" text-anchor="middle" font-size="10" fill="currentColor">3</text>
<text x="866" y="58" text-anchor="middle" font-size="10" fill="currentColor">2</text>
<text x="894" y="58" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="922" y="58" text-anchor="middle" font-size="10" fill="currentColor">0</text>
<text x="306" y="104" text-anchor="middle" font-size="14" fill="currentColor">1</text>
<text x="334" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="362" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="390" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="418" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="446" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="474" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="502" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="530" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="558" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="586" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="614" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="642" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="670" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="698" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="726" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="754" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="782" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="810" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="838" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="866" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="894" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="922" y="104" text-anchor="middle" font-size="14" fill="currentColor">0</text>
<text x="614" y="150" text-anchor="middle" font-size="16" fill="currentColor">M</text>
<text x="614" y="172" text-anchor="middle" font-size="13" fill="currentColor" opacity="0.75">23 bits</text>
<text x="40" y="270" font-size="14" fill="currentColor">M = 10000000000000000000000₂ → 1.M = 1.1₂</text>
</g>
<text x="40" y="310" font-size="15" fill="currentColor">1.5₁₀ = 1.1₂ × 2⁰ = 0 01111111 10000000000000000000000₂</text>
<text x="40" y="340" font-size="15" fill="currentColor">32-bit hex: 0x3FC00000</text>
<text x="40" y="370" font-size="14" fill="currentColor">Decode: S=0 (+), e=127 → E=0, significand=1.1₂ → value=+1.1₂×2⁰=1.5</text>
</g>
</svg>

برای اعداد **نرمال**:

\[
\text{value}=(-1)^S \times 1.M \times 2^{E}
\]

که در آن:

\[
E=e-127
\]

- `S = 0` یعنی مثبت، `S = 1` یعنی منفی.
- `e` نمای بایاس‌شده است و به‌صورت عدد بدون علامت 8 بیتی ذخیره می‌شود.
- `M` فقط بیت‌های **بعد از ممیز** را نگه می‌دارد؛ `1.` ضمنی است.
- `M` باید دقیقاً 23 بیت باشد؛ پس **از سمت راست با صفر پر می‌شود**.

حالت‌های خاص:

| `e` | `M` | معنا |
|---|---|---|
| `0` | `0` | `±0` |
| `0` | غیر صفر | زیرنرمال: \((-1)^S \times 0.M \times 2^{-126}\) |
| `255` | `0` | `±∞` |
| `255` | غیر صفر | `NaN` |

---

### 7.3 مراحل تبدیل عدد اعشاری به 32 بیت

> **نکته — روش سریع تبدیل عدد اعشاری (با ممیز) از مبنای 10 به مبنای 2**
>
> **قاعده طلایی:** عدد را به دو بخش **صحیح** و **کسری** بشکنید و هر کدام را با روش خودش جداگانه تبدیل کنید؛ سپس کنار هم بگذارید.
>
> | بخش | روش تبدیل | جهت خواندن |
> |---|---|---|
> | **بخش صحیح** | تقسیم‌های متوالی بر 2 | باقی‌مانده‌ها را **از پایین به بالا** |
> | **بخش کسری** | ضرب‌های متوالی در 2 | بیت‌های صحیح را **از بالا به پایین** |
>
> \[
> (\text{عدد})_{10}
> = \underbrace{(\text{بخش صحیح})_2}_{\text{تقسیم بر 2}}
> \;.\;
> \underbrace{(\text{بخش کسری})_2}_{\text{ضرب در 2}}
> \]
>
> ---
>
> ### ⏹ چه زمانی ضرب در 2 را متوقف کنیم؟
>
> سه حالت برای توقف وجود دارد — **هر کدام اول رخ داد، همان‌جا متوقف شوید:**
>
> | حالت | شرط توقف | توضیح |
> |---|---|---|
> | **1. پایان دقیق** ✅ | بخش کسری **صفر** شود | عدد در دودویی دقیقاً قابل نمایش است و کار تمام می‌شود. |
> | **2. گرد کردن در دقت هدف** | تعداد بیت‌های کسری به **ظرفیت مانتیس** برسد | برای IEEE-754 32 بیتی، پس از رسیدن به 23 بیت مؤثر (به‌همراه بیت‌های *guard*، *round* و *sticky* برای گرد کردن) متوقف می‌شویم. |
> | **3. کسر متناوب** 🔁 | بخش کسری **هرگز صفر نمی‌شود** | مثل `0.1` که در دودویی تکرار می‌شود؛ بعد از تعداد کافی بیت متوقف و **گرد** می‌کنیم. |
>
> > ⚠️ **نکته مهم:** اگر بعد از چند ضرب، بخش کسری دوباره به مقدار اولیه برگشت (یا وارد چرخه شد)، یعنی کسر **متناوب** است و هرگز پایان نمی‌یابد. در این حالت باید در تعداد بیت مورد نیاز (23 بیت برای `float` 32 بیتی) متوقف شوید.
>
> ---
>
> ### مثال 1: عدد `4.375` — پایان دقیق (حالت 1)
>
> **گام 1 — بخش صحیح `4`:**
>
> ```text
> 4 ÷ 2 = 2   remainder 0
> 2 ÷ 2 = 1   remainder 0
> 1 ÷ 2 = 0   remainder 1
> ```
>
> \[
> 4_{10} = 100_2
> \]
>
> **گام 2 — بخش کسری `0.375`:**
>
> ```text
> 0.375 × 2 = 0.75  →  bit 0
> 0.75  × 2 = 1.5   →  bit 1
> 0.5   × 2 = 1.0   →  bit 1   ← بخش کسری صفر شد، توقف ✅
> ```
>
> \[
> 0.375_{10} = 0.011_2
> \]
>
> **گام 3 — چسباندن:**
>
> \[
> \boxed{4.375_{10} = 100.011_2}
> \]
>
> **بررسی:**
>
> \[
> 100.011_2
> = 4 + \frac14 + \frac18
> = 4 + \frac38
> = \frac{35}{8}
> = 4.375
> \]
>
> ✅ درست است.
>
> **ادامه در قالب 32 بیتی (اختیاری):**
>
> \[
> 4.375 = 100.011_2 = 1.00011_2 \times 2^2
> \]
>
> - `S = 0`
> - `E = 2`
> - `e = 2 + 127 = 129 = 10000001₂`
> - `M = 00011` و بعد 18 صفر
>
> \[
> \boxed{4.375_{10} = \texttt{0x408C0000}}
> \]
>
> ---
>
> ### مثال 2: عدد `0.1` — کسر متناوب (حالت 3)
>
> ```text
> 0.1 × 2 = 0.2  →  bit 0
> 0.2 × 2 = 0.4  →  bit 0
> 0.4 × 2 = 0.8  →  bit 0
> 0.8 × 2 = 1.6  →  bit 1
> 0.6 × 2 = 1.2  →  bit 1
> 0.2 × 2 = 0.4  →  bit 0   ← الگوی 0011 تکرار می‌شود 🔁
> ...
> ```
>
> بخش کسری هرگز صفر نمی‌شود. بنابراین در دودویی:
>
> \[
> 0.1_{10} = 0.0001100110011\dots_2
> \]
>
> و در `float` 32 بیتی پس از 23 بیت گرد می‌شود:
>
> \[
> 0.1_{10} \approx \texttt{0x3DCCCCCD}
> \]
>
> که مقدار واقعی آن حدود `0.100000001490116...` است، نه دقیقاً `0.1`.
>
> ---
>
> > 💡 **قاعده کلی:** اگر کسر در دودویی **پایان‌پذیر** باشد (مخرج کسر پس از ساده شدن توانی از 2 باشد، مثل `3/8` یا `1/4`)، به صفر می‌رسیم. در غیر این صورت کسر **متناوب** است و باید در ظرفیت مانتیس متوقف و گرد کنیم.

1. علامت `S` را تعیین کنید.
2. قدر مطلق عدد را به دودویی ببرید.
3. آن را به شکل نرمال \(1.\text{fraction} \times 2^E\) بنویسید.
4. نمای بایاس‌شده را حساب کنید:

\[
e=E+127
\]

و آن را به 8 بیت دودویی بنویسید.

5. بیت‌های کسری بعد از ممیز را در `M` قرار دهید و با صفر تا 23 بیت پر کنید.
6. سه بخش را کنار هم بگذارید:

```text
S | e (8 bits) | M (23 bits)
```

---

### 7.4 مثال 1: عدد صحیح `23.0`

\[
23_{10}=10111_2
\]

نرمال‌سازی:

\[
10111_2=1.0111_2 \times 2^4
\]

پس:

- `S = 0`
- `E = 4`
- `e = 4 + 127 = 131 = 10000011₂`
- `M = 0111` و بعد 19 صفر:

```text
01110000000000000000000
```

بنابراین:

```text
S  e         M
0  10000011  01110000000000000000000
```

گروه‌بندی هگزا:

```text
0100 0001 1011 1000 0000 0000 0000 0000
  4    1    B    8    0    0    0    0
```

نتیجه:

\[
\boxed{23.0_{10}=\texttt{0x41B80000}}
\]

---

### 7.5 تبدیل معکوس: `0x41B80000` به عدد اعشاری

```text
0x41B80000 = 0100 0001 1011 1000 0000 0000 0000 0000
```

تقسیم بیت‌ها:

```text
S = 0
e = 10000011₂ = 131
M = 01110000000000000000000
```

چون `e` نه صفر است و نه 255، عدد نرمال است:

\[
E=131-127=4
\]

مانتیس:

\[
1.M=1.0111_2
\]

تبدیل به اعشاری:

\[
1.0111_2=1+\frac14+\frac18+\frac1{16}=1.4375
\]

پس:

\[
1.4375 \times 2^4 = 1.4375 \times 16 = 23.0
\]

نتیجه:

\[
\boxed{\texttt{0x41B80000}=+23.0}
\]

---

### 7.6 مثال 2: عدد ساده اما غیرصحیح `6.5`

این مثال خوب است چون `.5` در دودویی دقیق است و محاسبه را ساده می‌کند.

\[
6.5_{10}=110.1_2
\]

نرمال‌سازی:

\[
110.1_2=1.101_2 \times 2^2
\]

پس:

- `S = 0`
- `E = 2`
- `e = 2 + 127 = 129 = 10000001₂`
- `M = 101` و بعد 20 صفر:

```text
10100000000000000000000
```

بیت‌ها:

```text
0  10000001  10100000000000000000000
```

هگزا:

```text
0100 0000 1101 0000 0000 0000 0000 0000
  4    0    D    0    0    0    0    0
```

نتیجه:

\[
\boxed{6.5_{10}=\texttt{0x40D00000}}
\]

---

### 7.7 تبدیل معکوس: `0x40D00000` به عدد اعشاری

```text
0x40D00000 = 0100 0000 1101 0000 0000 0000 0000 0000
```

تقسیم:

```text
S = 0
e = 10000001₂ = 129
M = 10100000000000000000000
```

\[
E=129-127=2
\]

مانتیس:

\[
1.M=1.101_2
\]

تبدیل:

\[
1.101_2=1+\frac12+\frac18=1.625
\]

پس:

\[
1.625 \times 2^2=1.625 \times 4=6.5
\]

نتیجه:

\[
\boxed{\texttt{0x40D00000}=+6.5}
\]

---

### 7.8 جدول خلاصه مثال‌ها

| عدد | علامت | `E` | `e` بایاس‌شده | `M` (23 بیت) | هگزا 32 بیتی |
|---|---:|---:|---|---|---|
| `23.0` | `0` | `4` | `131 = 10000011` | `01110000000000000000000` | `0x41B80000` |
| `6.5` | `0` | `2` | `129 = 10000001` | `10100000000000000000000` | `0x40D00000` |

---

### 7.9 استاندارد IEEE 754 در دنیای واقعی

| قالب | مجموع بیت | علامت | نما | مانتیس | بایاس |
|---|---:|---:|---:|---:|---:|
| دقت تک (`float`) | 32 | 1 | 8 | 23 | 127 |
| دقت دوگانه (`double`) | 64 | 1 | 11 | 52 | 1023 |

برای دقت تک:

\[
\text{value}=(-1)^S \times 1.M \times 2^{(e-127)}
\]

---

### 7.10 نکته مهم درباره دقت

مقاله درست اشاره می‌کند که برخی اعداد اعشاری مانند `0.1` در دودویی **دقیق نیستند**. برای مثال `0.1` در IEEE-754 32 بیتی تقریباً به این صورت ذخیره می‌شود:

\[
\texttt{0x3DCCCCCD}
\]

که مقدار واقعی آن حدود `0.100000001490116...` است، نه دقیقاً `0.1`. به همین دلیل مقایسه اعداد اعشاری معمولاً باید با یک آستانه تحمل انجام شود.

## 7.11 📌 نکته — تفسیر حالت‌های ویژه در IEEE-754 (دقت تک 32 بیتی)

برای تفسیر یک عدد 32 بیتی ذخیره‌شده، سه فیلد آن را جدا می‌کنیم:

- `S` — بیت علامت (1 بیت)
- `e` — نمای بایاس‌شده (8 بیت)
- `m` — مانتیس / بخش کسری (23 بیت)

بسته به مقدار `e` و `m`، عدد به یکی از حالت‌های زیر تفسیر می‌شود:

| شرط | نوع عدد | فرمول مقدار |
|---|---|---|
| `0 < e < 255` | عدد **نرمال** | \((-1)^S \times 1.m \times 2^{\,e-127}\) |
| `e = 0` و `m ≠ 0` | عدد **غیرنرمال** (زیرنرمال) | \((-1)^S \times 0.m \times 2^{-126}\) |
| `e = 0` و `m = 0` | **صفر** | \(+0\) یا \(-0\) بسته به `S` |
| `e = 255` و `m ≠ 0` | **NaN** (نه عدد) | — |
| `e = 255` و `m = 0` و `S = 0` | **بی‌نهایت مثبت** | \(+\infty\) |
| `e = 255` و `m = 0` و `S = 1` | **بی‌نهایت منفی** | \(-\infty\) |

---

### 🔹 1. اعداد نرمال (`0 < e < 255`)

رایج‌ترین حالت. یک `1` ضمنی قبل از ممیز قرار دارد:

\[
\text{value} = (-1)^S \times 1.m \times 2^{\,e-127}
\]

- `e` بین 1 و 254 است.
- نمای واقعی \(E = e - 127\).
- مثلاً `1.5` در این حالت قرار می‌گیرد: `e = 127`، `m = 1000...`، مقدار \(= 1.1_2 \times 2^0 = 1.5\).

---

### 🔹 2. اعداد غیرنرمال یا زیرنرمال (`e = 0` و `m ≠ 0`)

وقتی `e = 0` باشد اما `m` صفر نباشد، عدد **غیرنرمال** (unnormalized / subnormal) است:

\[
\text{value} = (-1)^S \times 0.m \times 2^{-126}
\]

**دو تفاوت مهم با اعداد نرمال:**

1. **`1` ضمنی وجود ندارد** — به‌جای `1.m` از `0.m` استفاده می‌شود.
2. **نما ثابت `−126` است** (نه `e − 127`).

**دلیل:** با کوچک‌ترین توان ممکن یعنی `−126` می‌توان کوچک‌ترین مانتیس ممکن (بدون اضافه‌شدن `1`) را برای نمایش اعداد بسیار کوچک داشت. این حالت **زیرریز تدریجی** (gradual underflow) را ممکن می‌کند و از پرش ناگهانی به صفر جلوگیری می‌کند.

> 💡 کوچک‌ترین عدد مثبت زیرنرمال: `0 000 00000000000000000000001` \(= 2^{-149}\).
> بزرگ‌ترین عدد زیرنرمال: `0 000 11111111111111111111111` \(\approx 1.18 \times 10^{-38}\).

---

### 🔹 3. صفر (`e = 0` و `m = 0`)

\[
\text{value} = (-1)^S \times 0 = \pm 0
\]

- اگر `S = 0` باشد: **`+0`**
- اگر `S = 1` باشد: **`−0`**

> ℹ️ برخلاف متمم دو، IEEE-754 **دو صفر** دارد. در مقایسه‌ها `+0 = −0` در نظر گرفته می‌شوند، اما در عملیاتی مثل `1 / (+0) = +∞` و `1 / (−0) = −∞` رفتار متفاوت دارند.

---

### 🔹 4. بی‌نهایت (`e = 255` و `m = 0`)

وقتی `e = 255` (تمام بیت‌های نما `1`) و `m = 0` باشد:

| `S` | مقدار |
|---|---|
| `0` | \(+\infty\) |
| `1` | \(-\infty\) |

بی‌نهایت نتیجه **سرریز** در محاسبات است (مثلاً `15.5 + 15.5` در قالب 8 بیتی آموزشی، یا `3.4e38 × 10` در `float` 32 بیتی). برخلاف اعداد صحیح، علامت نتیجه حفظ می‌شود.

> ⚠️ عملیات روی بی‌نهایت قواعد خاص خود را دارد: `∞ + ∞ = ∞`، `∞ × 0 = NaN`، `∞ − ∞ = NaN` و غیره.

---

### 🔹 5. NaN — «نه عدد» (`e = 255` و `m ≠ 0`)

وقتی `e = 255` و `m` صفر نباشد، نتیجه یک **عدد نیست**:

\[
\text{NaN} = \text{Not a Number}
\]

NaN نتیجه عملیات **تعریف‌نشده** یا **نامعتبر** است، مانند:

- \(0 \div 0\)
- \(\infty - \infty\)
- \(\infty \times 0\)
- \(\sqrt{-1}\)

> 💡 NaN با **هیچ چیزی** برابر نیست — حتی با خودش: `NaN == NaN` مقدار `false` دارد. برای بررسی NaN از توابعی مثل `isnan()` استفاده کنید.

---

### 🧭 جمع‌بندی در یک نگاه

| `e` | `m` | `S` | تفسیر |
|---|---|---|---|
| `0 < e < 255` | هر مقدار | هر مقدار | عدد نرمال |
| `0` | `≠ 0` | هر مقدار | عدد غیرنرمال (زیرنرمال) |
| `0` | `0` | `0` | `+0` |
| `0` | `0` | `1` | `−0` |
| `255` | `0` | `0` | \(+\infty\) |
| `255` | `0` | `1` | \(-\infty\) |
| `255` | `≠ 0` | هر مقدار | `NaN` |

> ✅ **قاعده کلی:** مقدار `e` تعیین می‌کند که عدد «نرمال»، «زیرنرمال»، «صفر»، «بی‌نهایت» یا «NaN» باشد؛ و `S` فقط علامت را تعیین می‌کند.

**جمع‌بندی این بخش:** در ممیز شناور 32 بیتی همیشه از **1 بیت علامت + 8 بیت نما با بایاس 127 + 23 بیت مانتیس** استفاده کنید. برای اعداد نرمال، `1.` قبل از مانتیس ضمنی است و `M` از سمت راست با صفر پر می‌شود.

---

## 8. حساب اعداد اعشاری

### 8.1 جمع و تفریق

1. **هم‌تراز کردن نماها:** مانتیس عملوند با نمای کوچک‌تر را به راست شیفت دهید تا نماها برابر شوند (این کار می‌تواند بیت‌های کم‌ارزش را از دست بدهد و باعث گرد کردن شود).
2. **جمع یا تفریق مانتیس‌ها** (بسته به علامت‌ها؛ جزئیات در بخش 9.2).
3. **نرمال‌سازی:** نتیجه را طوری شیفت دهید که دقیقاً یک <code dir="ltr">1</code> پیش از ممیز دودویی قرار گیرد و نما را تنظیم کنید.
4. **گرد کردن** به عرض مانتیس موجود.
5. **بررسی مجدد سرریز/زیرریز** نما.

**مثال در قالب 8 بیتی: 1.5 + 0.25**

<pre dir="ltr" align="left"><code>1.5   = 1.1000 × 2⁰     →  0 011 1000
0.25  = 1.0000 × 2⁻²    →  0 001 0000

align: shift mantissa of 0.25 right by 2 →
        0.0100 × 2⁰

add:    1.1000
      + 0.0100
      ---------
        1.1100 × 2⁰   =  1.75 ✓</code></pre>

### 8.2 ضرب

1. **مانتیس‌ها را ضرب کنید** (با 1 های ضمنی): <code dir="ltr">1.M₁ × 1.M₂</code>.
2. **نماها را جمع کنید:** <code dir="ltr">E = E₁ + E₂</code> (اگر با نمای بایاس‌شده کار می‌کنید: <code dir="ltr">e = e₁ + e₂ − bias</code>).
3. **نرمال‌سازی کنید** (حاصل‌ضرب دو عدد نرمال در <code dir="ltr">[1, 4)</code> است، پس حداکثر یک شیفت لازم است).
4. **علامت را اعمال کنید:** <code dir="ltr">s = s₁ XOR s₂</code>.
5. **گرد کنید** و مرزهای نما را بررسی کنید.

**مثال: 1.5 × 0.25 = 0.375**

<pre dir="ltr" align="left"><code>1.1 × 1.0 = 1.10
E = 0 + (−2) = −2
result = 1.10 × 2⁻² = 0.0110 = 0.375 ✓</code></pre>

### 8.3 تقسیم

1. **مانتیس‌ها را تقسیم کنید:** <code dir="ltr">1.M₁ ÷ 1.M₂</code> (نتیجه در <code dir="ltr">(0.5, 2)</code> قرار می‌گیرد).
2. **نماها را تفریق کنید:** <code dir="ltr">E = E₁ − E₂</code> (با نمای بایاس‌شده: <code dir="ltr">e = e₁ − e₂ + bias</code>).
3. **خارج‌قسمت را نرمال‌سازی کنید.**
4. **علامت:** <code dir="ltr">s = s₁ XOR s₂</code>.
5. **گرد کنید** و مرزها را بررسی کنید.

**مثال: 1.5 ÷ 0.25 = 6**

<pre dir="ltr" align="left"><code>1.1 ÷ 1.0 = 1.1
E = 0 − (−2) = 2
result = 1.1 × 2² = 110 = 6 ✓</code></pre>

### 8.4 چرا نتایج اعداد اعشاری «غیردقیق» هستند

- مانتیس عرض محدودی دارد؛ پس بیشتر اعداد اعشاری را نمی‌توان دقیقاً نمایش داد (<code dir="ltr">0.1</code> در دودویی یک کسر متناوب است، بخش 3.5).
- هر شیفت هم‌ترازی و نرمال‌سازی می‌تواند بیت‌ها را حذف کند و **خطای گرد کردن** بسازد.
- حالت پیش‌فرض گرد کردن در IEEE 754 «گرد به نزدیک‌ترین، در تساوی به زوج» (*round to nearest even*) است. سخت‌افزار برای این کار چند بیت اضافه (*guard*، *round* و *sticky*) نگه می‌دارد.
- پیامد: در IEEE 754 داریم <code dir="ltr">0.1 + 0.2 ≠ 0.3</code>، و مقایسه اعداد اعشاری باید با یک آستانه تحمل انجام شود.

---

## 9. سرریز و رقم نقلی خروجی در اعداد علامت‌دار (صحیح و ممیز شناور)

### 9.1 دو تفسیر از یک الگوی بیتی

جمع‌کننده سخت‌افزاری **نمی‌داند** عملوندها بدون علامت‌اند یا علامت‌دار؛ فقط بیت‌ها را جمع می‌کند و دو پرچم می‌سازد:

| پرچم | نام | معنا |
|---|---|---|
| <code dir="ltr">CF</code> | رقم نقلی خروجی (Carry Flag) | رقم نقلی از MSB؛ نشانه سرریز **بدون علامت** |
| <code dir="ltr">OF</code> | سرریز (Overflow Flag) | نتیجه در بازه **علامت‌دار** نمی‌گنجد |

برنامه‌ساز (یا کامپایلر) تصمیم می‌گیرد کدام پرچم را بررسی کند.

### 9.2 اعداد صحیح علامت‌دار (متمم دو)

#### قاعده 1 — قاعده علامت

برای <span dir="ltr">$A + B$</span>:

- اگر عملوندها **علامت‌های مخالف** داشته باشند، سرریز **هرگز** رخ نمی‌دهد (قدر مطلق نتیجه از قدر مطلق بزرگ‌ترین عملوند بیشتر نمی‌شود).
- اگر عملوندها **هم‌علامت** باشند و **علامت نتیجه فرق کند** (مثبت + مثبت = منفی، یا منفی + منفی = مثبت)، **سرریز رخ داده است**.

#### قاعده 2 — قاعده رقم نقلی (سخت‌افزاری)

<div dir="ltr" align="left">

$$
\text{OF} = C_{in}(\text{MSB}) \oplus C_{out}(\text{MSB})
$$

</div>

یعنی سرریز یعنی رقم نقلی **ورودی به** MSB با رقم نقلی **خروجی از** MSB متفاوت باشد.

**چرا این قاعده کار می‌کند؟** سه حالت را برای ستون MSB بررسی کنید:

- **دو عدد مثبت** (بیت‌های علامت <code dir="ltr">0</code> و <code dir="ltr">0</code>): رقم نقلی خروجی هرگز رخ نمی‌دهد. پس اگر رقم نقلی ورودی 1 باشد، بیت علامت نتیجه 1 می‌شود (مثبت + مثبت = «منفی»)، یعنی سرریز.
- **دو عدد منفی** (<code dir="ltr">1</code> و <code dir="ltr">1</code>): رقم نقلی خروجی همیشه 1 است. اگر رقم نقلی ورودی 0 باشد، بیت علامت نتیجه 0 می‌شود (منفی + منفی = «مثبت»)، یعنی سرریز.
- **علامت‌های مخالف** (<code dir="ltr">0</code> و <code dir="ltr">1</code>): رقم نقلی ورودی و خروجی همیشه برابرند، پس سرریز ممکن نیست.

#### جدول مثال‌ها (4 بیتی، بازه علامت‌دار <span dir="ltr">−8 … +7</span> و بدون علامت <span dir="ltr">0 … 15</span>)

| # | بیت‌ها | مقادیر علامت‌دار | نتیجه ذخیره‌شده | C<sub>in</sub> به MSB | C<sub>out</sub> = CF | OF |
|---|---|---|---|---|---|---|
| 1 | <code dir="ltr">0101 + 0100</code> | <code dir="ltr">+5 + 4</code> | <code dir="ltr">1001</code> (‏−7 ❌) | 1 | 0 | **1** |
| 2 | <code dir="ltr">0011 + 0100</code> | <code dir="ltr">+3 + 4</code> | <code dir="ltr">0111</code> (‏+7 ✅) | 0 | 0 | 0 |
| 3 | <code dir="ltr">1010 + 1011</code> | <code dir="ltr">−6 + (−5)</code> | <code dir="ltr">0101</code> (‏+5 ❌) | 0 | 1 | **1** |
| 4 | <code dir="ltr">1101 + 1100</code> | <code dir="ltr">−3 + (−4)</code> | <code dir="ltr">1001</code> (‏−7 ✅) | 1 | 1 | 0 |
| 5 | <code dir="ltr">0011 + 1110</code> | <code dir="ltr">+3 + (−2)</code> | <code dir="ltr">0001</code> (‏+1 ✅) | 1 | 1 | 0 |
| 6 | <code dir="ltr">0101 + 1010</code> | <code dir="ltr">+5 + (−6)</code> | <code dir="ltr">1111</code> (‏−1 ✅) | 0 | 0 | 0 |

**نتیجه‌گیری از جدول:**

- ردیف 1: مثبت + مثبت ← نتیجه با علامت منفی ← **سرریز، بدون رقم نقلی خروجی** (CF = 0).
- ردیف 3: منفی + منفی ← نتیجه با علامت مثبت ← **سرریز، همراه با رقم نقلی خروجی** (CF = 1).
- ردیف 4 و 5: **رقم نقلی خروجی برابر 1 است، اما سرریز علامت‌دار رخ نداده** و نتیجه کاملاً درست است. رقم نقلی خروجی را در جمع علامت‌دار باید نادیده گرفت.
- ردیف 6 و 5: عملوندهای مختلف‌العلامت هرگز سرریز نمی‌کنند.
- همین بیت‌ها با **تفسیر بدون علامت**: ردیف 4 یعنی <code dir="ltr">13 + 12 = 25 &gt; 15</code> که سرریز بدون علامت است (CF = 1) ولی سرریز علامت‌دار نیست. ردیف 1 یعنی <code dir="ltr">5 + 4 = 9</code> که سرریز بدون علامت ندارد (CF = 0) ولی سرریز علامت‌دار است. یعنی **CF و OF مستقل‌اند**.

#### تشخیص سرریز با عملیات بیتی (نرم‌افزاری)

<pre dir="ltr" align="left"><code>// r = a + b          (MSB of the expression below is the overflow flag)
overflow = ((a ^ r) &amp; (b ^ r)) &lt; 0      // both operands differ in sign from the result

// r = a - b
overflow = ((a ^ b) &amp; (a ^ r)) &lt; 0      // operands differ in sign AND result differs from a</code></pre>

**مثال تفریق:** <code dir="ltr">7 − (−1) = 8</code> در 4 بیت:

<pre dir="ltr" align="left"><code>  0111   (+7)
+ 0001   (−(−1) = +1, two's complement of 1111)
------
  1000   → −8 ✗  (positive − negative should be positive) → overflow</code></pre>

**قاعده سرریز در تفریق:** <span dir="ltr">$A - B$</span> سرریز می‌کند اگر و تنها اگر **A و B علامت مخالف** داشته باشند و **علامت نتیجه با علامت A فرق کند**. مثلاً <code dir="ltr">−8 − 1</code> نیز سرریز می‌کند: <code dir="ltr">1000 + 1111 = 1 0111</code> که مقدار ذخیره‌شده <code dir="ltr">0111 = +7</code> است.

**موارد خاص سرریز علامت‌دار:**

- قرینه کردن کوچک‌ترین مقدار: <code dir="ltr">−(−8) = −8</code> در 4 بیت.
- قدر مطلق کوچک‌ترین مقدار (<code dir="ltr">abs(INT_MIN)</code>).
- تقسیم <code dir="ltr">INT_MIN ÷ (−1)</code>.
- ضرب: اگر نیمه بالایی حاصل‌ضرب 2n بیتی، گسترش علامت نیمه پایینی نباشد.

### 9.3 اعداد ممیز شناور علامت‌دار

در ممیز شناور علامت **جدا از قدر** (علامت-قدر مطلق) ذخیره می‌شود. بنابراین اتفاقی که در متمم دو می‌افتد، یعنی «دو مثبت جمع می‌شوند و نتیجه منفی ظاهر می‌شود»، **در ممیز شناور اصلاً رخ نمی‌دهد**. رفتارها به این صورت‌اند:

**1) رقم نقلی خروجی از مانتیس عادی است، خطا نیست.** جمع دو مانتیس <code dir="ltr">1.x + 1.y</code> می‌تواند نتیجه‌ای در <code dir="ltr">[2, 4)</code> بدهد؛ در این صورت مانتیس یک رقم نقلی خروجی تولید می‌کند. راه‌حل **نرمال‌سازی** است: مانتیس را یک بیت به راست شیفت دهید و نما را 1 واحد زیاد کنید.

**2) سرریز فقط وقتی رخ می‌دهد که نمای نتیجه از بیشینه فراتر رود.** نتیجه به‌جای چرخش، **بی‌نهایت** می‌شود و **علامت** آن همان علامت نتیجه (علامت عملوندها در جمع هم‌علامت، <code dir="ltr">s₁ XOR s₂</code> در ضرب و تقسیم) است.

**3) زیرریز (Underflow):** اگر نمای نتیجه از کمینه کمتر شود، نتیجه ابتدا **زیرنرمال** و در نهایت **±0** می‌شود (علامت حفظ می‌شود).

**4) جمع عملوندهای مختلف‌العلامت** در واقع تفریق قدرمطلق‌هاست: مانتیس کوچک‌تر از بزرگ‌تر کم می‌شود و **علامت نتیجه علامت عملوند با قدر مطلق بزرگ‌تر** است. نتیجه می‌تواند کوچک شود (حذف تقریبی، *cancellation*) و نرمال‌سازی با شیفت به چپ نما را کم کند. سرریز در این حالت ممکن نیست.

**مثال‌ها در قالب 8 بیتی** (بیشینه نرمال <code dir="ltr">0 110 1111 = 15.5</code>)

| عملیات | مراحل | نتیجه |
|---|---|---|
| <code dir="ltr">15.5 + 15.5</code> | <code dir="ltr">1.1111 + 1.1111 = 11.1110</code> (رقم نقلی خروجی مانتیس)؛ نرمال‌سازی <code dir="ltr">1.1111 × 2⁴</code>؛ <code dir="ltr">E = 4 &gt; 3</code> | **سرریز** ← <code dir="ltr">+∞ = 0 111 0000</code> |
| <code dir="ltr">(−15.5) + (−15.5)</code> | همان مراحل؛ علامت منفی حفظ می‌شود | **سرریز** ← <code dir="ltr">−∞ = 1 111 0000</code> |
| <code dir="ltr">8 × 8</code> | <code dir="ltr">E = 3 + 3 = 6 &gt; 3</code> | **سرریز** ← <code dir="ltr">+∞</code> |
| <code dir="ltr">(−8) × 8</code> | <code dir="ltr">s = 1 XOR 0 = 1</code>؛ <code dir="ltr">E = 6 &gt; 3</code> | **سرریز** ← <code dir="ltr">−∞</code> (علامت درست حفظ می‌شود) |
| <code dir="ltr">15.5 + (−15.5)</code> | مانتیس‌ها برابرند ← تفریق ← صفر | <code dir="ltr">+0 = 0 000 0000</code> (بدون سرریز) |
| <code dir="ltr">0.25 + (−1.5)</code> | هم‌تراز: <code dir="ltr">0.0100</code> ؛ <code dir="ltr">1.1000 − 0.0100 = 1.0100</code> ؛ علامت از عملوند بزرگ‌تر (1.5) | <code dir="ltr">−1.25 = 1 011 0100</code> (بدون سرریز) |
| <code dir="ltr">0.25 × 0.25</code> | <code dir="ltr">E = −2 + (−2) = −4 &lt; −2</code> ← شیفت به راست ← <code dir="ltr">0.0100 × 2⁻²</code> | **زیرریز** ← زیرنرمال <code dir="ltr">0 000 0100 = 0.0625</code> |

**تفاوت نتیجه سرریز بر اساس حالت گرد کردن:** در حالت پیش‌فرض (گرد به نزدیک‌ترین) سرریز به <code dir="ltr">±∞</code> می‌رسد، اما در حالت‌هایی مثل «گرد به سمت صفر» نتیجه <code dir="ltr">±</code>بزرگ‌ترین عدد محدود است.

**پرچم‌های استثنا در IEEE 754:**

| استثنا | وضعیت | نتیجه پیش‌فرض |
|---|---|---|
| **Overflow** | نمای نتیجه از بیشینه بیشتر است | <code dir="ltr">±∞</code> |
| **Underflow** | نتیجه کوچک‌تر از کوچک‌ترین نرمال و غیردقیق است | زیرنرمال یا <code dir="ltr">±0</code> |
| **Inexact** | نتیجه نیاز به گرد کردن داشت | مقدار گردشده |
| **Divide by zero** | <code dir="ltr">x ÷ 0</code> (با <code dir="ltr">x ≠ 0</code>) | <code dir="ltr">±∞</code> (علامت: XOR علامت‌ها) |
| **Invalid** | <code dir="ltr">0 ÷ 0</code>، <code dir="ltr">∞ − ∞</code>، <code dir="ltr">√(−1)</code> | <code dir="ltr">NaN</code> |

### 9.4 مقایسه صحیح علامت‌دار و ممیز شناور

| ویژگی | صحیح علامت‌دار (متمم دو) | ممیز شناور (IEEE 754) |
|---|---|---|
| نمایش علامت | وزن منفی MSB | بیت علامت جداگانه |
| رقم نقلی خروجی | بی‌معنا برای صحت نتیجه | رقم نقلی مانتیس ← فقط نرمال‌سازی |
| شرط سرریز | هم‌علامت ← علامت مخالف؛ یا <code dir="ltr">Cin ⊕ Cout</code> | نمای نتیجه از بیشینه بیشتر شود |
| نتیجه سرریز | **چرخش** (wrap-around) با علامت نادرست | <code dir="ltr">±∞</code> (علامت درست) |
| تغییر ناخواسته علامت | **بله** | **خیر** |
| سرریز مختلف‌العلامت‌ها | غیرممکن | غیرممکن |
| زیرریز | ندارد | دارد (زیرنرمال، <code dir="ltr">±0</code>) |
| صفر | یک صفر | <code dir="ltr">+0</code> و <code dir="ltr">−0</code> |

### 9.5 رفتار زبان‌های برنامه‌نویسی

- **C و C++:** سرریز اعداد صحیح **بدون علامت** چرخشی و کاملاً تعریف‌شده است؛ اما سرریز **علامت‌دار رفتار تعریف‌نشده** (*undefined behavior*) است و کامپایلر می‌تواند فرض کند هرگز رخ نمی‌دهد. برای بررسی امن، از توابعی مثل <code dir="ltr">__builtin_add_overflow</code> (در <span dir="ltr">GCC</span> و <span dir="ltr">Clang</span>) استفاده کنید.
- **Java و Go:** سرریز صحیح علامت‌دار چرخشی (متمم دو) و تعریف‌شده است.
- **Rust:** در حالت debug سرریز باعث <span dir="ltr">panic</span> می‌شود؛ در release به‌طور پیش‌فرض می‌چرخد. توابع <code dir="ltr">checked_add</code> و <code dir="ltr">wrapping_add</code> رفتار را صریح می‌کنند.
- **Python:** اعداد صحیح دقت نامحدود دارند و سرریز نمی‌کنند.
- **اعداد ممیز شناور** در اغلب زبان‌ها (از جمله <span dir="ltr">JavaScript</span>) هنگام سرریز <code dir="ltr">Infinity</code> می‌شوند.

---

## 10. جمع‌بندی سریع

### تبدیل مبناها

| تبدیل | روش |
|---|---|
| از مبنای *b* به مبنای 10 | مجموع <code dir="ltr">digit × b^position</code> |
| از مبنای 10 به مبنای *b* | تقسیم‌های متوالی؛ باقی‌مانده‌ها را **از پایین به بالا** بخوانید |
| بخش کسری از مبنای 10 به 2 | ضرب‌های متوالی در 2؛ بخش‌های صحیح را **از بالا به پایین** بخوانید |
| دودویی ↔ هشت‌هشتی | گروه‌بندی/بسط **3 بیت** |
| دودویی ↔ شانزده‌شانزدهی | گروه‌بندی/بسط **4 بیت** |
| مبناهای غیرمرتبط | عبور از مبنای 10 |

### نمایش اعداد صحیح

| طرح | بازه (n بیت) | تعداد صفر | مدار جمع/تفریق |
|---|---|---|---|
| بدون علامت | <code dir="ltr">0 … 2ⁿ−1</code> | 1 | یک جمع‌کننده |
| علامت-قدر مطلق | <code dir="ltr">−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)</code> | 2 | جداگانه |
| متمم یک | <code dir="ltr">−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1)</code> | 2 | جمع‌کننده + رقم نقلی چرخشی |
| **متمم دو** | <code dir="ltr">−2ⁿ⁻¹ … +2ⁿ⁻¹−1</code> | **1** | **یک جمع‌کننده** ✅ |

### قوانین سرریز

| نوع | بازه | شرط تشخیص سرریز | نتیجه ذخیره‌شده |
|---|---|---|---|
| **بدون علامت** | <code dir="ltr">0 … 2ⁿ−1</code> | <code dir="ltr">carry-out = 1</code> (در جمع) | <code dir="ltr">S mod 2ⁿ</code> |
| **علامت‌دار (متمم دو)** | <code dir="ltr">−2ⁿ⁻¹ … 2ⁿ⁻¹−1</code> | هم‌علامت ← علامت مخالف؛ یا <code dir="ltr">Cin ⊕ Cout = 1</code> | <code dir="ltr">(S − min) mod 2ⁿ + min</code> با <code dir="ltr">min = −2ⁿ⁻¹</code> |
| **ممیز شناور** | بر پایه نما | نمای نتیجه از بیشینه بیشتر شود | <code dir="ltr">±∞</code> |

### حساب در یک نگاه

| عملیات | اعداد صحیح | اعداد اعشاری |
|---|---|---|
| جمع | جمع‌کننده با رقم نقلی موجی؛ دور ریختن رقم نقلی نهایی | هم‌ترازی ← جمع ← نرمال‌سازی ← گرد کردن |
| تفریق | جمع با متمم دوی عدد کاهنده | هم‌ترازی ← تفریق ← نرمال‌سازی ← گرد کردن |
| ضرب | انتقال و جمع (یا Booth) | ضرب مانتیس‌ها، جمع نماها |
| تقسیم | انتقال و تفریق (با بازیابی باقی‌مانده) | تقسیم مانتیس‌ها، تفریق نماها |

### فیلدهای اعداد اعشاری

| قالب | S | E | M | بایاس | مقدار |
|---|---|---|---|---|---|
| 8 بیتی (آموزشی) | 1 | 3 | 4 | 3 | <code dir="ltr">(−1)^s × 1.M × 2^(e−3)</code> |
| IEEE 754 دقت تک | 1 | 8 | 23 | 127 | <code dir="ltr">(−1)^s × 1.M × 2^(e−127)</code> |
| IEEE 754 دقت دوگانه | 1 | 11 | 52 | 1023 | <code dir="ltr">(−1)^s × 1.M × 2^(e−1023)</code> |

---

> ✅ **تصویر کلی:** هر عدد در کامپیوتر در نهایت الگویی از بیت‌هاست و مبناها فقط روش‌های مختلف *انسانی* برای خواندن همان الگو هستند. متمم دو تفریق را «رایگان» می‌کند چون از همان جمع‌کننده استفاده می‌کند. ممیز شناور دقت را با بازه پویای عظیم معاوضه می‌کند. و سرریز در اعداد صحیح باید دقیق فهمیده شود: در سخت‌افزار رفتاری چرخشی و کاملاً تعریف‌شده است، اما در زبانی مثل C سرریز علامت‌دار رفتار تعریف‌نشده است. در اعداد علامت‌دار فقط قاعده «هم‌علامت ← علامت مخالف» (یا <span dir="ltr">Cin ⊕ Cout</span>) سرریز را نشان می‌دهد، نه رقم نقلی خروجی. در ممیز شناور هم سرریز به بی‌نهایت ختم می‌شود، نه چرخش.