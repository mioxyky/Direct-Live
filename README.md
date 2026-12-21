<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <img src="docs/logo-light.svg" alt="Falix.js" height="72">
  </picture>
</p>

<p align="center">A minimal real-time local clock built with Next.js.</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/fichiers-dark.png">
  <img src="docs/fichiers-light.png" alt="fichier">
</picture>



## Features

- Displays the device's local time in `HH:mm:ss` format.
- Animates changing digits with a vertical rolling transition.
- Shows the local date and time zone.
- Supports automatic, light, dark, and OLED themes with a pure black background in OLED mode.
- Remembers the selected theme on the device.
- Displays only the clock in mobile landscape mode.
- Offers a fullscreen view with the time and date. Click the display or press Escape to exit.
- Includes a custom vector logo.

## Installation

Install Node.js and npm, then open a terminal in the project directory.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production

```bash
npm run build
npm run start
```

## Project structure

```text
app/
  layout.js           Page layout and metadata
  page.js             Clock and digit animation
  theme-switcher.js   Theme selector
  display-controls.js  Theme and fullscreen controls
  globals.css         Styles and responsive layout
public/
  logo.svg            Direct Live logo
```

The browser provides the device's local time and time zone. The automatic theme follows the system's color preference.

## License

See [LICENSE](./LICENSE).

