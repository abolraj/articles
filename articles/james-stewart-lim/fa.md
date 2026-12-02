---
title: مرجع کامل حد — حساب دیفرانسیل و انتگرال ۱، فصل ۲ استوارت
date: 2026-12-02
excerpt: حد استوارت حسابان
---

# 📘 راهنمای کامل حدها — حساب دیفرانسیل و انتگرال استوارت، فصل ۲

> *«حد می‌پرسد \( f(x) \) به کجا می‌رود — مقدار تابع در خود \( x = a \) هرگز مهم نیست.»*

این مقاله قوانین، تکنیک‌ها، نکته‌ها، ترفندها و هشدارهای اصلی **حد** را از کتاب *حساب دیفرانسیل و انتگرال* جیمز استوارت گردآوری می‌کند، همراه با مسائل حل‌شده و مسائلی از دانشگاه‌های معروف.

> ⚠️ **تصحیح مهم:**  
> \[
> \lim_{x\to 1}(3x-1)=2,
> \]
> **نه** \(1\). عبارت \(\lim_{x\to1}(3x-1)=1\) نادرست است. انتخاب \(\delta=\varepsilon/3\) برای اثبات حد صحیح \(L=2\) به کار می‌رود.

> 📌 **یادداشت درباره روش:** در هیچ جای این مقاله از قاعده هوپیتال استفاده نشده است. استوارت آن را در فصل ۴ و پس از مشتق‌ها معرفی می‌کند. تمام حدهای اینجا فقط با تکنیک‌های فصل ۲ حل شده‌اند: جبر، تحلیل یک‌طرفه، قضیه فشردگی و حد در بی‌نهایت.

---

## 🧭 ۱. ایده شهودی حد

\[
\lim_{x\to a} f(x)=L
\]

یعنی: هرگاه \(x\) به \(a\) به‌طور دلخواه نزدیک شود ولی \(x\neq a\)، مقدار \(f(x)\) به‌طور دلخواه به \(L\) نزدیک می‌شود. تابع **لازم نیست** در \(x=a\) تعریف شده باشد.

### ۱.۱ حدهای یک‌طرفه

| نماد | معنا |
|---|---|
| \(\lim_{x\to a^-} f(x)\) | حد چپ: \(x\) از پایین به \(a\) نزدیک می‌شود |
| \(\lim_{x\to a^+} f(x)\) | حد راست: \(x\) از بالا به \(a\) نزدیک می‌شود |

**معیار وجود حد:**

\[
\boxed{\lim_{x\to a} f(x)=L \iff \lim_{x\to a^-} f(x)=L \text{ و } \lim_{x\to a^+} f(x)=L}
\]

<svg style="direction:ltr" viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مجانب عمودی در x = a">
  <line x1="40" y1="230" x2="420" y2="230" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="30" x2="60" y2="250" stroke="currentColor" stroke-width="1.5"/>
  <line x1="230" y1="30" x2="230" y2="250" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="236" y="42" font-size="12" fill="currentColor">x = a</text>
  <path d="M 70 220 C 170 220 210 140 226 50" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 234 50 C 250 140 290 220 400 220" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="55" y="40" font-size="12" fill="currentColor">y</text>
  <text x="410" y="250" font-size="12" fill="currentColor">x</text>
  <text x="220" y="265" font-size="11" fill="currentColor" text-anchor="middle">lim f(x) = ∞ وقتی x → a</text>
</svg>

### ۱.۲ حدهای بی‌نهایت و مجانب‌های عمودی

اگر \(f(x)\) بدون کران رشد کند وقتی \(x\to a\)، می‌نویسیم

\[
\lim_{x\to a} f(x)=\infty \quad \text{یا}\quad -\infty.
\]

**معنای دقیق.** \(\displaystyle \lim_{x\to a} f(x)=\infty\) یعنی: برای هر \(M>0\) یک \(\delta>0\) وجود دارد چنان‌که

\[
0<|x-a|<\delta \implies f(x)>M.
\]

این **به معنی وجود حد به‌عنوان یک عدد نیست** — بلکه روش خاصی از **وجود نداشتن** حد را توصیف می‌کند.

**مجانب عمودی.** خط \(x=a\) مجانب عمودی منحنی \(y=f(x)\) است هرگاه یکی از حالت‌های زیر برقرار باشد:

\[
\lim_{x\to a^-}f(x)=\pm\infty,\qquad
\lim_{x\to a^+}f(x)=\pm\infty,\qquad
\lim_{x\to a}f(x)=\pm\infty.
\]

**پنج حد بی‌نهایت که ارزش حفظ کردن دارند:**

| حد | مقدار |
|---|---|
| \(\lim_{x\to 0^+}\dfrac{1}{x}\) | \(+\infty\) |
| \(\lim_{x\to 0^-}\dfrac{1}{x}\) | \(-\infty\) |
| \(\lim_{x\to 0}\dfrac{1}{x^2}\) | \(+\infty\) |
| \(\lim_{x\to 0^+}\ln x\) | \(-\infty\) |
| \(\lim_{x\to (\pi/2)^-}\tan x\) | \(+\infty\) |

#### قوانین حدهای بی‌نهایت

فرض‌های ستون چپ برقرار باشند؛ نتیجه در ستون راست حاصل می‌شود.

