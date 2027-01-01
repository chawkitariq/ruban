# Ruban

A graphic style for any website or app: titles laid on yellow blades, blue chalk drawings, smooth white plaster on a soft green wall. Bold at first sight, calm to read. *Ruban* is French for ribbon, and for the blade of a tape measure.

![Ruban at a glance: a website with a title on three yellow blades and a chalk drawing of a house, a phone app, a table, buttons, fields and the palette](docs/preview.png)

The look comes from a tape measure. The subject does not have to: a restaurant, a portfolio, a shop, a school or a dashboard all work. `index.html` shows every part, and two full pages show the range:

| Example | Kind of page |
|---|---|
| [`examples/restaurant.html`](examples/restaurant.html) | A showcase site, with nothing to measure |
| [`examples/training.html`](examples/training.html) | A tracking app, with the optional gauges |

## Use it

```html
<link rel="stylesheet" href="ruban.css">
```

Copy the file into your project. The theme follows the device, or is forced with `data-theme="light"` or `"dark"` on `<html>`. The font, Barlow, loads from Google Fonts; host it yourself if the site must not load anything from outside.

| File | Role |
|---|---|
| `ruban.css` | Single source of colours, font, shapes and components |
| `tape.js` | Only for the large measuring tape |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |
| `docs/preview.html` | Source of the image above |

## What makes the style

- **Yellow blade** (`.banner`, `.pull`, `.tag`): the signature. Black ticks on top, a black hook at the end. One or two large ones per screen.
- **Blue chalk**: buttons, links, selection, drawings, and a dusty line under one word (`.snapped`) or one heading (`.snap`).
- **Plaster** (`.plaster`): white surfaces with long soft edges. All reading happens here.
- **Green wall**: it stays visible around every surface.
- **Small red flags** (`.flag`): a number or a word, never a large area.
- **Black case**: the dark counterpart of the blade, for one short fact.

```html
<h1 class="banner"><span>Lunch is</span><span>whatever</span><span>swam by.</span></h1>
```

Each `<span>` is a line on its own blade. Keep lines under 14 characters so they fit a phone.

## Draw

Drawings show your subject, not tools. Everything is an SVG with the class `draw`:

1. Blue strokes, round ends, no filled outline.
2. One yellow shape (`class="tint"`), slightly out of line with the strokes.
3. The chalk grain comes from the small `dust` filter at the top of `examples/restaurant.html`.
4. Simple enough to be drawn on a wall in ten seconds.

## Compose a page

- **First screen**: a banner, two lines of text, one drawing. Nothing else.
- **Then plaster**: one idea per surface, `.grid` for two to four cards, `.lines` for a menu, a price list or a programme.
- **One `.pull`** before the end, with one message and one button.
- **Small radii** (2 px), thin rules, no shadow.

## Optional: when there is something to measure

A page that holds quantities (days, kilometres, pages) can turn them into lengths. Any other page does without this part.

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

## Avoid

- Bringing the building site along: no tools, helmets or measuring words unless that is your subject.
- Long text on yellow, or yellow on every block: the signature wears out.
- Torn or rough edges, paper textures, handwriting.
- Gradients, blur, soft shadows.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow.
- [ ] The first screen has its blade and its drawing, and the drawing is about your subject.

## Licence

[MIT](LICENSE): use, modify and sell anything, as long as the copyright notice and the licence stay with the files you copy. Keep `LICENSE` next to them.

The Barlow font is not included. It comes from Google Fonts and keeps its own licence.
