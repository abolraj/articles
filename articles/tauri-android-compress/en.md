---
title: Tauri + Android: APK Size Optimization
date: 2026-12-19
excerpt: A complete 150 MB → 40 MB shrinking workflow for Tauri v2 Android — including the R8 ProGuard rules that fix ClassNotFoundException on RustWebView and MainActivity.getPluginManager
---

# Shrinking Your Tauri Android APK: A Practical Guide

A simple guide to reduce a Tauri v2 Android APK from **~150 MB to ~40–60 MB** using aarch64-only builds, Rust optimization, R8, and native stripping.

---

## Why Tauri APKs Are Large

Tauri uses the system WebView (great — no bundled browser engine), but the APK still grows big from:

- **Multiple CPU architectures** bundled together (universal APK)
- **Unstripped native libraries** (symbol tables left in `.so`)
- **Unoptimized Rust binary**
- **Unminified Java/Kotlin code**
- **Large frontend assets**

Each of these is fixable.

---

## Step 1 — Build Only for aarch64

**Problem:** By default Tauri builds a *universal APK* containing native libraries for four architectures. You only need one.

**Fix:** Pass `--target aarch64` to build for modern phones only:

```bash
npx tauri android build --apk --target aarch64
```

**For Google Play:** use an App Bundle instead — Play Store splits it automatically per device:

```bash
npx tauri android build --aab --target aarch64
```

---

## Step 2 — Optimize the Rust Release Profile

Your Rust code compiles to `libapp_lib.so`. Its size depends on the Cargo release profile. Add this to `src-tauri/Cargo.toml`:

```toml
[profile.release]
codegen-units = 1      # Biggest size win — enables whole-program optimization
lto = false            # Minimal extra benefit once codegen-units = 1
opt-level = "z"        # Optimize for size, not speed
strip = "symbols"      # Strip symbols at link time
panic = "abort"        # Remove panic-unwinding code
```

**What each setting does:**

| Setting | Savings |
|---|---|
| `codegen-units = 1` | **15–25%** |
| `opt-level = "z"` | 5–10% |
| `strip = "symbols"` | 10–20% |
| `panic = "abort"` | 2–5% |

**Note on `panic = "abort"`:** If your code uses `catch_unwind`, remove this line. Otherwise it's safe.

---

## Step 3 — Enable R8 Minification

R8 removes unused Java/Kotlin code and shrinks the DEX. It's **off by default** in Tauri's Android template.

In `src-tauri/gen/android/app/build.gradle.kts`, update the `release` block:

```groovy
getByName("release") {
    isMinifyEnabled = true
    isShrinkResources = true
    // ... your existing signingConfig and proguardFiles
}
```

**Why it's off by default:** R8 can't see JNI calls (Rust calling Java by name), so it deletes those classes as "unused" — causing crashes. Step 4 fixes this with ProGuard rules.

---

## Step 4 — Add the Required ProGuard Rules

These rules tell R8: "these classes/methods are called by name from Rust — keep them."

Put this in `src-tauri/gen/android/app/proguard-rules.pro`:

```proguard
# --- wry / WebView classes called from Rust via JNI ---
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

# --- MainActivity — getPluginManager() is called from Rust ---
-keep class com.xyz.app.MainActivity {
    public app.tauri.plugin.PluginManager getPluginManager();
}
```

Replace `com.xyz.app` with your actual package ID.

### Reference the rules file in Gradle

In `build.gradle.kts`, inside the `release` block:

```groovy
proguardFiles(
    getDefaultProguardFile("proguard-android-optimize.txt"),
    file("proguard-rules.pro")
)
```

`proguard-android-optimize.txt` is a **built-in default** shipped by the Android Gradle Plugin. You don't create or edit it — `getDefaultProguardFile(...)` pulls it automatically.

### About Tauri's own rules

Tauri ships **consumer rules** that protect `app.tauri.**` (its plugin API). These are merged automatically — you don't need to add them manually. The rules above only cover **wry classes** and **MainActivity**, which Tauri's rules don't touch.

---

## Step 5 — Strip the `.so` with llvm-strip

AGP's built-in strip task leaves **symbol tables** in the `.so` file (`.symtab`, `.strtab`) — often 10–25 MB of dead weight. Since Android stores `.so` files **uncompressed** in the APK, every leftover byte adds to the download size.

Add this post-processing task to `build.gradle.kts`:

