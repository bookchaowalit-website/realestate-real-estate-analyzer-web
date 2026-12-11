# Design

**Identity (2026-12-11): an architect's blueprint.** A drawing sheet in deep blueprint blue with a fine grid,
white linework, square outlined panels, a brick accent, and dimension lines over the key figures.

The page still uses the shared **Dashboard shell** for structure and behaviour ([`DASHBOARD.md`](DASHBOARD.md),
`app/dashboard-shell.css`); this app's own look lives in `app/blueprint.css`, imported after the shell, which
overrides the `--ds-*` tokens and the shapes. One theme for light and dark alike (`color-scheme: dark`).

## Fonts

- **Space Grotesk** (words, headings) and **JetBrains Mono** (all figures: stat values, row values, inputs, pills),
  both through `next/font/google` (self-hosted at build time).
- **Noto Sans Thai** stays for the baht sign and Thai words.

## Palette and contrast

| Token | Value | Checked against |
|---|---|---|
| `--ds-bg` | `#0c3263` blueprint blue, grid lines 6% / 12% white every 16 / 80 px | — |
| `--ds-surface` | `#0a2a55` panels and tiles | — |
| `--ds-fg` | `#f3f7ff` | 11.8:1 on bg, 13.3:1 on surface |
| `--ds-muted` | `#b7c8e6` | 7.5:1 on bg (6.2:1 on a grid line), 8.4:1 on surface |
| `--ds-accent` | `#ffb38a` links | 8.2:1 on surface, 5.7:1 on a selected row |
| `--re-brick` | `#f08a63` button fill, selection bar, slider, dimension lines | 5.2:1 on bg; button text `#0a1f40` on it 6.6:1 |
| `--ds-chart` | `#e9f1ff` share bars | 7.6:1 on their track `#1d4c88` |
| `--re-edge` | `#7f9fd0` panel outlines | 4.7:1 on bg |
| `--ds-field-line` | `#8fb0e0` input edges | 6.4:1 on surface |
| `--ds-focus` | `#ffd166` 3px focus ring | 8.8:1 on bg, 9.9:1 on surface |

## Signature

**Dimension lines:** each stat tile's figure carries an architect's dimension line above it (end ticks and a thin
rule in brick, `.ds-stat-value::before`); in forced colours it draws in `CanvasText`. The h1 has a short brick rule
under it, and the top bar reads like a drawing's title strip (uppercase name, mono tagline).
