# Mars, Ano Na?

A first-person 3D hide-and-chase game set in a small Philippine barangay and its open-air market. You owe Mars money, you have none, and you have to hide for 3 minutes. Five rounds, each with its own scenery and ending.

## Play it on your computer

There is nothing to install or build. In this folder, run:

```
npx serve
```

Then open the address it shows.

## Files

- `index.html`: the whole game
- `lib/`: three.js r147, the 3D library
- `fonts/`: Bowlby One and Barlow Semi Condensed
- `img/`: the logo picture on the loading screen and the icons
- `site.webmanifest`: lets a phone add the game to its Home Screen and open it in full screen
- `tests/`: automatic checks, not needed to play

## Tests

They open the real game in Chromium. In the `tests` folder, run:

```
npm install && npx playwright install chromium
npm test
```
