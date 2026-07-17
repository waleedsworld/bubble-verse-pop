# 🫧 Bubble Verse Pop

> Endless, infinitely-satisfying virtual bubble wrap for your browser. Pop the bubbles, chase a combo, beat your best — and let the little worries pop away.

Bubble Verse Pop is a tiny, cozy stress-relief toy. There's no score to lose, no timer counting down on you, no ads yelling for attention — just a sheet of gorgeous bubbles that regrow the moment after you pop them. Click one. Drag across a whole row. Crank the combo. It's the digital equivalent of that one sheet of bubble wrap you refuse to throw away.

![Bubble Verse Pop — the main sheet](docs/media/hero.png)

---

## ✨ What makes it pop

- **Endless bubbles** — every bubble regenerates on its own timer (2–5 seconds), so the sheet is never truly empty. Infinite pop, zero guilt.
- **Six hand-picked themes** — Ocean 🌊, Sunset 🌅, Forest 🌿, Candy 🍬, Neon ⚡ (a full dark mode), and Mono ⚪. Pick one from the header; your choice is remembered next time.
- **Satisfying pop sounds** — each pop is synthesised live with the Web Audio API (no audio files to download), and the pitch rises as your combo climbs. One tap to mute if you're in a quiet room.
- **Combo streaks** — keep popping quickly and your combo multiplier stacks up. Let go and it gently resets. How high can you go?
- **Stats that stick around** — bubbles popped this session, all-time total, pops-per-minute (with your personal best), and your best combo — all saved to your browser via `localStorage`.
- **Drag-to-pop** — hold down and sweep across the sheet to pop a whole streak in one satisfying motion.
- **Made for phones too** — fully responsive, with a snappy haptic buzz on every pop (on devices that support vibration).

| Sunset theme | Neon (dark) theme | On mobile |
| --- | --- | --- |
| ![Sunset theme](docs/media/theme-sunset.png) | ![Neon theme](docs/media/theme-neon.png) | ![Mobile layout](docs/media/mobile.png) |

---

## 🚀 Get it running (from absolute zero)

New to this? No worries — here's every step, nothing assumed.

### 1. Install Node.js

You need **Node.js 18 or newer** (it comes with `npm`, the package manager we'll use). Grab the LTS installer from [nodejs.org](https://nodejs.org), or if you like living on the command line, use [nvm](https://github.com/nvm-sh/nvm):

```sh
nvm install --lts
nvm use --lts
```

Check it worked:

```sh
node -v   # should print v18.x.x or higher
npm -v    # should print a version number
```

### 2. Grab the code

```sh
git clone https://github.com/waleedsworld/bubble-verse-pop.git
cd bubble-verse-pop
```

### 3. Install the dependencies

```sh
npm install
```

(This reads `package.json` and downloads everything the app needs into a `node_modules` folder. First run takes a minute — perfect time to pop some real bubble wrap.)

### 4. Start the dev server

```sh
npm run dev
```

Vite will print a local URL — usually **http://localhost:8080**. Open it in your browser and start popping. 🎉 The page hot-reloads as you edit the code.

### 5. Build for production (optional)

```sh
npm run build      # outputs an optimized static site into dist/
npm run preview    # serves that build locally so you can sanity-check it
```

The contents of `dist/` are plain static files — drop them on any static host (Cloudflare Pages, Netlify, GitHub Pages, an S3 bucket, your Raspberry Pi…) and you're live.

---

## 🧰 Built with

- **[Vite](https://vitejs.dev/)** — lightning-fast dev server and bundler
- **[React 18](https://react.dev/)** + **TypeScript** — typed, component-driven UI
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first styling
- **[shadcn/ui](https://ui.shadcn.com/)** primitives + **[lucide-react](https://lucide.dev/)** icons
- **Web Audio API** — for the procedurally-generated pop sounds (no audio assets shipped)
- **localStorage** — for persisting your theme, mute preference, and stats

## 🗂️ Project layout

```
src/
├── components/
│   ├── Bubble.tsx        # a single bubble: render, pop animation, particle burst
│   ├── BubbleGrid.tsx    # lays out the sheet, handles regen + drag-to-pop
│   ├── Header.tsx        # logo, theme picker, sound toggle
│   └── StatsPanel.tsx    # the live stats row
├── hooks/
│   ├── useLocalStorage.ts # typed, reload-proof state
│   └── useSound.ts        # Web Audio pop synth
├── lib/
│   └── themes.ts          # all six themes live here — add your own!
├── pages/
│   └── Index.tsx          # ties everything together (state + layout)
└── index.css              # theme-driven bubble gradient + keyframes
```

## 🎨 Add your own theme

Themes are just data. Open `src/lib/themes.ts`, copy an existing entry, tweak the four bubble colors and the accent gradient, and it shows up in the picker automatically. No wiring required — go wild.

## 🌐 Live demo

**Deploying soon** — a hosted version is on the way. In the meantime, the 30-second local setup above gets you popping.

## 📄 License

Released under the MIT License. Pop responsibly. 🫧
