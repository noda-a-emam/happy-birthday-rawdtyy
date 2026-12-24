# RAWDTYY ♡ — Birthday Scrapbook Website

A complete, responsive, zero-backend digital scrapbook built with HTML, CSS, and JavaScript. All 10 original photos are already included inside `assets/photos/`.

## Folder Structure

```text
rawdtyy-birthday-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── photos/
        ├── photo-01.jpg  (smiling street portrait, embroidered abaya)
        ├── photo-02.jpg  (full-length outdoor street portrait)
        ├── photo-03.jpg  (sunny outdoor portrait in blue cardigan)
        ├── photo-04.jpg  (warm café portrait on orange sofa)
        ├── photo-05.jpg  (full-body café lounge chair portrait)
        ├── photo-06.jpg  (café table portrait smiling warmly)
        ├── photo-07.jpg  (baby blue dress laughing — vintage wall, frame 1)
        ├── photo-08.jpg  (baby blue dress laughing — vintage wall, frame 2)
        ├── photo-09.jpg  (mirror selfie in hanging chair with pink flowers)
        └── photo-10.jpg  (warm close-up portrait indoors)
```

## How to Preview on Your Computer

1. Extract (unzip) `rawdtyy-birthday-website.zip` into a normal folder.
2. Double-click `index.html` to open it in Chrome, Safari, Edge, or Firefox.
3. Keep `index.html`, `style.css`, `script.js`, and the `assets/` folder together in the same folder so every photo loads properly.

*Note: Internet access is only needed to load the Google Fonts (`Cormorant Garamond`, `Playfair Display`, `DM Sans`, `Caveat`, `Amiri`, `Marhey`). Every photo and interaction works offline.*

## How to Customize It

- **Change colors or fonts:** Edit the variables inside `:root { ... }` at the very top of `style.css`.
- **Swap a photo:** Replace any file inside `assets/photos/` with a new image using the exact same filename (e.g., `photo-01.jpg`), OR edit `src` in both `index.html` and the `CONFIG.photos` list at the top of `script.js`.
- **Edit captions or text:** Search for any sentence in `index.html` (and update its matching lightbox caption in `script.js` under `CONFIG.photos`).
- **Add optional background music:** Drop an MP3 file at `assets/music.mp3`, then open `script.js` and change `musicUrl: ""` to `musicUrl: "assets/music.mp3"`. A floating play/pause pill will automatically appear (it stays completely hidden while `musicUrl` is empty).

## How to Publish Online for Free (Shareable Link!)

### Option 1 — Netlify Drop (Easiest, ~1 minute)
1. Go to **https://app.netlify.com/drop** (create a free account if asked).
2. Drag and drop the **unzipped** `rawdtyy-birthday-website` folder onto the page.
3. Netlify instantly gives you a live HTTPS link you can rename (e.g., `happy-birthday-rawdtyy.netlify.app`) and text to Rawdtyy!

### Option 2 — GitHub Pages (Free forever)
1. Create a free account on **https://github.com** and click **New repository** (e.g. `rawdtyy-birthday`).
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder (preserving the exact folder structure).
3. Go to **Settings → Pages**, pick branch `main` and folder `/ (root)`, then click **Save**.
4. After ~1 minute, GitHub gives you a shareable link (`https://your-username.github.io/rawdtyy-birthday/`).

### Option 3 — Vercel
1. Go to **https://vercel.com**, sign in free, drag/import your project folder or GitHub repo, and deploy with zero build settings required.

## Small Hidden Surprises Built In
- Tap **Rawdtyy ♡** in the top navigation bar **3 times**.
- Tap the **`psst...`** gold star button on Milestone 03 in *Our Story*.
- Unseal all **4 / 4** museum cards in *The Lore* to unlock a hidden status banner.
- Open the envelope in *A Letter* and click **`tiny P.S.`** at the bottom left.
