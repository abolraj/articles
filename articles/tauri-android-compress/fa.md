---
title: Tauri + Android: بهینه‌سازی حجم APK
date: 2026-12-19
excerpt: یک روند کامل برای کاهش APK از ۱۵۰ مگابایت به ۴۰ مگابایت در Tauri v2 اندروید — شامل قوانین ProGuard برای رفع خطای ClassNotFoundException روی RustWebView و MainActivity.getPluginManager
---

# کوچک‌سازی APK اندروید Tauri: راهنمای عملی

یک راهنمای ساده برای کاهش APK اندروید Tauri v2 از **~۱۵۰ مگابایت به ~۴۰–۶۰ مگابایت** با استفاده از بیلد فقط aarch64، بهینه‌سازی Rust، R8 و strip باینری‌های نیتیو.

---

## چرا APK های Tauri بزرگ هستند

Tauri از WebView سیستم‌عامل استفاده می‌کند (عالی — بدون مرورگر داخلی)، اما APK هنوز به دلایل زیر بزرگ می‌شود:

- **چندین معماری CPU** که با هم بسته‌بندی می‌شوند (universal APK)
- **کتابخانه‌های نیتیو strip نشده** (جدول‌های نماد در `.so` باقی می‌مانند)
- **باینری Rust بهینه‌نشده**
- **کد Java/Kotlin minify نشده**
- **فایل‌های فرانت‌اند حجیم**

همه‌ی این‌ها قابل رفع هستند.

---

## گام ۱ — فقط برای aarch64 بیلد کنید

**مشکل:** به‌صورت پیش‌فرض Tauri یک *universal APK* می‌سازد که کتابخانه‌های نیتیو برای چهار معماری را در خود دارد. شما فقط به یکی نیاز دارید.

**راه‌حل:** پرچم `--target aarch64` را به بیلد پاس بدهید تا فقط برای گوشی‌های مدرن ساخته شود:

```bash
npx tauri android build --apk --target aarch64
```

**برای Google Play:** به‌جای APK از App Bundle استفاده کنید — Play Store آن را به‌صورت خودکار برای هر دستگاه تقسیم می‌کند:

```bash
npx tauri android build --aab --target aarch64
```

---

## گام ۲ — بهینه‌سازی پروفایل Release در Rust

کد Rust شما به `libapp_lib.so` کامپایل می‌شود. حجم آن به پروفایل release در Cargo بستگی دارد. این را به `src-tauri/Cargo.toml` اضافه کنید:

```toml
[profile.release]
codegen-units = 1      # بیشترین کاهش حجم — بهینه‌سازی کل برنامه
lto = false            # پس از codegen-units = 1، سود اضافی ناچیز است
opt-level = "z"        # بهینه‌سازی برای حجم، نه سرعت
strip = "symbols"      # حذف نمادها در زمان لینک
panic = "abort"        # حذف کدهای panic unwinding
```

**هر تنظیم چه می‌کند:**

| تنظیم | صرفه‌جویی |
|---|---|
| `codegen-units = 1` | **۱۵–۲۵٪** |
| `opt-level = "z"` | ۵–۱۰٪ |
| `strip = "symbols"` | ۱۰–۲۰٪ |
| `panic = "abort"` | ۲–۵٪ |

**نکته درباره‌ی `panic = "abort"`:** اگر کد شما از `catch_unwind` استفاده می‌کند، این خط را حذف کنید. در غیر این صورت امن است.

---

## گام ۳ — فعال‌سازی R8 Minification

R8 کد Java/Kotlin بلااستفاده را حذف می‌کند و DEX را کوچک می‌کند. این قابلیت در قالب پیش‌فرض Tauri **خاموش** است.

در `src-tauri/gen/android/app/build.gradle.kts`، بلوک `release` را به‌روزرسانی کنید:

```groovy
getByName("release") {
    isMinifyEnabled = true
    isShrinkResources = true
    // ... signingConfig و proguardFiles فعلی خود را نگه دارید
}
```

**چرا پیش‌فرض خاموش است:** R8 نمی‌تواند فراخوانی‌های JNI (Rust که Java را با نام صدا می‌زند) را ببیند، بنابراین آن کلاس‌ها را «بلااستفاده» در نظر گرفته و حذف می‌کند — که باعث کرش می‌شود. گام ۴ این مشکل را با قوانین ProGuard حل می‌کند.

---

## گام ۴ — افزودن قوانین ProGuard مورد نیاز

