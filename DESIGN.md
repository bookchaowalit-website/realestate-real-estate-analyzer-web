# Design

**Identity (2026-12-11): an architect's blueprint.** A drawing sheet with a fine grid, square outlined panels,
a brick accent, and dimension lines over the key figures. It follows the system theme: in light a drafting sheet
(pale blue paper, navy ink), in dark the blueprint itself (deep blueprint blue, white linework).

The page still uses the shared **Dashboard shell** for structure and behaviour ([`DASHBOARD.md`](DASHBOARD.md),
`app/dashboard-shell.css`); this app's own look lives in `app/blueprint.css`, imported after the shell, which
overrides the `--ds-*` tokens and the shapes for both themes (the shell's `color-scheme: light dark` stays).

## Fonts

- **Space Grotesk** (words, headings) and **JetBrains Mono** (all figures: stat values, row values, inputs, pills),
  both through `next/font/google` (self-hosted at build time).
- **Noto Sans Thai** stays for the baht sign and Thai words.

## Palette and contrast

Grid lines are opaque colours (minor every 16 px, major every 80 px), so crossings never stack into a stronger
patch behind text.

| Token | Light | Dark | Checked against (light / dark) |
|---|---|---|---|
| `--ds-bg` | `#eef3fb` | `#0c3263` | — |
| grid minor / major | `#dfe8f6` / `#cddaf0` | `#1b3e6c` / `#294b76` | — |
| `--ds-surface` panels and tiles | `#ffffff` | `#0a2a55` | — |
| `--ds-fg` | `#0c2a55` | `#f3f7ff` | on bg 12.8:1 / 11.8:1, on surface 14.2:1 / 13.3:1 |
| `--ds-muted` | `#465d85` | `#b7c8e6` | on bg 6.0:1 / 7.5:1, on a major grid line 4.7:1 / 5.3:1, on surface 6.6:1 / 8.4:1 |
| `--ds-accent` links | `#a23a12` | `#ffb38a` | on surface 6.7:1 / 8.2:1, on a selected row 5.4:1 / 5.7:1 |
| `--re-brick` button fill, selection bar, slider, dimension lines | `#a23a12` | `#f08a63` | on bg 6.0:1 / 5.2:1; button text on it 6.7:1 / 6.6:1 |
| `--ds-chart` share bars | `#0c3263` | `#e9f1ff` | on their track 10.8:1 / 7.6:1 |
| `--re-edge` panel outlines | `#4a6ea6` | `#7f9fd0` | on bg 4.6:1 / 4.7:1 |
| `--ds-field-line` input edges | `#5a7bb0` | `#8fb0e0` | on surface 4.3:1 / 6.4:1 |
| `--ds-focus` 3px focus ring | `#1257c9` | `#ffd166` | on bg 5.8:1 / 8.8:1, on surface 6.5:1 / 9.9:1 |

Tone colours (green, amber, grey, red) are the shell's in light and blueprint-tinted in dark.

## Signature

**Dimension lines:** each stat tile's figure carries an architect's dimension line above it (end ticks and a thin
rule in brick, `.ds-stat-value::before`); in forced colours it draws in `CanvasText`. The h1 has a short brick rule
under it, and the top bar reads like a drawing's title strip (uppercase name, mono tagline).
