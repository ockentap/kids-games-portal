# 🎮 Kids Games Portal

**Free browser games for kids ages 4–10 — play and learn at the same time.**

▶ **[Play now](https://ockentap.github.io/kids-games-portal/)**

A collection of **107 small educational games** that each teach something while
staying fun: coding, math, science, reading and language, pattern recognition,
memory, and a big pile of silly arcade games for busy fingers. Every game is a
single self-contained HTML file — no accounts, no ads, no tracking, no
downloads, no network calls once the page has loaded.

## What's inside

| Category | Games | Examples |
|---|---|---|
| 🧩 Coding | 9 | Scratch-style blocks, tiny command languages, loops, conditionals, debugging, functions, variables |
| ➕ Math | 10 | Fast arithmetic, fractions, geometry, clocks, money, patterns, counting, balance scale |
| 🔬 Science | 10 | Plant growth, solar system, animal classification, states of matter, weather, human body, magnets, recycling, light & shadows |
| 🧠 Thinking | 9 | Logic puzzles, mazes, sliding puzzle, tangram, picture sudoku, tower planning |
| 🔁 Patterns | 10 | Colour/rhythm/sound patterns, symmetry, memory, connect-the-dots, drawing, xylophone, animal echo |
| 👀 Recognition | 20 | Spot the difference, sorting, feelings, letters & sounds, opposites, Swedish words/numbers/typing, flags, landmarks, calm-down corner |
| 🦁 Animals | 5 | Baby animals, animal homes, wild or farm, guess the animal, bug & bird spotter |
| 🕹️ Arcade | 34 | Balloon Blast, Bubble Wrap, Frog Jump, Kite Flyer, Drum Kit, Block Buster, and more |

All 107 games work with touch controls on phones and tablets as well as on
desktop screens, and the learning goals for every game are listed in
[GAMES.md](GAMES.md).

## Why

This started as a way to give kids something genuinely fun to do on a tablet
that quietly teaches something: sequencing and loops, number facts, telling
time, animal habitats, and so on. It also became a calm corner — there are
games for matching feelings and settling down, plus rhythm and drum games for
energy that needs somewhere to go.

The rules for the project are simple:

- **Play first.** Every game is a game, not a worksheet.
- **No ads, no accounts, no data collection.** Nothing leaves the device.
- **Works offline.** Install it once and it keeps working with no internet.
- **Small and free.** No app store, no login, no paywall — just open the link.

## Play on a tablet or phone

1. Open <https://ockentap.github.io/kids-games-portal/> in Safari (iPad) or
   Chrome (Android).
2. **Share → Add to Home Screen.** It appears as an app icon and opens
   fullscreen, with no browser toolbar.
3. After the first visit all games are cached for offline use.

**Kiosk tip (iPad):** turn on *Settings → Accessibility → Guided Access*,
open the home-screen app, triple-click the Home/top button, and tap *Start*.
The iPad is then locked to the portal and can only be exited with the
Guided Access passcode.

## Run it locally

No build step, no dependencies:

```bash
git clone https://github.com/ockentap/kids-games-portal.git
cd kids-games-portal
python3 -m http.server 8000
# open http://localhost:8000/
```

A plain `file://` open works for individual games; the service worker
(offline mode) needs `http://localhost` or HTTPS.

## Project structure

```
index.html        the portal: game picker with category & age filters
games/NN-name.html  one self-contained game per file
manifest.json     PWA manifest (installable / standalone)
sw.js             service worker: cache all games for offline play
icon-*.png        app icons
GAMES.md          full game list with learning goals
```

## Tech

Vanilla HTML, CSS and JavaScript; most games use a `<canvas>`. No frameworks,
no build tools, no analytics. Two games include a vendored copy of
[Three.js](https://threejs.org/) (MIT).

## License

[MIT](LICENSE) — use it, copy it, change it, share it. Third-party
components keep their own licenses (Three.js, MIT).
