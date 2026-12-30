/* Bug Catch portal service worker — offline cache for all games */
const CACHE = 'kids-games-v45';
const ASSETS = ["./", "./index.html", "./canvas-compat.js", "./i18n.js", "./lang-ui.js", "./manifest.json", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./games/01-block-coder.html", "./games/02-code-runner.html", "./games/03-sequence-puzzle.html", "./games/04-loop-lab.html", "./games/05-if-then-adventure.html", "./games/06-bug-hunter.html", "./games/07-pixel-painter.html", "./games/08-function-factory.html", "./games/09-number-ninja.html", "./games/10-fraction-frenzy.html", "./games/11-geometry-quest.html", "./games/12-time-teller.html", "./games/13-money-shop.html", "./games/14-pattern-palace.html", "./games/15-plant-lab.html", "./games/16-solar-system-tour.html", "./games/17-animal-match.html", "./games/18-matter-mixer.html", "./games/19-weather-watch.html", "./games/20-logic-puzzles.html", "./games/21-pattern-repeat.html", "./games/22-whats-missing.html", "./games/23-spot-the-difference.html", "./games/24-symmetry-snap.html", "./games/25-sort-it-out.html", "./games/26-baby-animals.html", "./games/27-animal-homes.html", "./games/28-wild-or-farm.html", "./games/29-guess-the-animal.html", "./games/30-feeling-faces.html", "./games/31-toddler-swedish-typing.html", "./games/32-flag-match.html", "./games/33-sound-patterns.html", "./games/34-connect-the-dots.html", "./games/35-word-build.html", "./games/36-color-mixer.html", "./games/37-memory-flash.html", "./games/38-rhyme-time.html", "./games/39-continue-the-drawing.html", "./games/40-maze-runner.html", "./games/41-sliding-puzzle.html", "./games/42-tangram.html", "./games/43-counting-critters.html", "./games/44-bug-bird-spotter.html", "./games/45-landmark-match.html", "./games/46-swedish-words.html", "./games/47-first-sound.html", "./games/48-opposites.html", "./games/49-kindness-choices.html", "./games/50-picture-sudoku.html", "./games/51-balance-scale.html", "./games/52-syllable-clap.html", "./games/53-human-body-explorer.html", "./games/54-magnet-lab.html", "./games/55-rhythm-repeat.html", "./games/56-swedish-numbers.html", "./games/57-variables-vault.html", "./games/58-calm-down-corner.html", "./games/59-tower-planner.html", "./games/60-recycling-sort.html", "./games/61-word-families.html", "./games/62-light-and-shadows.html", "./games/63-swedish-greetings.html", "./games/64-balloon-blast.html", "./games/65-bug-catch.html", "./games/66-pop-up-pals.html", "./games/67-firefly-glow.html", "./games/68-fruit-tumble.html", "./games/69-pond-plop.html", "./games/70-comet-tap.html", "./games/71-puppy-peek.html", "./games/72-star-basket.html", "./games/73-butterfly-net.html", "./games/74-splash-umbrella.html", "./games/75-bubble-wrap.html", "./games/76-tiny-xylophone.html", "./games/77-animal-echo.html", "./games/78-frog-jump.html", "./games/79-trampoline.html", "./games/80-egg-hatch.html", "./games/81-colour-dash.html", "./games/82-bounce-the-ball.html", "./games/83-kite-flyer.html", "./games/84-duckling-line.html", "./games/85-water-the-garden.html", "./games/86-paddle-pop.html", "./games/87-melon-slice.html", "./games/88-sheep-herd.html", "./games/89-odd-one-out.html", "./games/90-whats-missing.html", "./games/91-peekaboo-pairs.html", "./games/92-shadow-match.html", "./games/93-finger-paint.html", "./games/94-bubble-wand.html", "./games/95-drum-kit.html", "./games/96-block-buster.html", "./games/97-word-match.html", "./audio/letters/bs/0.mp3", "./audio/letters/bs/1.mp3", "./audio/letters/bs/2.mp3", "./audio/letters/bs/3.mp3", "./audio/letters/bs/4.mp3", "./audio/letters/bs/5.mp3", "./audio/letters/bs/6.mp3", "./audio/letters/bs/7.mp3", "./audio/letters/bs/8.mp3", "./audio/letters/bs/9.mp3", "./audio/letters/bs/10.mp3", "./audio/letters/bs/11.mp3", "./audio/letters/bs/12.mp3", "./audio/letters/bs/13.mp3", "./audio/letters/bs/14.mp3", "./audio/letters/bs/15.mp3", "./audio/letters/bs/16.mp3", "./audio/letters/bs/17.mp3", "./audio/letters/bs/18.mp3", "./audio/letters/bs/19.mp3", "./audio/letters/bs/20.mp3", "./audio/letters/bs/21.mp3", "./audio/letters/bs/22.mp3", "./audio/letters/bs/23.mp3", "./audio/letters/bs/24.mp3", "./audio/letters/bs/25.mp3", "./audio/letters/bs/26.mp3", "./audio/letters/bs/27.mp3", "./audio/letters/bs/28.mp3", "./audio/letters/bs/29.mp3", "./audio/letters/sv/0.mp3", "./audio/letters/sv/1.mp3", "./audio/letters/sv/2.mp3", "./audio/letters/sv/3.mp3", "./audio/letters/sv/4.mp3", "./audio/letters/sv/5.mp3", "./audio/letters/sv/6.mp3", "./audio/letters/sv/7.mp3", "./audio/letters/sv/8.mp3", "./audio/letters/sv/9.mp3", "./audio/letters/sv/10.mp3", "./audio/letters/sv/11.mp3", "./audio/letters/sv/12.mp3", "./audio/letters/sv/13.mp3", "./audio/letters/sv/14.mp3", "./audio/letters/sv/15.mp3", "./audio/letters/sv/16.mp3", "./audio/letters/sv/17.mp3", "./audio/letters/sv/18.mp3", "./audio/letters/sv/19.mp3", "./audio/letters/sv/20.mp3", "./audio/letters/sv/21.mp3", "./audio/letters/sv/22.mp3", "./audio/letters/sv/23.mp3", "./audio/letters/sv/24.mp3", "./audio/letters/sv/25.mp3", "./audio/letters/sv/26.mp3", "./audio/letters/sv/27.mp3", "./audio/letters/sv/28.mp3", "./audio/letters/en/0.mp3", "./audio/letters/en/1.mp3", "./audio/letters/en/2.mp3", "./audio/letters/en/3.mp3", "./audio/letters/en/4.mp3", "./audio/letters/en/5.mp3", "./audio/letters/en/6.mp3", "./audio/letters/en/7.mp3", "./audio/letters/en/8.mp3", "./audio/letters/en/9.mp3", "./audio/letters/en/10.mp3", "./audio/letters/en/11.mp3", "./audio/letters/en/12.mp3", "./audio/letters/en/13.mp3", "./audio/letters/en/14.mp3", "./audio/letters/en/15.mp3", "./audio/letters/en/16.mp3", "./audio/letters/en/17.mp3", "./audio/letters/en/18.mp3", "./audio/letters/en/19.mp3", "./audio/letters/en/20.mp3", "./audio/letters/en/21.mp3", "./audio/letters/en/22.mp3", "./audio/letters/en/23.mp3", "./audio/letters/en/24.mp3", "./audio/letters/en/25.mp3", "./emoji-flags.js", "./flags/au.svg", "./flags/ba.svg", "./flags/br.svg", "./flags/ca.svg", "./flags/cl.svg", "./flags/cn.svg", "./flags/de.svg", "./flags/dk.svg", "./flags/eg.svg", "./flags/es.svg", "./flags/fi.svg", "./flags/fr.svg", "./flags/gb.svg", "./flags/gr.svg", "./flags/ie.svg", "./flags/in.svg", "./flags/it.svg", "./flags/jo.svg", "./flags/jp.svg", "./flags/kr.svg", "./flags/mx.svg", "./flags/nl.svg", "./flags/no.svg", "./flags/pe.svg", "./flags/pl.svg", "./flags/pt.svg", "./flags/ru.svg", "./flags/se.svg", "./flags/us.svg", "./games/98-prize-wheel.html", "./audio/roulette/bs/0.mp3", "./audio/roulette/bs/1.mp3", "./audio/roulette/bs/2.mp3", "./audio/roulette/bs/3.mp3", "./audio/roulette/bs/4.mp3", "./audio/roulette/bs/5.mp3", "./audio/roulette/bs/6.mp3", "./audio/roulette/bs/7.mp3", "./audio/roulette/bs/8.mp3", "./audio/roulette/bs/9.mp3", "./audio/roulette/bs/10.mp3", "./audio/roulette/bs/11.mp3", "./audio/roulette/bs/12.mp3", "./audio/roulette/bs/13.mp3", "./audio/roulette/bs/14.mp3", "./audio/roulette/bs/15.mp3", "./audio/roulette/bs/16.mp3", "./audio/roulette/bs/17.mp3", "./audio/roulette/bs/18.mp3", "./audio/roulette/bs/19.mp3", "./audio/roulette/sv/0.mp3", "./audio/roulette/sv/1.mp3", "./audio/roulette/sv/2.mp3", "./audio/roulette/sv/3.mp3", "./audio/roulette/sv/4.mp3", "./audio/roulette/sv/5.mp3", "./audio/roulette/sv/6.mp3", "./audio/roulette/sv/7.mp3", "./audio/roulette/sv/8.mp3", "./audio/roulette/sv/9.mp3", "./audio/roulette/sv/10.mp3", "./audio/roulette/sv/11.mp3", "./audio/roulette/sv/12.mp3", "./audio/roulette/sv/13.mp3", "./audio/roulette/sv/14.mp3", "./audio/roulette/sv/15.mp3", "./audio/roulette/sv/16.mp3", "./audio/roulette/sv/17.mp3", "./audio/roulette/sv/18.mp3", "./audio/roulette/sv/19.mp3", "./audio/roulette/en/0.mp3", "./audio/roulette/en/1.mp3", "./audio/roulette/en/2.mp3", "./audio/roulette/en/3.mp3", "./audio/roulette/en/4.mp3", "./audio/roulette/en/5.mp3", "./audio/roulette/en/6.mp3", "./audio/roulette/en/7.mp3", "./audio/roulette/en/8.mp3", "./audio/roulette/en/9.mp3", "./audio/roulette/en/10.mp3", "./audio/roulette/en/11.mp3", "./audio/roulette/en/12.mp3", "./audio/roulette/en/13.mp3", "./audio/roulette/en/14.mp3", "./audio/roulette/en/15.mp3", "./audio/roulette/en/16.mp3", "./audio/roulette/en/17.mp3", "./audio/roulette/en/18.mp3", "./audio/roulette/en/19.mp3", "./games/99-bug-buddies.html", "./games/100-push-the-crates.html", "./games/101-mars-colony-planner.html", "./games/102-caravan-trader.html", "./games/103-bridge-builder.html", "./games/104-parking-pro.html", "./games/105-rally-rampage.html", "./games/106-islamic-phrases.html", "./games/107-count-with-me.html", "./audio/sfx/chomp1.wav", "./audio/sfx/chomp2.wav", "./audio/phrases/bs/bismillah.mp3", "./audio/phrases/bs/alhamdulillah.mp3", "./audio/phrases/bs/allahuakbar.mp3", "./audio/phrases/bs/subhanallah.mp3", "./audio/phrases/bs/mashaallah.mp3", "./audio/phrases/bs/inshaallah.mp3", "./audio/phrases/bs/assalamualaikum.mp3", "./audio/phrases/bs/waalaikumassalam.mp3", "./audio/phrases/bs/astaghfirullah.mp3", "./audio/phrases/bs/yarhamukallah.mp3", "./audio/phrases/bs/jazakallahu.mp3", "./audio/count/bs/1.mp3", "./audio/count/bs/2.mp3", "./audio/count/bs/3.mp3", "./audio/count/bs/4.mp3", "./audio/count/bs/5.mp3", "./audio/count/bs/6.mp3", "./audio/count/bs/7.mp3", "./audio/count/bs/8.mp3", "./audio/count/bs/9.mp3", "./audio/count/bs/10.mp3", "./audio/count/bs/11.mp3", "./audio/count/bs/12.mp3", "./audio/count/bs/13.mp3", "./audio/count/bs/14.mp3", "./audio/count/bs/15.mp3", "./audio/count/bs/16.mp3", "./audio/count/bs/17.mp3", "./audio/count/bs/18.mp3", "./audio/count/bs/19.mp3", "./audio/count/bs/20.mp3", "./audio/phrases/sv/bismillah.mp3", "./audio/phrases/sv/alhamdulillah.mp3", "./audio/phrases/sv/allahuakbar.mp3", "./audio/phrases/sv/subhanallah.mp3", "./audio/phrases/sv/mashaallah.mp3", "./audio/phrases/sv/inshaallah.mp3", "./audio/phrases/sv/assalamualaikum.mp3", "./audio/phrases/sv/waalaikumassalam.mp3", "./audio/phrases/sv/astaghfirullah.mp3", "./audio/phrases/sv/yarhamukallah.mp3", "./audio/phrases/sv/jazakallahu.mp3", "./audio/count/sv/1.mp3", "./audio/count/sv/2.mp3", "./audio/count/sv/3.mp3", "./audio/count/sv/4.mp3", "./audio/count/sv/5.mp3", "./audio/count/sv/6.mp3", "./audio/count/sv/7.mp3", "./audio/count/sv/8.mp3", "./audio/count/sv/9.mp3", "./audio/count/sv/10.mp3", "./audio/count/sv/11.mp3", "./audio/count/sv/12.mp3", "./audio/count/sv/13.mp3", "./audio/count/sv/14.mp3", "./audio/count/sv/15.mp3", "./audio/count/sv/16.mp3", "./audio/count/sv/17.mp3", "./audio/count/sv/18.mp3", "./audio/count/sv/19.mp3", "./audio/count/sv/20.mp3", "./audio/phrases/en/bismillah.mp3", "./audio/phrases/en/alhamdulillah.mp3", "./audio/phrases/en/allahuakbar.mp3", "./audio/phrases/en/subhanallah.mp3", "./audio/phrases/en/mashaallah.mp3", "./audio/phrases/en/inshaallah.mp3", "./audio/phrases/en/assalamualaikum.mp3", "./audio/phrases/en/waalaikumassalam.mp3", "./audio/phrases/en/astaghfirullah.mp3", "./audio/phrases/en/yarhamukallah.mp3", "./audio/phrases/en/jazakallahu.mp3", "./audio/count/en/1.mp3", "./audio/count/en/2.mp3", "./audio/count/en/3.mp3", "./audio/count/en/4.mp3", "./audio/count/en/5.mp3", "./audio/count/en/6.mp3", "./audio/count/en/7.mp3", "./audio/count/en/8.mp3", "./audio/count/en/9.mp3", "./audio/count/en/10.mp3", "./audio/count/en/11.mp3", "./audio/count/en/12.mp3", "./audio/count/en/13.mp3", "./audio/count/en/14.mp3", "./audio/count/en/15.mp3", "./audio/count/en/16.mp3", "./audio/count/en/17.mp3", "./audio/count/en/18.mp3", "./audio/count/en/19.mp3", "./audio/count/en/20.mp3"];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML pages are network-first so portal/game updates show on the very next load;
  // everything else stays stale-while-revalidate for instant offline play.
  const isHTML = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  if (isHTML) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        const cached = await cache.match(req, {ignoreSearch: true}) || await cache.match('./index.html');
        if (cached) return cached;
        return Response.error();
      }
    })());
    return;
  }

  // stale-while-revalidate: serve from cache right away, refresh it in the background
  const network = fetch(req).then(res => {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
    }
    return res;
  }).catch(() => null);
  event.waitUntil(network.then(() => null).catch(() => null));

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, {ignoreSearch: true});
    if (cached) return cached;
    const fresh = await network;
    if (fresh) return fresh;
    if (req.mode === 'navigate') {
      const fallback = await cache.match('./index.html');
      if (fallback) return fallback;
    }
    return Response.error();
  })());
});