این قوانین به R8 می‌گویند: «این کلاس‌ها/متدها با نام از Rust صدا زده می‌شوند — آن‌ها را نگه دار.»

این را در `src-tauri/gen/android/app/proguard-rules.pro` قرار دهید:

```proguard
# --- کلاس‌های wry / WebView که از Rust از طریق JNI صدا زده می‌شوند ---
-keep class com.xyz.app.RustWebView {
    public <init>(...);
    void loadUrlMainThread(...);
    void loadHTMLMainThread(...);
    void evalScript(...);
    java.lang.String getCookies(java.lang.String);
    void clearAllBrowsingData();
}

-keep class com.xyz.app.WryActivity {
    public <init>(...);
    void setWebView(com.xyz.app.RustWebView);
    java.lang.Class getAppClass(...);
    int getId();
    java.lang.String getVersion();
    int startActivity(...);
}

-keep class com.xyz.app.Ipc {
    public <init>(...);
    @android.webkit.JavascriptInterface public <methods>;
}

-keep class com.xyz.app.RustWebChromeClient,
            com.xyz.app.RustWebViewClient {
    public <init>(...);
}

# --- MainActivity — متد getPluginManager() از Rust صدا زده می‌شود ---
-keep class com.xyz.app.MainActivity {
    public app.tauri.plugin.PluginManager getPluginManager();
}
```

`com.xyz.app` را با package ID واقعی خود جایگزین کنید.

### ارجاع به فایل قوانین در Gradle

در `build.gradle.kts`، داخل بلوک `release`:

```groovy
proguardFiles(
    getDefaultProguardFile("proguard-android-optimize.txt"),
    file("proguard-rules.pro")
)
```

`proguard-android-optimize.txt` یک **فایل پیش‌فرض داخلی** است که Android Gradle Plugin همراه خود دارد. شما آن را نمی‌سازید یا ویرایش نمی‌کنید — `getDefaultProguardFile(...)` به‌صورت خودکار آن را می‌گیرد.

### درباره‌ی قوانین خود Tauri

Tauri **consumer rule** هایی دارد که از `app.tauri.**` (API پلاگین‌هایش) محافظت می‌کند. این‌ها به‌صورت خودکار merge می‌شوند — نیازی نیست دستی اضافه‌شان کنید. قوانین بالا فقط **کلاس‌های wry** و **MainActivity** را پوشش می‌دهند که قوانین Tauri به آن‌ها دست نمی‌زند.

---

## گام ۵ — Strip کردن `.so` با llvm-strip

تسک strip داخلی AGP **جدول‌های نماد** را در `.so` باقی می‌گذارد (`.symtab`، `.strtab`) — که اغلب ۱۰ تا ۲۵ مگابایت بار اضافی است. از آنجا که اندروید فایل‌های `.so` را **بدون فشرده‌سازی** در APK ذخیره می‌کند، هر بایت باقی‌مانده به حجم دانلود اضافه می‌شود.

این تسک پس‌پردازش را به `build.gradle.kts` اضافه کنید:

```groovy
val ndkVersionForBuild = "27.3.13750724"  // با NDK نصب‌شده‌ی خود هماهنگ کنید

tasks.matching { it.name == "stripReleaseDebugSymbols" }.configureEach {
    doLast {
        val sdkPath = System.getenv("ANDROID_HOME")
            ?: System.getenv("ANDROID_SDK_ROOT") ?: return@doLast

        val ndkDir = File(sdkPath, "ndk/$ndkVersionForBuild")
        val hostOs = System.getProperty("os.name").lowercase()
        val prebuilt = when {
            hostOs.contains("mac") -> "darwin-x86_64"
            hostOs.contains("win") -> "windows-x86_64"
            else                   -> "linux-x86_64"
        }
        val stripExe = if (hostOs.contains("win")) "llvm-strip.exe" else "llvm-strip"
        val strip = File(ndkDir, "toolchains/llvm/prebuilt/$prebuilt/bin/$stripExe")

        if (!strip.exists()) return@doLast

        val libDir = project.layout.buildDirectory
            .dir("intermediates/stripped_native_libs/release/out/lib")
            .get().asFile

        if (!libDir.exists()) return@doLast

        libDir.walkTopDown()
            .filter { it.isFile && it.name.endsWith(".so") }
            .forEach { so ->
                val before = so.length()
                ProcessBuilder(strip.absolutePath, "--strip-all", so.absolutePath)
                    .redirectErrorStream(true)
                    .start()
                    .also { it.inputStream.bufferedReader().readText(); it.waitFor() }
                println("llvm-strip: ${so.name}: ${before / 1024} KB → ${so.length() / 1024} KB")
            }
    }
}
```

