# ❤️ My Love – 2026 Wrapped · Welcome 2027

A premium romantic digital scrapbook — one page for every month of 2026, your real
photos in polaroid frames, your own words, gentle music, and a final New Year 2027
message from the heart.

**🌐 Live website (with your 14 photos inside):** https://my-love-2026-mjg1.zai-ai.site

> 💝 **Your photos are already built in.** 14 photos travel inside the website
> itself — 12 months (january → december) + 2 “Best Moments” photos on the final
> page (your files 13 & 14). The 15th slot (“Best Moments” #3) is left free for a
> future photo. They load automatically the first time the site is opened on any
> phone, and each person’s captions & edits then save on their own device.
> **No photo was retouched** — your originals are framed exactly as you sent them.

---

## 📱 How to open on Android (easiest)

1. Open **Chrome** on the phone.
2. Go to **https://my-love-2026-mjg1.zai-ai.site**
3. Tap **“Open Our Memories ❤️”** — your photos are already there. ❤️

Everything you change (captions, messages, extra photos) is saved **automatically
on that phone** (browser storage), so when you come back later it’s all still there.

**Prefer the offline copy?** `My-Love-2026-Wrapped.html` is the entire website —
photos included — in one file. Save it anywhere (Downloads, Google Drive…), open it
with Chrome, and it works without internet. If you use the local file, use
**⋯ → Share & backup** regularly to keep a copy of your edits.

## 📷 The photo spaces

- **14 are filled with your photos** — one for each month + two “Best Moments”.
- **1 is free** (Best Moments #3) — open the last page, tap the dashed card and
  pick a photo from the gallery whenever you’re ready.
- Every photo can still be adjusted: **✏️ Edit** (rotate 90°, zoom, tilt, drag),
  **🔁 Replace**, **🗑 Delete** — and captions go under each photo.

> 💛 **Your photos are never modified.** No retouching, no filters, no face changes —
> the website only frames and rotates your original photograph.

## ✍️ Editing the words

- Tap **✏️** beside any month’s message to rewrite it (Roman Punjabi or any language).
- Tap **↺** to restore the original message.
- The **To:** / **From:** names on the cover are editable — just tap them.
- Captions under every photo are editable.

## 🎵 Music

Tap **🎵** in the top bar → play / pause, volume, mute. A soft romantic melody,
generated right in the browser — it never starts by itself.

## 📄 PDF, images & sharing

- **⋯ → Download full scrapbook (PDF)** — all 14 pages as a high-quality A4 PDF.
- **⋯ → Save this page as PNG / JPG** — the current page as an image.
- **⋯ → Share & backup** — makes **one file** with all your photos & messages
  inside it. Send it on WhatsApp, or keep it as your backup. Opening that file on
  any phone shows the finished scrapbook (and it can be loaded into the site).

## 💾 Saving — what you need to know

| Where you open it | Are photos saved permanently? |
|---|---|
| **The live link** (recommended) | ✅ Yes — automatic |
| **Local file in Chrome** | ⚠️ Browser-dependent — use Share & backup |
| **Your own hosting** (see below) | ✅ Yes |

## 🌍 Want your own permanent link?

Free and takes a minute:
1. Go to **https://app.netlify.com/drop** (from a computer).
2. Drag `My-Love-2026-Wrapped.html` in.
3. You get a link like `https://your-name.netlify.app` — open it on the phone and
   everything saves automatically. (GitHub Pages works too.)

---

## 🗂️ What’s in the download

| File | What it is |
|---|---|
| `My-Love-2026-Wrapped.html` | **The complete website** — one file, works offline |
| `source-code.zip` | Full source: `src/` (HTML/CSS/JS), `vendor/` libraries, `scripts/` (build + tests) |
| `README.md` | This guide |

## 🛠️ Tech notes (for the curious)

- Single self-contained HTML file: all CSS, fonts (Caveat · Dancing Script · Great Vibes),
  html2canvas and jsPDF are embedded — no internet needed to use the site.
- Photos and edits are stored in **IndexedDB** on the device; captions and messages
  save automatically.
- Photo “editing” only stores framing values (rotation / zoom / offset) — the original
  image file is kept untouched.
- Tested with an automated Playwright suite (51 offline checks + 12 live-site checks):
  all months, all messages, upload/replace/delete, editor transforms, persistence,
  PDF/PNG/JPG export, share file round-trip, music player, storage health.
- Rebuild the single file from source with `python3 scripts/build.py`
  (run tests with `node scripts/test.js`).

Happy New Year 2027, My Love ❤️
