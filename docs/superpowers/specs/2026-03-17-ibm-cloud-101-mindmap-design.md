# IBM Cloud 101 Interactive Mindmap — Design Spec

**Date:** 2026-03-17
**Status:** Approved
**Target:** GitHub Pages (static, no build step)

---

## Overview

A single-page interactive radial mindmap of IBM Cloud services, replacing the previous MkDocs site. Built with D3.js v7 loaded from CDN. No bundler, no build pipeline — four files served directly via GitHub Pages.

---

## Architecture

```
ibmcloud-101/
├── index.html     # Entry point — loads D3 from CDN, wires CSS + JS
├── style.css      # All visual styling — theme, nodes, edges, popup, animations
├── data.js        # Mindmap content — JS object, extensible per node
└── mindmap.js     # All D3 logic — layout, render, zoom/pan, interactions
```

`data.js` is intentionally decoupled from `mindmap.js` so content can be updated without touching rendering logic.

---

## Visual Design

**Font:** IBM Plex Sans (Google Fonts) for all labels. IBM Plex Mono for URLs/links in popups.

**Background:** `#0d1117` — deep near-black with slight blue undertone.

**Branch colors** (one per top-level category, inherited by all descendants):

| Category | Color |
|---|---|
| Infrastructure (IaaS) | `#F1C21B` |
| Containers | `#FF6B6B` |
| Observability | `#2DD4BF` |
| Security | `#60A5FA` |
| watsonx | `#C084FC` |
| Databases | `#A78BFA` |
| Platform Automation | `#FB923C` |
| Backup and Recovery | `#FACC15` |

**Nodes:** Pill-shaped (rounded rect) with colored border and semi-transparent fill. Root node: white text on `#1e3a5f`.

**Edges:** Smooth cubic bezier curves, colored by branch at 60% opacity.

**Hover:** Node brightens + full-opacity edge path to root. Cursor: `pointer` on expandable nodes, `crosshair` on leaf nodes (double-click available).

---

## Data Model

Each node in `data.js` follows this shape:

```js
{
  id: "unique-id",           // required — used for D3 key binding
  label: "Display Name",     // required
  color: "#hex",             // top-level nodes only — inherited by subtree
  description: "...",        // optional — omit on structural/category nodes
  links: [                   // optional — omit on structural/category nodes
    { text: "IBM Docs", url: "https://..." }
  ],
  children: []               // omit on leaf nodes
}
```

Content depth varies by level:
- **Root + top-level categories:** No `description` or `links` — structural only
- **Mid-level nodes:** May have `description`, links optional
- **Leaf nodes:** Full content when available; graceful fallback when not yet populated

---

## Layout

**D3 radial tree** (`d3.tree()` in polar coordinates).

- Root rendered at viewport center
- Branches radiate outward with angular spread weighted by subtree size (subtrees with more descendants get proportionally more arc)
- Fallback: if a single subtree consumes >60% of arc space, redistribute remaining arc evenly among siblings

**Zoom/pan:** `d3.zoom()` — scroll to zoom, drag background to pan. Reset button re-centers at default zoom.

---

## Interactions

| Action | Behavior |
|---|---|
| Single click node | Expand / collapse children |
| Double-click node | Open info popup (only if `description` or `links` present) |
| Scroll / pinch | Zoom in/out |
| Drag background | Pan |
| Esc | Close popup |
| Click outside popup | Close popup |
| Reset button | Re-center + restore default zoom |

**Popup design:** Centered modal overlay. Contains node name (heading), description (body text), and links (list of anchor tags). If a node has no content, double-click does nothing (no empty popup).

---

## Dev Server

```
python3 -m http.server 8000
```

Configured in `.claude/launch.json`. No build step required — serve from project root.

---

## Out of Scope

- Search / filter functionality
- Mobile-optimized touch layout
- Server-side rendering
- Any build tooling (Webpack, Vite, etc.)
