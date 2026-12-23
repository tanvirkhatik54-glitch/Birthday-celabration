<div align="center">

# 🎀 Sweetest Birthday Gift

<p align="center">
  <strong>A pastel retro OS &amp; kawaii Mochi Bunny interactive birthday surprise web application crafted with pure HTML5, CSS3, and Vanilla JavaScript.</strong>
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20%7C%20Desktop-ff69b4?style=for-the-badge)

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-how-to-customize">Customization</a> •
  <a href="#-keyboard-shortcuts">Shortcuts</a> •
  <a href="#-license">License</a>
</p>

</div>

---

## ✨ Overview

**Sweetest Birthday Gift** is a heartfelt digital birthday experience styled like a dreamy pastel retro desktop OS. It guides your special someone through cloud-parting petals, a reactive kawaii bunny lockscreen, playful retro desktop windows, and three interactive mystery gift apps.

Everything runs smoothly across desktop, tablet, and mobile browsers with **zero frameworks, bundlers, or external runtime dependencies** — just pure HTML, CSS, and Vanilla JavaScript.

---

## 🌟 Interactive Journey & Features

### 1. 🌸 Floating Through The Clouds Intro
- **Pastel Cloud Banks & Rose Petals**: Split-parting layered SVG cloud curtains accompanied by drifting pastel rose petals and twinkling sky stars.
- **Auto-Reveal & Instant Skip**: Automatically opens after a smooth 4-second countdown, or parts immediately when tapped or when pressing `Enter` / `Space`.

### 2. 🐰 Mochi Bunny Secret Passcode Lockscreen
- **Reactive SVG Mascot ("Mochi")**: Hand-crafted SVG birthday bunny inside a scalloped rosette cameo frame that reacts while typing and shows cute teary pout expressions on wrong attempts.
- **Tactile 3D Pastel Keypad**: Squircle 4-digit passcode buttons with capsule digit slots and full physical keyboard support (`0`–`9`, `Backspace`, `Enter`).

### 3. 💌 Pastel Retro OS Surprise Prompt (`special_delivery.exe`)
- **Desktop OS Aesthetics**: Retro window titlebar, floating desktop shortcut badges (`love_note.txt`, `wish.app`, `memories.zip`, `surprise.pkg`), and a washi-taped polaroid GIF player.
- **Playful Mood Transitions**: Clicking `NOPE` triggers a pleading mood (`pretty_please.gif`) with falling blue drops, while `YES, SHOW ME!` switches to a celebratory golden-rose stage (`super_excited.exe`) with confetti bursts.

### 4. 🎁 3 Kawaii Mystery Gift Apps (`mystery_gifts.app`)
Unlock all three animated pastel gift boxes with live progress tracking (`0 / 3 Opened` → `3 / 3 Done 🎉`):

- **📸 Box 1 — Photo Studio (`photo_studio.app`)**
  - Featured washi-tape polaroid showcase displaying 5 curated memory photos with custom titles, badges, and descriptions.
  - Bottom thumbnail filmstrip dock, `♡ Love` reaction toggle with floating hearts, and smooth previous/next arrow & keyboard navigation.

- **🎂 Box 2 — Pastel Cake Studio (`cake_studio.app`)**
  - Interactive 2-tier kawaii birthday cake accompanied by Mochi Party Bunny holding a star wand.
  - Switch between **3 cake flavors** (`🍓 Berry`, `🍫 Choco`, `🍋 Lemon`).
  - Blow out **7 flickering candles** individually by clicking/tapping them, or press `Space` / `Enter` / `✨ Make Wish` to extinguish all at once with confetti.
  - Click **🍰 Cut a Slice!** to serve an animated cake slice on a plate, or **🕯️ Relight** to replay the wish.

- **💌 Box 3 — Love & Birthday Letter (`love_letter.txt`)**
  - Pastel retro notepad window with a tilted gingham-framed portrait adorned with a berry-rose ribbon bow.
  - Grapheme-aware live typewriter animation (`Intl.Segmenter`) with natural punctuation pauses and click/tap instant-reveal support.

### 5. ✨ Global Polish
- **Optimized Confetti System**: Memory-safe particle bursts scaled for desktop and mobile viewports.
- **Click Ripple & Sparkle Bursts**: Interactive buttons, gift boxes, and candles emit pastel ripples and floating emoji sparks.
- **Desktop Mouse-Trail Hearts**: Subtle floating hearts and sparkles following cursor movement on fine-pointer devices.

