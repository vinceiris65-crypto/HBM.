# HBM — Luxury Birthday Progressive Web Application

A cinematic, interactive, Android-first birthday **Progressive Web App (PWA)** celebrating **07 January 2009**, crafted with best wishes from **Shah Fahad ❤️**.

Designed to run with **zero build tools**, **no npm installation**, **no external CDN dependencies**, and a strict **single root-level folder structure** ready for direct deployment on **Vercel**.

---

## Project Structure (Strict Root-Level — No Subfolders)

```text
HBM/
├── index.html              # Complete app (embedded CSS, SVG brand crest, interactive cake, JS)
├── manifest.webmanifest    # Valid W3C PWA manifest (standalone, portrait, icons, shortcuts)
├── sw.js                   # Offline-first service worker with versioned cache & cleanup
├── icon-192.png            # Standard Android/PWA icon (192x192)
├── icon-512.png            # High-res PWA splash & store icon (512x512)
├── icon-maskable-512.png   # Android adaptive maskable icon (512x512, safe-zone padded)
├── apple-touch-icon.png    # iOS Home Screen icon (180x180, full-bleed)
├── favicon.png             # Browser tab favicon (64x64)
├── vercel.json             # Static Vercel hosting, MIME types, SW headers & security headers
└── README.md               # Deployment, customization & installation guide
```

---

## Key Features

- **Cinematic Opening Invitation**: Deep midnight sky, live twinkling stars, aurora lighting, luxury HBM monogram crest, and a particle explosion transition when tapping **Open Your Surprise**. Birthday content stays hidden until opened.
- **Interactive Birthday Cake**: Custom tiered vector cake with 5 glowing animated candles. Tap individual flames to blow them out with smoke & spark bursts, or tap **Blow All Candles** for the full celebration confetti shower. Relight anytime.
- **Personalized Birthday Wishes**: Glassmorphism letter card with best wishes from **Shah Fahad ❤️**, plus **6 interactive wish cards** that unlock with glow bursts on tap.
- **Memories Gallery & Lightbox**: 6 clearly labeled artistic placeholder frames with touch-swipe navigation, Previous/Next buttons, and keyboard arrow/Escape support.
- **Fireworks Finale**: Full-stage interactive canvas fireworks show. Tap anywhere in the night sky to launch custom shells, trigger a confetti shower, or replay the opening screen.
- **Real Install App Button**: Handles `beforeinstallprompt` natively on supported Android & desktop browsers, listens for `appinstalled`, detects standalone mode, and provides an OS-aware step-by-step **Install Guide** modal (Android, iOS Safari, Desktop) whenever native prompting is unavailable.
- **Optional User-Initiated Audio**: No autoplay before interaction. Includes Play/Pause, Mute/Unmute, and Volume slider. Works gracefully without an external audio file using a gentle built-in ambient music-box melody synthesized offline via Web Audio API.
- **Offline-First PWA**: Caches the entire application shell via `sw.js` with versioned cache cleanup and reliable offline fallback.
- **Accessibility & Performance**: Supports `prefers-reduced-motion`, safe-area insets for notched Android devices, DPR capping (`<= 2`), visibility-aware animation pausing, and `>= 44px` touch targets.

---

## Customizing Photos & Music (Optional)

### Replace Placeholder Gallery Photos
1. Place your real photos directly in the `HBM/` root folder (e.g., `photo-1.jpg`, `photo-2.jpg` — **do not create subfolders**).
2. Open `index.html`, find `MEMORIES_DATA`, and update each item's `src` and `caption`:
   ```js
   {
     id: 'frame-01',
     num: '01',
     title: 'My Title',
     caption: 'Short caption',
     src: '/photo-1.jpg'
   }
   ```
3. Add those image filenames to `APP_SHELL_ASSETS` in `sw.js` if you want them pre-cached for offline viewing, and bump `CACHE_VERSION` (e.g., `hbm-app-v1.0.1`).

### Connect Your Own Background Music File
1. Place an MP3/M4A file directly inside `HBM/` (e.g., `birthday-music.mp3`).
2. In `index.html`, set:
   ```js
   const CUSTOM_AUDIO_SRC = '/birthday-music.mp3';
   ```
3. If the file is missing or cannot load, HBM gracefully falls back to the built-in gentle chime melody with zero broken errors.

---

## Deploy to Vercel (via GitHub)

1. Create a new repository on [GitHub](https://github.com/new) (for example, `hbm-birthday`).
2. Upload the **10 files directly inside `HBM/`** to the **root** of the repository (so `index.html`, `manifest.webmanifest`, `sw.js`, and `vercel.json` sit at the top level — no nested `HBM/` folder inside the repo root).
3. Go to [Vercel](https://vercel.com/new) and import your GitHub repository.
4. Confirm project settings (automatically handled by `vercel.json`):
   - **Framework Preset**: `Other`
   - **Root Directory**: `./`
   - **Build Command**: *(leave empty)*
   - **Output Directory**: `.`
5. Click **Deploy**. Vercel automatically serves your site over **HTTPS** with the correct MIME types for `manifest.webmanifest` and `sw.js`.

### Direct Vercel CLI Deploy (Alternative)
From inside the `HBM/` folder:
```bash
vercel --prod
```

---

## Install HBM on Android, iOS & Desktop

> **Note:** HBM installs as a **Progressive Web App (PWA)** — not a native APK — giving you a standalone full-screen experience, custom home-screen icon, and offline support directly from your HTTPS Vercel URL.

### Android (Google Chrome / Edge / Samsung Internet)
1. Open your deployed HTTPS Vercel URL.
2. Tap **INSTALL APP** in the top navigation bar.
3. Confirm the native browser install prompt.
4. If the prompt doesn't appear yet, tap the browser menu (**⋮**) → **Install app** (or **Add to Home screen**) → confirm.
5. Launch **HBM** directly from your Android home screen — it works offline after first load!

### iPhone / iPad (Safari)
1. Open your deployed HTTPS URL in **Safari**.
2. Tap the **Share** button.
3. Tap **Add to Home Screen** → **Add**.

### Desktop (Chrome / Edge)
1. Open the deployed HTTPS URL.
2. Click **INSTALL APP** in the top bar (or the install icon inside the browser address bar).

---

## Local Testing

Service workers and PWA manifests require `http://localhost` or `https://` (not `file://`). Run any simple static server from inside `HBM/`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in Chrome.
