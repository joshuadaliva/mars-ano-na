# Mars, Ano Na?

A first-person 3D hide-and-chase game set in a small Philippine barangay and its open-air market. You owe Mars money, you have none, and you have to hide for 3 minutes. Five rounds, each with its own scenery and ending.

## Play it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer. In this folder, run:

```
npm install
npm run dev
```

Then open the address it shows. To try it on a phone, open the "Network" address on a phone that uses the same Wi-Fi.

`npm run build` makes the finished game in `dist/`. Vercel does this by itself (see `vercel.json`).

## Files

- `index.html`: only the page: the screens, buttons and text
- `src/main.js`: the loading screen, which then starts the game
- `src/all.js`: the list of every game file, **in the order they must run**
- `src/core/`: the renderer, saved progress, the state of a round, the loop that runs for every picture
- `src/world/`: skies, materials, pickups, fireworks, rain
- `src/places/`: barangay, market, school, carnival, fiesta
- `src/characters/`: Aling Maria, the neighbours, the crowds
- `src/ai/`: how Aling Maria hears, searches, chases and gets angry
- `src/player/`: controls, walking, hiding, items, hands
- `src/audio/`: music, sound effects, voices, breathing
- `src/story/`: the rounds, what people say, the intro, getting caught, the endings
- `src/ui/`: home screen, settings, score, minimap, messages
- `src/styles/`: how the screens look
- `public/`: files used as they are: three.js r147 (`lib/`), sounds (`snd/`), fonts, pictures and Aling Maria's 3D model (`models/`)
- `tests/`: automatic checks, not needed to play

## Changing the code

- Each file takes what it needs from `all.js`, and lists at the bottom what other files may use.
- A file cannot change a variable of another file directly. It calls a function for that: `setMode('play')`, not `mode = 'play'`.
- A new file goes into the list in `all.js`, after the files it needs while loading.

## Tests

They build the game and open it in Chromium. Run `npm install` in this folder once, then in the `tests` folder:

```
npm install && npx playwright install chromium
npm test
```
