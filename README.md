# Ruban

A graphic style for tools that count something: days, kilometres, pages, litres. Every quantity becomes a length of yellow tape measure, laid on smooth plaster. Light, calm, quick to read. *Ruban* is French for ribbon, and for the blade of a tape measure.

[![Example website made with Ruban: a marathon training log, with runs marked along a 42 km tape measure and a table where each distance is a piece of tape](docs/preview.png)](examples/training.html)

Open `index.html` to see everything, and `examples/training.html` for a complete page.

## Use it

```html
<link rel="stylesheet" href="ruban.css">
<script src="tape.js" defer></script> <!-- only for the large tape -->
```

Copy both files into your project. The theme follows the device, or is forced with `data-theme="light"` or `"dark"` on `<html>`. The font, Barlow, loads from Google Fonts; host it yourself if the site must not load anything from outside.

| File | Role |
|---|---|
| `ruban.css` | Single source of colours, font, shapes and components |
| `tape.js` | Draws the large tape and its two handles |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |

## Four colours, four jobs

- **Yellow measures.** A piece of tape is always a quantity. The name tag and the edge of a tip are the only exceptions.
- **Blue is touched**: buttons, links, selection, bars and handles.
- **Red counts** the major marks, and says that a promise was broken. Never decoration.
- **Black is not out yet**: the case holds what has not started, and the hook ends a length.

## The tape

```html
<div class="tape" data-max="130" data-step="10" data-major="30" data-filter
     data-values='[{"at":12,"size":4,"label":"Shown on hover"},{"at":84,"size":9,"hot":true}]'>
  <div class="case">Not started<b>8 items</b></div>
</div>
```

`at` is the position, `size` the height of the bar, `hot` turns it red. With `data-filter`, two handles appear and the element fires a `tape` event with `{from, to}` in `event.detail`. `data-from` and `data-to` name the handles for screen readers.

On one line, the gauge needs no script. Diamonds mark events along the way:

```html
<span class="gauge" style="--v:112;--max:130"><i style="--at:44"></i></span>
```

Change `--step` and `--major-step` to fit the unit. Always write the number next to the gauge: short lengths are hard to compare.

## Compose a page

- **Open with a sentence**, not with a row of figures: “Your longest run is 30 km. Twelve to go.”
- **One large tape per page**, in the first surface. The same scale then runs through every gauge below it.
- **Plaster on the wall**: text sits on a `.plaster` surface, and the green wall stays visible around it.
- **One chalk line** (`.snap`) per surface, between its heading and its list.
- **Small radii** (2 px), thin rules, no shadow.

## Avoid

- Yellow as a background or a button.
- A tape for something that is not a quantity.
- Torn or rough edges: plaster is smoothed, the wave stays long and low.
- Handwriting, paper textures, tool icons as decoration.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow.
- [ ] Every yellow length has its number, and the scale is the same everywhere.

## Licence

[MIT No Attribution](LICENSE) (MIT-0): use, modify and sell anything, no credit required.

The Barlow font is not included. It comes from Google Fonts and keeps its own licence.
