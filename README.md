# ColorCycle

An interactive RGB color cycling tool. Set starting hex values and increment rates per channel, then watch the color shift continuously over time.

<img width="822" height="654" alt="image" src="https://github.com/user-attachments/assets/07ea02e1-e961-4929-aaec-5ec8037c6465" />

<img width="870" height="633" alt="image" src="https://github.com/user-attachments/assets/5558da2b-115c-441c-97fe-3bb9b765028c" />


## Features

- Per-channel hex input with inline validation
- Configurable increment per channel (positive or negative)
- Adjustable cycle interval (125ms – 2000ms)
- Live color format switching: Hex, RGB, HSL
- Inputs lock while cycling, unlock on stop

## Running locally

This project uses ES Modules, so it requires an HTTP server:

```bash
npx serve .
# or
python3 -m http.server
```

Then open `http://localhost:3000` (or whichever port is shown).

## File structure

```
colorcycle/
  index.html   # Markup and structure
  style.css    # All styles
  utils.js     # Pure functions: color math, formatting, validation
  dom.js       # Element refs and DOM helpers
  app.js       # State, cycle logic, event wiring
```

## Dev stages

| Stage | Focus |
|-------|-------|
| 1 | HTML structure + CSS, no JS |
| 2 | Core JS: validation, cycle, start/stop |
| 3 | Bonus features: interval slider, format switcher |
| 4 | Refactor: ES modules, blur validation, README |
| 5 | Efficiency: CHANNELS config, parse-once increments, conditional HSL |