**پیش‌نیازها:**
۱. NDK نصب‌شده — با `$ANDROID_HOME/ndk/` نسخه‌های موجود را ببینید
۲. `ndkVersionForBuild` با یک NDK نصب‌شده هماهنگ باشد
۳. `ANDROID_HOME` یا `ANDROID_SDK_ROOT` در شل شما تنظیم شده باشد

**اگر برنامه بعد از این کرش کرد:** `--strip-all` را با `--strip-unneeded` عوض کنید. (نادر — فقط اگر از `dlopen` با حل نماد در زمان اجرا استفاده می‌کنید.)

---

## گام ۶ — فشرده‌سازی فایل‌های فرانت‌اند

هر چیزی که در پوشه‌ی `dist/` شما هست، مستقیم وارد APK می‌شود. بازرسی‌اش کنید:

```bash
du -sh dist/
find dist/ -type f -size +100k | sort -k2 -h
```

**بردهای سریع:**
- تبدیل PNGها به **WebP** (۲۵–۳۵٪ کوچک‌تر)
- **Minify** کردن JS/CSS (bundler شما باید این کار را بکند — بررسی کنید)
- **Subset کردن فونت‌ها** به فقط glyphهایی که استفاده می‌کنید
- **Lazy-load** رسانه‌های سنگین از URLهای راه دور به‌جای بسته‌بندی
- ارسال نکردن **source map** در production

---

## بررسی نتایج

### بازرسی APK

```bash
APK=path/to/app-universal-release.apk

# بزرگ‌ترین فایل‌های داخل APK
unzip -l "$APK" | sort -k1 -n -r | head -20

# بررسی زنده ماندن یک کلاس خاص پس از R8
unzip -p "$APK" classes.dex | strings | grep "RustWebView"

# حجم کتابخانه‌های نیتیو
unzip -l "$APK" | grep "\.so"
```

### تأیید اعمال قوانین

این خط را موقتاً به `proguard-rules.pro` اضافه کنید:

```proguard
-printconfiguration build/outputs/logs/configuration.txt
```

بیلد مجدد، سپس تأیید کنید که قانون شما در پیکربندی merge شده هست:

```bash
grep -A 3 "RustWebView" \
  src-tauri/gen/android/app/build/outputs/logs/configuration.txt
```

### دیباگ کرش‌های زمان اجرا

```bash
adb logcat -c
adb logcat -s AndroidRuntime:E
```

برنامه را اجرا کنید. خط `Caused by:` می‌گوید مشکل چیست:

| Exception | علت | راه‌حل |
|---|---|---|
| `ClassNotFoundException` | R8 یک کلاس را حذف کرده | قانون `-keep` اضافه کنید |
| `NoSuchMethodError` | R8 یک متد را حذف کرده | قانون `-keep` با امضای کامل اضافه کنید |
| `UnsatisfiedLinkError` | فایل `.so` خراب شده | از `--strip-unneeded` به‌جای `--strip-all` استفاده کنید |

---

## بیلد تمیز (در صورت شک)

R8 به‌شدت کش می‌کند. اگر تغییرات بی‌اثر به نظر می‌رسند:

```bash
rm -rf src-tauri/gen/android/app/build
rm -rf src-tauri/gen/android/.gradle
npx tauri android build --apk --target aarch64
```

و قبل از نصب مجدد، uninstall اجباری:

```bash
adb uninstall com.xyz.app
adb install -r path/to/app-universal-release.apk
```

---

## مرجع سریع: پیکربندی کامل

### `src-tauri/Cargo.toml`

```toml
[profile.release]
codegen-units = 1
lto = false
opt-level = "z"
strip = "symbols"
panic = "abort"
```

### `src-tauri/gen/android/app/build.gradle.kts`

```groovy
android {
    compileSdk = 36
    ndkVersion = "27.3.13750724"

    defaultConfig {
        applicationId = "com.xyz.app"
        minSdk = 24
        targetSdk = 36
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                file("proguard-rules.pro")
            )
        }
    }
}

// llvm-strip پس‌پردازش (کد کامل را در گام ۵ ببینید)
tasks.matching { it.name == "stripReleaseDebugSymbols" }.configureEach {
    // ...
}
```

