# Experiment template

Copy this folder to `labs/<slug>/` to start a new experiment. Folders starting with `_` are ignored by the lab.

## Checklist

1. Copy the folder and rename it (`slug` in kebab-case, it becomes `/lab/<slug>`).
2. Update `SLUG` in `index.jsx` and every field of `meta.js`.
3. Keep `status: "draft"` until the experiment meets the CLAUDE.md rules (it only shows in `npm run dev`).
4. Put every visible text in `locales/en.json` and `locales/fr.json`.
5. Replace this README with the experiment's own (40 lines max).

## meta.js fields

| Field | Content |
|---|---|
| `title`, `tagline`, `showcase` | `{ en, fr }` texts for the lab card and page |
| `category` | `games`, `tools`, `art`, `quantum`, `ai` or `misc` |
| `techs` | Tech names shown on the card |
| `thumbnail` | `null` or an imported 640x360 WebP/AVIF (40 KB max) |
| `status` | `draft`, `live` or `archived` |
| `date` | `YYYY-MM-DD`, newest first in the lab |
| `source` | Link to the experiment's code |

## README sections for a real experiment

State, decisions, build commands (wasm), performance results per preset, next steps.