| فرض | نتیجه |
|---|---|
| \(\lim f=\infty,\ \lim g=L\) (متناهی) | \(\lim(f+g)=\infty\) |
| \(\lim f=\infty,\ \lim g=\infty\) | \(\lim(f+g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L>0\) | \(\lim(f\cdot g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L<0\) | \(\lim(f\cdot g)=-\infty\) |
| \(\lim f=\infty,\ \lim g=\infty\) | \(\lim(f\cdot g)=\infty\) |
| \(\lim f=\infty,\ \lim g=L\) (متناهی) | \(\lim\dfrac{g}{f}=0\) |
| \(\lim f=L\neq 0,\ \lim g=0,\ g>0\) نزدیک \(a\) | \(\lim\dfrac{f}{g}=\infty\) اگر \(L>0\)؛ \(-\infty\) اگر \(L<0\) |
| \(\lim f=L\neq 0,\ \lim g=0,\ g<0\) نزدیک \(a\) | \(\lim\dfrac{f}{g}=-\infty\) اگر \(L>0\)؛ \(\infty\) اگر \(L<0\) |

**مثال‌ها.**

\[
\lim_{x\to 2^+}\frac{x+1}{x-2}=+\infty
\quad(\text{صورت}\to 3>0,\ \text{مخرج}\to 0^+)
\]

\[
\lim_{x\to 2^-}\frac{x+1}{x-2}=-\infty
\quad(\text{مخرج}\to 0^-)
\]

> ❗ **سه صورت مبهم که با حدهای بی‌نهایت مکرراً ظاهر می‌شوند:**
> \[
> \infty-\infty,\qquad 0\cdot\infty,\qquad \frac{\infty}{\infty}.
> \]
> هیچ‌کدام با قوانین بالا حل نمی‌شوند — باید جبر انجام دهید (تجزیه، گویا کردن، مخرج مشترک). برای نمونه، \(\infty-\infty\) **صفر نیست**، \(0\cdot\infty\) **صفر نیست** و \(\infty/\infty\) **یک نیست**.

---

## ⚖️ ۲. قوانین حد

فرض کنید \(\lim_{x\to a} f(x)\) و \(\lim_{x\to a} g(x)\) هر دو موجود باشند و \(c\) ثابت باشد.

| قانون | فرمول |
|---|---|
| جمع | \(\lim[f(x)+g(x)]=\lim f(x)+\lim g(x)\) |
| تفاضل | \(\lim[f(x)-g(x)]=\lim f(x)-\lim g(x)\) |
| ضریب ثابت | \(\lim[c f(x)]=c\lim f(x)\) |
| ضرب | \(\lim[f(x)g(x)]=\lim f(x)\cdot\lim g(x)\) |
| تقسیم | \(\displaystyle \lim\frac{f(x)}{g(x)}=\frac{\lim f(x)}{\lim g(x)}\)، به شرط \(\lim g(x)\neq 0\) |
| توان | \(\lim[f(x)]^n=[\lim f(x)]^n\) |
| ریشه | \(\lim\sqrt[n]{f(x)}=\sqrt[n]{\lim f(x)}\) در صورت تعریف‌بودن |

**بیان کلامی استوارت:** حدِ جمع، جمعِ حدهاست؛ حدِ ضرب، ضربِ حدهاست؛ حدِ تقسیم، تقسیمِ حدهاست، به شرط آنکه حد مخرج صفر نباشد.

---

## 🛠️ ۳. تکنیک‌های محاسبه حد

### ۳.۱ جایگذاری مستقیم

اگر \(f\) در \(a\) پیوسته باشد، آنگاه

\[
\lim_{x\to a} f(x)=f(a).
\]

همیشه اول این را امتحان کنید.

### ۳.۲ تجزیه و ساده‌سازی

اگر جایگذاری مستقیم \(0/0\) بدهد، صورت و مخرج را تجزیه کرده و عامل مشکل‌ساز را ساده کنید.

**مثال:**

\[
\lim_{x\to 3}\frac{x^2-9}{x-3}
=\lim_{x\to 3}\frac{(x-3)(x+3)}{x-3}
=\lim_{x\to 3}(x+3)=6.
\]

### ۳.۳ گویا کردن

هرگاه ریشه دوم ظاهر شود، صورت و مخرج را در مزدوج ضرب کنید.

**مثال:**

\[
\lim_{t\to 0}\frac{\sqrt{t+9}-3}{t}
=\lim_{t\to 0}\frac{1}{\sqrt{t+9}+3}
=\frac16.
\]

### ۳.۴ قضیه فشردگی

اگر

\[
f(x)\le g(x)\le h(x)
\]

نزدیک \(a\)، و

\[
\lim_{x\to a}f(x)=\lim_{x\to a}h(x)=L,
\]

آنگاه

\[
\lim_{x\to a}g(x)=L.
\]

<svg style="direction:ltr" viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="قضیه فشردگی: g بین f و h محصور شده است">
  <line x1="50" y1="240" x2="420" y2="240" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="30" x2="60" y2="260" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 110 50 Q 230 230 350 50" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/>
  <path d="M 110 230 Q 230 50 350 230" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 4"/>
  <line x1="110" y1="140" x2="350" y2="140" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="230" cy="140" r="3.5" fill="currentColor"/>
  <text x="236" y="135" font-size="11" fill="currentColor">(a, L)</text>
  <text x="355" y="45" font-size="12" fill="currentColor">h(x)</text>
  <text x="355" y="145" font-size="12" fill="currentColor">g(x)</text>
  <text x="355" y="235" font-size="12" fill="currentColor">f(x)</text>
  <text x="55" y="40" font-size="12" fill="currentColor">y</text>
  <text x="410" y="258" font-size="12" fill="currentColor">x</text>
  <text x="230" y="272" font-size="11" fill="currentColor" text-anchor="middle">f ≤ g ≤ h و lim f = lim h = L ⇒ lim g = L</text>
</svg>

**کاربرد کلاسیک:**

\[
\lim_{x\to 0}x^2\sin\frac1x=0
\]

زیرا

\[
-x^2\le x^2\sin\frac1x\le x^2.
\]

---

## 🎯 ۴. تعریف دقیق حد

\[
\boxed{
\lim_{x\to a}f(x)=L
\iff
\forall \varepsilon>0,\ \exists \delta>0
\text{ چنان‌که }
0<|x-a|<\delta \implies |f(x)-L|<\varepsilon
}
\]

**چگونه \(\delta\) را پیدا کنیم:** ابتدا کار پیش‌نویس انجام دهید. از هدف \(|f(x)-L|<\varepsilon\) شروع کنید و آن را به شکل \(|x-a|<\text{چیزی}\) درآورید، سپس \(\delta\) را همان «چیزی» (یا مقدار کوچک‌ترِ مطمئن) انتخاب کنید.

<svg style="direction:ltr" viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="تعریف اپسیلون-دلتا با یک خط">
  <line x1="60" y1="280" x2="440" y2="280" stroke="currentColor" stroke-width="1.5"/>
  <line x1="80" y1="40" x2="80" y2="300" stroke="currentColor" stroke-width="1.5"/>
  <rect x="80" y="100" width="360" height="80" fill="currentColor" fill-opacity="0.08" stroke="none"/>
  <line x1="80" y1="100" x2="440" y2="100" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <line x1="80" y1="180" x2="440" y2="180" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <text x="445" y="98" font-size="11" fill="currentColor">L + ε</text>
  <text x="445" y="184" font-size="11" fill="currentColor">L − ε</text>
  <rect x="200" y="40" width="80" height="240" fill="currentColor" fill-opacity="0.08" stroke="none"/>
  <line x1="200" y1="40" x2="200" y2="280" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <line x1="280" y1="40" x2="280" y2="280" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/>
  <text x="192" y="34" font-size="11" fill="currentColor">a − δ</text>
  <text x="278" y="34" font-size="11" fill="currentColor">a + δ</text>
  <line x1="140" y1="240" x2="340" y2="40" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="240" cy="140" r="4" fill="currentColor"/>
  <text x="246" y="134" font-size="12" fill="currentColor">(a, L)</text>
  <text x="75" y="50" font-size="12" fill="currentColor">y</text>
  <text x="432" y="300" font-size="12" fill="currentColor">x</text>
  <text x="240" y="330" font-size="11" fill="currentColor" text-anchor="middle">خط دقیقاً در x = a ± δ از نوار افقی خارج می‌شود</text>
</svg>

تصویر نشان می‌دهد: نوار عمودی \([a-\delta, a+\delta]\) به‌اندازه کافی پهن است که نمودار درون آن، در نوار افقی \([L-\varepsilon, L+\varepsilon]\) باقی بماند.

### اثبات نمونه: \(\displaystyle \lim_{x\to 1}(3x-1)=2\)

**کار پیش‌نویس:**

\[
|(3x-1)-2|<\varepsilon
\implies |3x-3|<\varepsilon
\implies 3|x-1|<\varepsilon
\implies |x-1|<\frac{\varepsilon}{3}.
\]

پس \(\delta=\varepsilon/3\) را انتخاب می‌کنیم.

**اثبات رسمی.** فرض کنید \(\varepsilon>0\). انتخاب کنید \(\delta=\varepsilon/3\). اگر \(0<|x-1|<\delta\)، آنگاه

\[
|(3x-1)-2|
=|3x-3|
=3|x-1|
<3\delta
=3\left(\frac{\varepsilon}{3}\right)
=\varepsilon.
\]

بنابراین،

\[
\boxed{\lim_{x\to 1}(3x-1)=2}.
\]

---

## 🔗 ۵. پیوستگی

تابع \(f\) در \(a\) **پیوسته** است اگر

\[
\lim_{x\to a}f(x)=f(a).
\]

این مستلزم سه شرط است:

1. \(f(a)\) تعریف شده باشد.
2. \(\lim_{x\to a}f(x)\) موجود باشد.
3. حد برابر \(f(a)\) باشد.

### قضیه مقدار میانی

اگر \(f\) روی \([a,b]\) پیوسته باشد و \(N\) بین \(f(a)\) و \(f(b)\) قرار گیرد، آنگاه \(c\in(a,b)\) وجود دارد چنان‌که

\[
f(c)=N.
\]

---

## 🌌 ۶. حد در بی‌نهایت و مجانب‌های افقی

### ۶.۰ تعریف

\[
\lim_{x\to\infty}f(x)=L
\]

یعنی: برای هر \(\varepsilon>0\) عددی مانند \(N\) وجود دارد چنان‌که

\[
x>N \implies |f(x)-L|<\varepsilon.
\]

به‌طور مشابه، \(\displaystyle \lim_{x\to-\infty}f(x)=L\) یعنی: برای هر \(\varepsilon>0\) عددی مانند \(N\) وجود دارد چنان‌که \(x<N\implies |f(x)-L|<\varepsilon\).

**مجانب افقی.** خط \(y=L\) مجانب افقی منحنی \(y=f(x)\) است اگر

\[
\lim_{x\to\infty}f(x)=L
\quad\text{یا}\quad
\lim_{x\to-\infty}f(x)=L.
\]

یک تابع می‌تواند **حداکثر دو** مجانب افقی داشته باشد (یکی برای هر جهت).

<svg style="direction:ltr" viewBox="0 0 440 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مجانب افقی y = L">
  <line x1="40" y1="220" x2="430" y2="220" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="20" x2="60" y2="240" stroke="currentColor" stroke-width="1.5"/>
  <line x1="60" y1="90" x2="430" y2="90" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="434" y="94" font-size="12" fill="currentColor">y = L</text>
  <path d="M 60 200 C 140 195 220 150 300 105 C 340 96 380 92 425 90" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <text x="52" y="30" font-size="12" fill="currentColor">y</text>
  <text x="425" y="238" font-size="12" fill="currentColor">x</text>
  <text x="250" y="252" font-size="11" fill="currentColor" text-anchor="middle">lim f(x) = L وقتی x → ∞</text>
</svg>

### ۶.۱ قوانین حد در بی‌نهایت

اگر \(\lim_{x\to\infty}f(x)=L\) و \(\lim_{x\to\infty}g(x)=M\) هر دو **موجود** (و متناهی) باشند، تمام قوانین حد از بخش ۲ بدون تغییر برقرار می‌مانند:

| قانون | نتیجه |
|---|---|
| جمع | \(L+M\) |
| تفاضل | \(L-M\) |
| ضریب ثابت | \(cL\) |
| ضرب | \(LM\) |
| تقسیم | \(L/M\) به شرط \(M\neq 0\) |
| توان | \(L^n\) |
| ریشه | \(\sqrt[n]{L}\) در صورت تعریف‌بودن |

همین قوانین عیناً برای \(x\to-\infty\) برقرارند.

### ۶.۲ حدهای پایه در بی‌نهایت

برای \(r>0\) (به شرط تعریف‌شدن \(x^r\) برای \(|x|\) بزرگ):

\[
\lim_{x\to\infty}\frac{1}{x^r}=0,
\qquad
\lim_{x\to-\infty}\frac{1}{x^r}=0.
\]

(دومی هرگاه \(x^r\) برای \(x\) منفی بزرگ تعریف شود، مثلاً \(r=p/q\) با \(q\) فرد.)

برای \(r>0\):

\[
\lim_{x\to\infty}x^r=\infty,
\qquad
\lim_{x\to-\infty}x^r=
\begin{cases}
+\infty, & r \text{ زوج، یا } r=p/q \text{ با } p \text{ زوج (پس از ساده‌سازی)},\\
-\infty, & r \text{ فرد}.
\end{cases}
\]

**حدهای متعالی که ارزش حفظ کردن دارند:**

| حد | مقدار |
|---|---|
| \(\lim_{x\to\infty}e^x\) | \(+\infty\) |
| \(\lim_{x\to-\infty}e^x\) | \(0\) |
| \(\lim_{x\to\infty}e^{-x}\) | \(0\) |
| \(\lim_{x\to-\infty}e^{-x}\) | \(+\infty\) |
| \(\lim_{x\to\infty}\ln x\) | \(+\infty\) |
| \(\lim_{x\to 0^+}\ln x\) | \(-\infty\) |
| \(\lim_{x\to\infty}\arctan x\) | \(\pi/2\) |
| \(\lim_{x\to-\infty}\arctan x\) | \(-\pi/2\) |

### ۶.۳ تکنیک: تقسیم بر بزرگ‌ترین توان

برای توابع گویا، صورت و مخرج را بر \(x^n\) تقسیم کنید که \(n\) بزرگ‌ترین توان \(x\) در مخرج است، سپس از \(\lim_{x\to\pm\infty}1/x^r=0\) استفاده کنید.

**مثال.**

\[
\lim_{x\to\infty}\frac{3x^2-x+2}{5x^2+4x-1}
=\lim_{x\to\infty}\frac{3-\tfrac{1}{x}+\tfrac{2}{x^2}}{5+\tfrac{4}{x}-\tfrac{1}{x^2}}
=\frac{3}{5}.
\]

### ۶.۴ رفتار انتهایی توابع گویا

| مقایسه درجات | حد وقتی \(x\to\pm\infty\) |
|---|---|
| درجه(صورت) < درجه(مخرج) | \(0\) |
| درجه(صورت) = درجه(مخرج) | نسبت ضرایب پیشرو |
| درجه(صورت) > درجه(مخرج) | \(\pm\infty\) (علامت از جمله‌های پیشرو) |

### ۶.۵ قضیه فشردگی در بی‌نهایت

اگر

\[
f(x)\le g(x)\le h(x)\quad \text{برای همه } x>N
\]

و

\[
\lim_{x\to\infty}f(x)=\lim_{x\to\infty}h(x)=L,
\]

آنگاه

\[
\lim_{x\to\infty}g(x)=L.
\]

همین برای \(x\to-\infty\) با «برای همه \(x<N\)» برقرار است.

**مثال.** چون برای \(x>0\) داریم \(-1/x\le (\sin x)/x\le 1/x\) و هر دو تابع بیرونی \(\to 0\)، پس

\[
\lim_{x\to\infty}\frac{\sin x}{x}=0.
\]

### ۶.۶ حدهای بی‌نهایت در بی‌نهایت

اگر \(f(x)\) بدون کران رشد کند وقتی \(x\to\infty\)، می‌نویسیم

\[
\lim_{x\to\infty}f(x)=\infty,
\]

یعنی: برای هر \(M>0\) عددی مانند \(N\) وجود دارد چنان‌که \(x>N\implies f(x)>M\).

**نمونه‌های استاندارد:**

\[
\lim_{x\to\infty}x^n=\infty \quad (n>0),
\qquad
\lim_{x\to\infty}e^x=\infty,
\qquad
\lim_{x\to\infty}\ln x=\infty.
\]

قوانین حدهای بی‌نهایت از بخش ۱.۲ عیناً برقرار می‌مانند، با جایگزینی «نزدیک \(a\)» با «به‌طور پایدار برای \(x\) بزرگ».

### ۶.۷ صورت‌های مبهم در بی‌نهایت

صورت‌های مبهم اصلی که وقتی \(x\to\pm\infty\) رخ می‌دهند:

\[
\frac{\infty}{\infty},\qquad \infty-\infty,\qquad 0\cdot\infty.
\]

**راهبردهای حل:**

| صورت | راهبرد |
|---|---|
| \(\infty/\infty\) | تقسیم بر بزرگ‌ترین توان؛ استفاده از جبر |
| \(\infty-\infty\) | تجزیه، گویا کردن، یا مخرج مشترک |
| \(0\cdot\infty\) | بازنویسی به‌صورت کسری برای رسیدن به \(0/0\) یا \(\infty/\infty\) |

### ۶.۸ مثال‌های حل‌شده

**مثال ۱ (گویا).**

\[
\lim_{x\to\infty}\frac{3x^2-x+2}{5x^2+4x-1}=\frac{3}{5}.
\]

**مثال ۲ (تفاضل رادیکالی).**

\[
\lim_{x\to\infty}\left(\sqrt{x^2+1}-x\right)
=\lim_{x\to\infty}\frac{1}{\sqrt{x^2+1}+x}=0.
\]

**مثال ۳ (بی‌نهایت منفی، علامت مهم است).**

\[
\lim_{x\to-\infty}\left(\sqrt{x^2+x+1}+x\right)
=\lim_{x\to-\infty}\frac{x+1}{\sqrt{x^2+x+1}-x}.
\]

برای \(x\to-\infty\): صورت \(\sim x\) و مخرج \(\sim |x|-x=-2x\)، پس حد برابر است با

\[
\frac{x}{-2x}=-\frac12.
\]

**مثال ۴ (\(\infty-\infty\)).**

\[
\lim_{x\to 0^+}\left(\frac{1}{x}-\frac{1}{x^2}\right)
=\lim_{x\to 0^+}\frac{x-1}{x^2}=-\infty,
\]

زیرا صورت \(\to -1<0\) و مخرج \(\to 0^+\).

---

## 💡 ۷. نکته‌ها، ترفندها و اشتباهات رایج

| # | نکته / ترفند |
|---|---|
| ۱ | برای اثبات‌های \(\varepsilon\)-\(\delta\)، اول کار پیش‌نویس انجام دهید. |
| ۲ | اول جایگذاری مستقیم را امتحان کنید. |
| ۳ | اگر \(0/0\) گرفتید، تجزیه کنید، گویا کنید یا ساده کنید. |
| ۴ | برای ریشه‌ها، در مزدوج ضرب کنید. |
| ۵ | پیش از نتیجه‌گیری درباره وجود حد دوطرفه، هر دو حد یک‌طرفه را بررسی کنید. |
| ۶ | برای توابع نوسانی مانند \(\sin(1/x)\) از قضیه فشردگی استفاده کنید. |
| ۷ | برای حد در بی‌نهایت، بر بزرگ‌ترین توان \(x\) تقسیم کنید. |
| ۸ | برای \(x\to-\infty\) با \(\sqrt{x^2}\)، جایگزین کنید \(\sqrt{x^2}=|x|=-x\). |
| ۹ | برای \(\infty-\infty\)، پیش از گرفتن حد گویا کنید یا کسرها را جمع کنید. |

### اشتباهات رایج

- این تصور که حد برابر مقدار تابع است.
- استفاده از قانون تقسیم وقتی حد مخرج صفر است.
- فراموش‌کردن بررسی حدهای یک‌طرفه.
- برخورد با \(0/0\)، \(\infty-\infty\)، \(0\cdot\infty\) یا \(\infty/\infty\) به‌عنوان پاسخ نهایی.
- فراموش‌کردن اینکه \(\delta\) به \(\varepsilon\) وابسته است.
- نوشتن \(\sqrt{x^2}=x\) وقتی \(x<0\) (در حالی که برابر \(|x|=-x\) است).

---

## 🧩 ۸. دوازده مسئله چالشی

### مسئله ۱ — دو دایره و محل برخورد حدی با محور \(x\)

فرض کنید

\[
C:\ x^2+y^2=r^2,
\qquad
C':\ (x-1)^2+y^2=1.
\]

نقطه \(P=(0,r)\) روی \(C\) است. نقطه \(Q\)، محل برخورد دو دایره در بالای محور \(x\) است. خط \(PQ\) محور \(x\) را در نقطه \((R,0)\) قطع می‌کند. مقدار

\[
\lim_{r\to0^+} R
\]

را بیابید.

<svg style="direction:ltr" viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="دو دایره C و C پریم، نقاط P و Q، خط PQ امتدادیافته تا محور x در R که به ۴ میل می‌کند">
  <line x1="10" y1="200" x2="550" y2="200" stroke="currentColor" stroke-width="1.5"/>
  <line x1="140" y1="20" x2="140" y2="330" stroke="currentColor" stroke-width="1.5"/>
  <text x="553" y="196" font-size="13" fill="currentColor">x</text>
  <text x="146" y="26" font-size="13" fill="currentColor">y</text>

  <line x1="500" y1="195" x2="500" y2="205" stroke="currentColor" stroke-width="1.5"/>
  <text x="500" y="222" font-size="11" fill="currentColor" text-anchor="middle">?</text>

  <circle cx="140" cy="200" r="90" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="150" y="85" font-size="11" fill="currentColor">C: x² + y² = r²</text>

  <circle cx="230" cy="200" r="90" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="286" y="112" font-size="11" fill="currentColor">C': (x−1)² + y² = 1</text>

  <line x1="140" y1="110" x2="545" y2="218" stroke="currentColor" stroke-width="1.8"/>

  <circle cx="140" cy="200" r="2.5" fill="currentColor"/>
  <text x="116" y="215" font-size="12" fill="currentColor">O</text>

  <circle cx="140" cy="110" r="4.5" fill="currentColor"/>
  <text x="148" y="104" font-size="12" fill="currentColor">P(0, r)</text>

  <circle cx="185" cy="122" r="4.5" fill="currentColor"/>
  <text x="192" y="118" font-size="12" fill="currentColor">Q</text>

  <circle cx="476" cy="200" r="4.5" fill="currentColor"/>
  <text x="480" y="190" font-size="12" fill="currentColor">R</text>

  <text x="280" y="325" font-size="12" fill="currentColor" text-anchor="middle">وقتی r → ۰⁺، R → ۴</text>
</svg>

<details>
<summary>نمایش پاسخ</summary>

از \(C'\):

\[
(x-1)^2+y^2=1
\implies x^2-2x+1+y^2=1
\implies x^2+y^2=2x.
\]

روی \(C\) داریم \(x^2+y^2=r^2\). پس

\[
r^2=2x
\implies x_Q=\frac{r^2}{2}.
\]

آنگاه

\[
y_Q^2=r^2-x_Q^2
=r^2-\frac{r^4}{4}
=r^2\left(1-\frac{r^2}{4}\right).
\]

چون \(Q\) بالای محور \(x\) است،

\[
Q=\left(\frac{r^2}{2},\ r\sqrt{1-\frac{r^2}{4}}\right).
\]

شیب \(PQ\):

\[
m=\frac{y_Q-r}{x_Q-0}
=
\frac{2}{r}\left(\sqrt{1-\frac{r^2}{4}}-1\right).
\]

خط گذرنده از \(P=(0,r)\): \(y-r=mx\). با \(y=0\):

\[
R=-\frac{r}{m}
=
\frac{r^2}{2\left(1-\sqrt{1-\frac{r^2}{4}}\right)}.
\]

با گویا کردن:

\[
R
=
2\left(1+\sqrt{1-\frac{r^2}{4}}\right).
\]

در نتیجه

\[
\lim_{r\to0^+}R
=
2(1+1)
=
\boxed{4}.
\]

</details>

---

### مسئله ۲ — عمودمنصف \(OP\) روی منحنی \(y=x^2\)

فرض کنید \(P=(x,x^2)\) روی \(y=x^2\) و \(O=(0,0)\). خطی از وسط \(OP\) عمود بر \(OP\) رسم می‌کنیم. این خط محور \(y\) را در \((0,b)\) قطع می‌کند. مقدار

\[
\lim_{x\to0} b
\]

را بیابید.

<svg style="direction:ltr" viewBox="0 0 540 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="سهمی y=x²، پاره‌خط OP، وسط M، عمودمنصف که محور y را در b قطع می‌کند و به ۱/۲ میل می‌کند">
  <line x1="20" y1="340" x2="520" y2="340" stroke="currentColor" stroke-width="1.5"/>
  <line x1="100" y1="20" x2="100" y2="400" stroke="currentColor" stroke-width="1.5"/>
  <text x="523" y="336" font-size="13" fill="currentColor">x</text>
  <text x="106" y="26" font-size="13" fill="currentColor">y</text>

  <line x1="20" y1="240" x2="520" y2="240" stroke="currentColor" stroke-width="1.2" stroke-dasharray="6 4"/>
  <text x="503" y="224" font-size="11" fill="currentColor">y = ۱/۲</text>

  <polyline points="100,340 120,338 140,332 160,322 180,308 200,290 220,268 240,242 260,212 280,178 300,140 320,98 340,52 350,28" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="356" y="32" font-size="11" fill="currentColor">y = x²</text>

  <line x1="100" y1="340" x2="300" y2="140" stroke="currentColor" stroke-width="2"/>

  <line x1="50" y1="90" x2="320" y2="360" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 4"/>

  <circle cx="100" cy="340" r="3" fill="currentColor"/>
  <text x="80" y="358" font-size="12" fill="currentColor">O</text>

  <circle cx="300" cy="140" r="4.5" fill="currentColor"/>
  <text x="306" y="135" font-size="12" fill="currentColor">P(x, x²)</text>

  <circle cx="200" cy="240" r="4.5" fill="currentColor"/>
  <text x="206" y="256" font-size="12" fill="currentColor">M</text>

  <circle cx="100" cy="140" r="4.5" fill="currentColor"/>
  <text x="108" y="135" font-size="12" fill="currentColor">(0, b)</text>

  <text x="270" y="398" font-size="12" fill="currentColor" text-anchor="middle">وقتی x → ۰، عرض از مبدأ b → ۱/۲</text>
</svg>

<details>
<summary>نمایش پاسخ</summary>

وسط \(OP\):

\[
M=\left(\frac{x}{2},\frac{x^2}{2}\right).
\]

شیب \(OP\): \(m_{OP}=x\)، پس شیب عمود \(m_\perp=-1/x\). خط عمود از \(M\):

\[
y-\frac{x^2}{2}
=
-\frac1x\left(X-\frac{x}{2}\right).
\]

روی محور \(y\)، \(X=0\):

\[
b-\frac{x^2}{2}
=
\frac12
\implies
b=\frac{1+x^2}{2}.
\]

در نتیجه

\[
\lim_{x\to0}b
=
\boxed{\frac12}.
\]

</details>

---

### مسئله ۳ — حد یک‌طرفه تکه‌ای

فرض کنید

\[
f(x)=
\begin{cases}
1, & -1<x<0,\\[4pt]
\dfrac{x^2}{x+1}, & 0<x\le 1,\\[6pt]
x+1, & x>1.
\end{cases}
\]

\(\lim_{x\to0^-}f(x)\)، \(\lim_{x\to0^+}f(x)\) را بیابید و تصمیم بگیرید آیا \(\lim_{x\to0}f(x)\) موجود است.

<details>
<summary>نمایش پاسخ</summary>

\[
\lim_{x\to0^-}f(x)=1,
\qquad
\lim_{x\to0^+}f(x)=\frac{0^2}{0+1}=0.
\]

چون \(1\neq 0\)، حد دوطرفه **وجود ندارد**.

</details>

---

### مسئله ۴ — قضیه فشردگی

محاسبه کنید

\[
\lim_{x\to0^+}\sqrt{x}\,e^{\sin(1/x)}.
\]

<details>
<summary>نمایش پاسخ</summary>

چون \(-1\le \sin(1/x)\le 1\)،

\[
e^{-1}\le e^{\sin(1/x)}\le e.
\]

بنابراین

\[
e^{-1}\sqrt{x}\le \sqrt{x}\,e^{\sin(1/x)}\le e\sqrt{x}.
\]

هر دو تابع بیرونی وقتی \(x\to0^+\) به \(0\) میل می‌کنند. طبق قضیه فشردگی،

\[
\boxed{0}.
\]

</details>

---

### مسئله ۵ — گویا کردن ریشه سوم

محاسبه کنید

\[
\lim_{x\to8}\frac{\sqrt[3]{x}-2}{x-8}.
\]

<details>
<summary>نمایش پاسخ</summary>

از اتحاد \(a^3-b^3=(a-b)(a^2+ab+b^2)\) با \(a=\sqrt[3]{x}\) و \(b=2\):

\[
\frac{\sqrt[3]{x}-2}{x-8}
=
\frac{1}{\sqrt[3]{x^2}+2\sqrt[3]{x}+4}
\to \frac{1}{4+4+4}
=
\boxed{\frac{1}{12}}.
\]

</details>

---

### مسئله ۶ — حد در بی‌نهایت منفی

محاسبه کنید

\[
\lim_{x\to-\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right).
\]

<details>
<summary>نمایش پاسخ</summary>

گویا کنید:

\[
\sqrt{x^2+x}-\sqrt{x^2-x}
=
\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}.
\]

برای \(x<0\)، \(\sqrt{x^2}=|x|=-x\). تقسیم بر \(-x\):

\[
\frac{2x/(-x)}{\sqrt{1+1/x}+\sqrt{1-1/x}}
=
\frac{-2}{1+1}
=
\boxed{-1}.
\]

</details>

---

### مسئله ۷ — یافتن پارامتر

\(b\) را طوری بیابید که

\[
\lim_{x\to-2}\frac{3x^2+15x+18}{x^2+bx-2}=-1.
\]

<details>
<summary>نمایش پاسخ</summary>

صورت:

\[
3x^2+15x+18=3(x+2)(x+3).
\]

مخرج باید عامل \(x+2\) داشته باشد: \((x+2)(x+c)\). مقایسه جمله‌های ثابت: \(2c=-2\Rightarrow c=-1\). جمله‌های خطی: \(c+2=b\Rightarrow b=1\). (بررسی: \((x+2)(x-1)=x^2+x-2\).)

آنگاه

\[
\lim_{x\to-2}\frac{3(x+2)(x+3)}{(x+2)(x-1)}
=
\frac{3}{-3}
=
-1.
\]

پس

\[
\boxed{b=1}.
\]

</details>

---

### مسئله ۸ — حد مثلثاتی در بی‌نهایت

محاسبه کنید

\[
\lim_{x\to\infty}x\sin\frac{1}{x}.
\]

<details>
<summary>نمایش پاسخ</summary>

قرار دهید \(u=1/x\). وقتی \(x\to\infty\)، \(u\to0^+\). آنگاه

\[
x\sin\frac{1}{x}
=
\frac{\sin u}{u}
\to 1.
\]

پس

\[
\boxed{1}.
\]

</details>

---

### مسئله ۹ — حد شامل \(1-\cos\)

محاسبه کنید

\[
\lim_{x\to0}\frac{1-\cos x}{x^2}.
\]

<details>
<summary>نمایش پاسخ</summary>

ضرب در \(1+\cos x\):

\[
\frac{1-\cos x}{x^2}
=
\left(\frac{\sin x}{x}\right)^{\!2}\cdot\frac{1}{1+\cos x}
\to 1\cdot\frac12
=
\boxed{\frac{1}{2}}.
\]

</details>

---

### مسئله ۱۰ — حد مثلثاتی

محاسبه کنید

\[
\lim_{x\to0}\frac{\sin 7x}{x}.
\]

<details>
<summary>نمایش پاسخ</summary>

\[
\frac{\sin 7x}{x}
=
7\cdot \frac{\sin 7x}{7x}
\to 7.
\]

پس

\[
\boxed{7}.
\]

</details>

---

### مسئله ۱۱ — قدر مطلق

محاسبه کنید

\[
\lim_{x\to0}\frac{|x|}{x}.
\]

<details>
<summary>نمایش پاسخ</summary>

برای \(x>0\): \(|x|/x=1\). برای \(x<0\): \(|x|/x=-1\). حدهای یک‌طرفه متفاوت‌اند، پس حد **وجود ندارد**.

</details>

---

### مسئله ۱۲ — اثبات \(\varepsilon\)-\(\delta\) برای تابع درجه دوم

ثابت کنید

\[
\lim_{x\to3}(x^2-2x)=3.
\]

<details>
<summary>نمایش پاسخ</summary>

تجزیه:

\[
|x^2-2x-3|
=
|(x-3)(x+1)|
=
|x-3||x+1|.
\]

ابتدا \(|x-3|<1\) را تحمیل کنید. آنگاه \(2<x<4\) و \(|x+1|<5\). انتخاب

\[
\delta=\min\left(1,\frac{\varepsilon}{5}\right).
\]

اگر \(0<|x-3|<\delta\):

\[
|x^2-2x-3|
<
5\cdot\frac{\varepsilon}{5}
=
\varepsilon.
\]

پس

\[
\boxed{\lim_{x\to3}(x^2-2x)=3}.
\]

</details>

---

## 🏛️ ۹. سه مسئله از دانشگاه‌های معروف

### 🏛️ MIT — حساب دیفرانسیل و انتگرال تک‌متغیره ۱۸.۰۱

با استفاده از تعریف \(\varepsilon\)-\(\delta\) ثابت کنید

\[
\lim_{x\to4}(x+2)=6.
\]

<details>
<summary>نمایش پاسخ</summary>

فرض کنید \(\varepsilon>0\). انتخاب کنید \(\delta=\varepsilon\). اگر

\[
0<|x-4|<\delta,
\]

آنگاه

\[
|(x+2)-6|
=
|x-4|
<
\delta
=
\varepsilon.
\]

بنابراین،

\[
\boxed{\lim_{x\to4}(x+2)=6}.
\]

</details>

---

### 🏛️ دانشگاه UC Berkeley — ریاضی ۱A حسابان

محاسبه کنید

\[
\lim_{x\to4}\frac{\frac{1}{\sqrt{x}}-\frac12}{x-4}.
\]

<details>
<summary>نمایش پاسخ</summary>

صورت را با مخرج مشترک بنویسید:

\[
\frac{\frac{1}{\sqrt{x}}-\frac12}{x-4}
=
\frac{2-\sqrt{x}}{2\sqrt{x}(x-4)}.
\]

در مزدوج \(2+\sqrt{x}\) ضرب کنید:

\[
=
\frac{4-x}{2\sqrt{x}(x-4)(2+\sqrt{x})}
=
\frac{-(x-4)}{2\sqrt{x}(x-4)(2+\sqrt{x})}
=
\frac{-1}{2\sqrt{x}(2+\sqrt{x})}.
\]

وقتی \(x\to4\)،

\[
\frac{-1}{2\cdot2\cdot(2+2)}
=
\boxed{-\frac{1}{16}}.
\]

</details>

---

### 🏛️ دانشگاه Simon Fraser — مجموعه آزمون نهایی حساب دیفرانسیل و انتگرال ۱

فرض کنید \(f(x)\) نزدیک \(x=4\) در نامساوی زیر صدق می‌کند:

\[
6-|x-4|\le f(x)\le 6+|x-4|.
\]

محاسبه کنید

\[
\lim_{x\to4}f(x).
\]

<details>
<summary>نمایش پاسخ</summary>

هر دو تابع بیرونی وقتی \(x\to4\) به \(6\) میل می‌کنند:

\[
\lim_{x\to4}\bigl(6-|x-4|\bigr)=6,
\qquad
\lim_{x\to4}\bigl(6+|x-4|\bigr)=6.
\]

طبق قضیه فشردگی،

\[
\boxed{\lim_{x\to4}f(x)=6}.
\]

</details>

---

## 📋 ۱۰. خلاصه مرجع سریع

| مفهوم | گزاره کلیدی |
|---|---|
| حد دوطرفه | \(\lim_{x\to a}f(x)=L\) |
| حدهای یک‌طرفه | \(\lim_{x\to a^-}f(x)=L\)، \(\lim_{x\to a^+}f(x)=L\) |
| معیار وجود | \(\lim_{x\to a}f(x)=L \iff \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L\) |
| حد بی‌نهایت در \(a\) | \(\lim_{x\to a}f(x)=\pm\infty\) ⇒ \(x=a\) مجانب عمودی |
| قوانین حد بی‌نهایت | \(\infty+L=\infty\)؛ \(\infty\cdot L=\operatorname{sgn}(L)\infty\)؛ \(L/\infty=0\)؛ \(L/0^+=\operatorname{sgn}(L)\infty\) |
| صورت‌های مبهم بی‌نهایت | \(\infty-\infty\)، \(0\cdot\infty\)، \(\infty/\infty\) (باید حل شوند) |
| تعریف دقیق | \(\forall\varepsilon>0,\exists\delta>0:0<|x-a|<\delta\implies|f(x)-L|<\varepsilon\) |
| جایگذاری مستقیم | اگر \(f\) در \(a\) پیوسته باشد، \(\lim_{x\to a}f(x)=f(a)\) |
| صورت مبهم | \(0/0\) یعنی جبر بیشتری لازم است |
| قضیه فشردگی | \(f\le g\le h\)، \(\lim f=\lim h=L\implies\lim g=L\) |
| پیوستگی در \(a\) | \(\lim_{x\to a}f(x)=f(a)\) |
| قضیه مقدار میانی | تابع پیوسته \(f\) همه مقادیر میانی را می‌گیرد |
| حد در بی‌نهایت | \(\lim_{x\to\infty}f(x)=L\) ⇒ \(y=L\) مجانب افقی |
| حد پایه در بی‌نهایت | \(\lim_{x\to\pm\infty}1/x^r=0\) برای \(r>0\) |
| قوانین حد در بی‌نهایت | مانند قوانین متناهی، به شرط وجود و متناهی‌بودن هر حد |
| فشردگی در بی‌نهایت | \(f\le g\le h\)، هر دو بیرونی \(\to L\) ⇒ \(g\to L\) |
| رفتار انتهایی | درجه(صورت) < درجه(مخرج) ⇒ ۰؛ برابر ⇒ نسبت ضرایب پیشرو؛ بزرگ‌تر ⇒ \(\pm\infty\) |
| مجانب افقی | \(y=L\) اگر \(\lim_{x\to\pm\infty}f(x)=L\) |
| مجانب عمودی | \(x=a\) اگر \(\lim_{x\to a}f(x)=\pm\infty\) |

> **برای دانشجویان مهندسی کامپیوتر:** حدها پایه مشتق، انتگرال، پیوستگی و روش‌های عددی‌اند. تعریف \(\varepsilon\)-\(\delta\) را زود بیاموزید — در ادامه راه ثمربخش خواهد بود.