---

## 📂 Project Structure

```text
Sweetest-Birthday-Gift/
│
├── assets/                       # Memory photos and animated reaction GIFs
│   ├── almost-there.gif          # Excited celebration GIF
│   ├── hana-memory-1.jpg         # Memory photo 1 (also featured in letter frame)
│   ├── hana-memory-2.jpg         # Memory photo 2
│   ├── hana-memory-3.jpg         # Memory photo 3
│   ├── hana-memory-4.jpg         # Memory photo 4
│   ├── hana-memory-5.jpg         # Memory photo 5
│   ├── mystery-bunny.gif         # Mystery gift hub cameo GIF
│   ├── pleading-nope.gif         # Pleading GIF when "NOPE" is clicked
│   └── special-delivery.gif      # Initial surprise window GIF
│
├── .gitignore                    # Git ignore rules
├── index.html                    # Semantic HTML structure & inline SVG artwork
├── LICENSE                       # MIT License
├── README.md                     # Project documentation
├── script.js                     # Interactive screens, animations & state logic
├── style.css                     # Pastel Retro OS styling, themes & keyframes
└── vercel.json                   # Vercel clean URL configuration
```

---

## 🚀 Quick Start

No build tools, package managers, or installations required!

### Run Locally

1. **Clone this repository:**
   ```bash
   git clone https://github.com/saklincodes/Sweetest-Birthday-Gift.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd Sweetest-Birthday-Gift
   ```

3. **Open in browser:**
   - Double-click `index.html` to open directly in any modern browser (Chrome, Edge, Firefox, Safari).
   - *Or* use VS Code's **Live Server** extension for live reload while customizing.

### 🌐 Deploy for Free (GitHub Pages or Vercel)

- **GitHub Pages**:
  1. Open your repository **Settings** → **Pages**.
  2. Under **Build and deployment**, select **Deploy from a branch** → `main` branch and `/ (root)` folder.
  3. Click **Save** — your site will go live at `https://saklincodes.github.io/Sweetest-Birthday-Gift/`.
- **Vercel**:
  - Import the repository on [Vercel](https://vercel.com) — `vercel.json` is already included with `cleanUrls: true`.

---

## ⚙️ How to Customize

Personalize the surprise in minutes inside `script.js` and `assets/`:

### 1. Change the 4-Digit Passcode
In `script.js` (line 79):
```javascript
const TARGET_PASSCODE = "2005"; // Set your 4-digit secret code
```

### 2. Update Memory Photos & Captions
Replace `assets/hana-memory-1.jpg` through `assets/hana-memory-5.jpg` with your own photos, and edit `GALLERY_MEMORIES` in `script.js` (around line 462) to customize each title, badge, and caption.

### 3. Edit the Birthday Letter
In `script.js` (around line 837), customize `LETTER_SECTIONS`:
```javascript
const LETTER_SECTIONS = [
  {
    id: 'letter-headline-el',
    text: "Happy birthday, my\nfavourite person! ❤️"
  },
  {
    id: 'letter-p1-el',
    text: "Your custom heartfelt message..."
  },
  {
    id: 'letter-p2-el',
    text: "Another sweet paragraph..."
  },
  {
    id: 'letter-closing-el',
    text: "Happy birthday, my love. Always yours. 🫶🏻🎂"
  }
];
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `0` – `9` | Enter passcode digits on the lockscreen |
| `Backspace` | Delete last entered passcode digit |
| `Enter` | Part clouds / Submit passcode / Reset wrong attempt / Blow out cake candles |
| `Space` | Part clouds / Blow out cake candles / Next photo in Photo Studio |
| `←` / `→` | Navigate between photos in Photo Studio |
| `Escape` | Close the currently open gift window |

---

## 📱 Browser Compatibility

- Google Chrome (Latest)
- Microsoft Edge (Latest)
- Mozilla Firefox (Latest)
- Apple Safari (iOS & macOS)
- Brave / Opera

---

## 👨‍💻 Author

Created with 💖 by **[@saklincodes](https://github.com/saklincodes)** (`@saklin_01`)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — feel free to use and customize it to make someone smile on their birthday!