```groovy
val ndkVersionForBuild = "27.3.13750724"  // match your installed NDK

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

**Prerequisites:**
1. NDK installed — check `$ANDROID_HOME/ndk/` for versions
2. `ndkVersionForBuild` matches an installed NDK
3. `ANDROID_HOME` or `ANDROID_SDK_ROOT` is set in your shell

**If the app crashes after this:** swap `--strip-all` with `--strip-unneeded`. (Rare — only needed if you use `dlopen` with runtime symbol resolution.)

---

## Step 6 — Compress Frontend Assets

Everything in your `dist/` folder goes straight into the APK. Audit it:

```bash
du -sh dist/
find dist/ -type f -size +100k | sort -k2 -h
```

**Quick wins:**
- Convert PNGs to **WebP** (25–35% smaller)
- **Minify** JS/CSS (your bundler should do this — verify)
- **Subset fonts** to only the glyphs you use
- **Lazy-load** big media from remote URLs instead of bundling
- Don't ship **source maps** in production

---

## Verifying Your Results

### Inspect the APK

```bash
APK=path/to/app-universal-release.apk

# Largest files inside the APK
unzip -l "$APK" | sort -k1 -n -r | head -20

# Check a specific class survived R8
unzip -p "$APK" classes.dex | strings | grep "RustWebView"

# Size of native libraries
unzip -l "$APK" | grep "\.so"
```

### Confirm rules were applied

Add this temporarily to `proguard-rules.pro`:

```proguard
-printconfiguration build/outputs/logs/configuration.txt
```

Rebuild, then verify your rule is in the merged config:

```bash
grep -A 3 "RustWebView" \
  src-tauri/gen/android/app/build/outputs/logs/configuration.txt
```

### Debug runtime crashes

```bash
adb logcat -c
adb logcat -s AndroidRuntime:E
```

Launch the app. The `Caused by:` line tells you what's wrong:

| Exception | Cause | Fix |
|---|---|---|
| `ClassNotFoundException` | R8 deleted a class | Add a `-keep` rule |
| `NoSuchMethodError` | R8 deleted a method | Add a `-keep` rule with full signature |
| `UnsatisfiedLinkError` | `.so` is broken | Use `--strip-unneeded` instead of `--strip-all` |

---

## Clean Rebuild (When in Doubt)

R8 caches aggressively. If changes seem to have no effect:

```bash
rm -rf src-tauri/gen/android/app/build
rm -rf src-tauri/gen/android/.gradle
npx tauri android build --apk --target aarch64
```

And force-uninstall before reinstalling:

```bash
adb uninstall com.xyz.app
adb install -r path/to/app-universal-release.apk
```

---

## Quick Reference: Full Configuration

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

// llvm-strip post-processing (see Step 5 for full code)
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

### Build command

```bash
npx tauri android build --apk --target aarch64
```

---

## Checklist

- [ ] Build with `--target aarch64`
- [ ] Add Rust release profile (`codegen-units = 1`, `opt-level = "z"`, `strip = "symbols"`, `panic = "abort"`)
- [ ] Enable R8 (`isMinifyEnabled = true`, `isShrinkResources = true`)
- [ ] Add ProGuard rules for `RustWebView`, `WryActivity`, `Ipc`, `RustWebChromeClient`, `RustWebViewClient`, `MainActivity.getPluginManager()`
- [ ] Reference `proguard-rules.pro` via `file(...)` in `proguardFiles`
- [ ] Add `llvm-strip --strip-all` post-processing task
- [ ] Pin `ndkVersion` to an installed NDK
- [ ] Compress frontend assets
- [ ] Test on a real device with `adb logcat`
- [ ] Verify with `-printconfiguration`

---

## Real-World Size Progression

For a minimal Tauri app with typical plugins:

| Configuration | APK Size |
|---|---|
| Debug universal | ~560 MB |
| Release universal | ~150 MB |
| Release aarch64 only | ~80 MB |
| + Rust profile | ~60 MB |
| + R8 minification | ~55 MB |
| + `llvm-strip` | ~45 MB |
| + compressed assets | ~40 MB |

Apps with `reqwest`, `rusqlite`, `scraper`, `tokio` typically land in the **45–65 MB** range for aarch64 release.

---

## Common Pitfalls

**APK still 150 MB+** → You're building a universal APK. Add `--target aarch64`.

**`ClassNotFoundException` after enabling R8** → You're missing a `-keep` rule for a JNI-referenced class. Check logcat, add the rule.

**ProGuard file changes have no effect** → The file might not exist (Gradle silently skips missing files). Use `file("proguard-rules.pro")` — it fails loudly if the path is wrong. Verify with `ls` and `-printconfiguration`.

**R8 seems to ignore new rules** → Wipe caches: `rm -rf build .gradle` and rebuild.

**App on phone still crashes after install** → Uninstall first, then install: `adb uninstall com.xyz.app && adb install -r ...`.

---

That's the complete workflow. Follow the six steps in order, verify with logcat and `-printconfiguration`, and your Tauri Android APK will drop from ~150 MB to a lean ~40–60 MB with no runtime crashes.