### `src-tauri/gen/android/app/proguard-rules.pro`

```proguard
-keep class com.xyz.app.RustWebView {
    public <init>(...);
    void loadUrlMainThread(...);
    void loadHTMLMainThread(...);
    void evalScript(...);
    java.lang.String getCookies(java.lang.String);
    void clearAllBrowsingData();
}

-keep class com.xyz.app.WryActivity {
    public <init>(...);
    void setWebView(com.xyz.app.RustWebView);
    java.lang.Class getAppClass(...);
    int getId();
    java.lang.String getVersion();
    int startActivity(...);
}

-keep class com.xyz.app.Ipc {
    public <init>(...);
    @android.webkit.JavascriptInterface public <methods>;
}

-keep class com.xyz.app.RustWebChromeClient,
            com.xyz.app.RustWebViewClient {
    public <init>(...);
}

-keep class com.xyz.app.MainActivity {
    public app.tauri.plugin.PluginManager getPluginManager();
}
```

### دستور بیلد

```bash
npx tauri android build --apk --target aarch64
```

---

## چک‌لیست

- [ ] بیلد با `--target aarch64`
- [ ] افزودن پروفایل release در Rust (`codegen-units = 1`، `opt-level = "z"`، `strip = "symbols"`، `panic = "abort"`)
- [ ] فعال‌سازی R8 (`isMinifyEnabled = true`، `isShrinkResources = true`)
- [ ] افزودن قوانین ProGuard برای `RustWebView`، `WryActivity`، `Ipc`، `RustWebChromeClient`، `RustWebViewClient`، `MainActivity.getPluginManager()`
- [ ] ارجاع به `proguard-rules.pro` با `file(...)` در `proguardFiles`
- [ ] افزودن تسک پس‌پردازش `llvm-strip --strip-all`
- [ ] پین کردن `ndkVersion` به یک NDK نصب‌شده
- [ ] فشرده‌سازی فایل‌های فرانت‌اند
- [ ] تست روی دستگاه واقعی با `adb logcat`
- [ ] تأیید با `-printconfiguration`

---

## مسیر واقعی کاهش حجم

برای یک اپ Tauri مینیمال با پلاگین‌های معمول:

| پیکربندی | حجم APK |
|---|---|
| Debug universal | ~۵۶۰ MB |
| Release universal | ~۱۵۰ MB |
| Release فقط aarch64 | ~۸۰ MB |
| + پروفایل Rust | ~۶۰ MB |
| + R8 minification | ~۵۵ MB |
| + `llvm-strip` | ~۴۵ MB |
| + دارایی‌های فشرده | ~۴۰ MB |

برنامه‌هایی با `reqwest`، `rusqlite`، `scraper`، `tokio` معمولاً در محدوده‌ی **۴۵–۶۵ مگابایت** برای aarch64 release قرار می‌گیرند.

---

## دام‌های رایج

**APK هنوز بیشتر از ۱۵۰ مگابایت است** ← شما universal APK می‌سازید. `--target aarch64` را اضافه کنید.

**`ClassNotFoundException` بعد از فعال‌سازی R8** ← قانون `-keep` برای یک کلاس ارجاع‌شده از JNI کم دارید. logcat را چک کنید، قانون را اضافه کنید.

**تغییرات فایل ProGuard بی‌اثر است** ← ممکن است فایل وجود نداشته باشد (Gradle فایل‌های ناموجود را بی‌صدا نادیده می‌گیرد). از `file("proguard-rules.pro")` استفاده کنید — اگر مسیر اشتباه باشد، با خطا متوقف می‌شود. با `ls` و `-printconfiguration` تأیید کنید.

**R8 قوانین جدید را نادیده می‌گیرد** ← کش‌ها را پاک کنید: `rm -rf build .gradle` و دوباره بیلد کنید.

**برنامه روی گوشی بعد از نصب هنوز کرش می‌کند** ← ابتدا uninstall کنید، سپس نصب: `adb uninstall com.xyz.app && adb install -r ...`.

---

این روند کامل است. شش گام را به ترتیب دنبال کنید، با logcat و `-printconfiguration` تأیید بگیرید، و APK اندروید Tauri شما از ~۱۵۰ مگابایت به ~۴۰–۶۰ مگابایت کم می‌شود، بدون هیچ کرش زمان اجرا.