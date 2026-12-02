# Enter The Matrix — Digital Rain

A faithful, dependency-free recreation of the iconic **"digital rain"** effect from *The Matrix*, built with vanilla HTML5 Canvas.

![Digital Rain](screenshot.png)

## Features

- **Authentic Matrix effect** — coherent vertical streams of green characters; not just a snowstorm.
- **Mixed character set** — Japanese Katakana + ASCII letters + numbers (toggleable).
- **Smooth animation** — frame-rate independent, painted at ~60fps with a fading trail.
- **Crisp on retina** — canvas backing resolution scales with `devicePixelRatio`.
- **Accessible** — honors `prefers-reduced-motion`; full keyboard control (`Space`, `R`).
- **Lightweight** — pure vanilla JS/CSS, no build step, no dependencies.
- **Highly controllable** — speed, character set, color, and density in one dock.

## Controls

| Control | How |
|---|---|
| **Pause / Play** | Button or press **Space** |
| **Speed** | Slider (1–20) |
| **Characters** | Dropdown: both / katakana / alphabet / numbers |
| **Color** | Color picker |
| **Density** | Slider (4–24 columns) |
| **Reset** | Press **R** to revert all to defaults |

## Run it

No build step required.

```bash
# Start a local static server, then open http://localhost:8000
npm run dev            # uses python3 -m http.server
# or
python3 -m http.server 8000
```

Alternatively, open `index.html` directly in any modern browser.

## How it works

Each screen column has its own rain stream. A per-column phase offset plus a
smooth sinusoidal speed wobble turns the scrolling rows into the vertical
streams you see on screen. A semi-transparent black backdrop is drawn every
frame, which creates the fading "trail" behind the characters. The animation
handler is driven by `requestAnimationFrame` with a time accumulator, so the
rain scrolls at a constant speed regardless of refresh rate.

```
canvas (full-screen) → rgba(0,0,0,0.06) trail → draw chars per column
```

## Customization

The defaults live in `script.js` (`config` object) and the character sets in
`CHAR_SETS`. Change the font size in `style.css` / `script.js` (`FONT_SIZE`),
the stream phase gap (`STREAM_SPREAD`), or the trail opacity in
`style.css` (`rgba(0, 0, 0, 0.06)`).

## Project structure

```
enter-the-matrix/
├── index.html          # Entry page
├── style.css           # Layout, panel, and visual styling
├── script.js           # Rain animation engine + controls
├── package.json        # Metadata + dev script
├── LICENSE             # MIT License
├── README.md           # You are here
└── screenshot.png      # Demo screenshot
```

## Contributing

Contributions are welcome. To add a feature:

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes with a clear message.
4. Push to the branch and open a Pull Request.

## License

MIT © [Yasaswi Anjan](https://github.com/YasaswiAnjan). See [`LICENSE`](LICENSE).

## Inspiration

Inspired by the "digital rain" effect from *The Matrix* (1999), directed by the
Wachowskis.
