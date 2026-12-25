# Stencil Maker — Free Cut-Ready SVG, LightBurn DXF & 120+ Templates

[![Online Stencil Maker](https://img.shields.io/badge/Online%20Stencil%20Maker-PicToStencil.com-1f516c.svg)](https://pictostencil.com/)
[![Download ZIP Release](https://img.shields.io/badge/Download-v1.0.0%20Full%20ZIP%20Pack-0f172a.svg)](https://github.com/hanshan0228/stencil-maker/releases/tag/v1.0.0)
[![Free Templates](https://img.shields.io/badge/Templates-120%2B%20Cut--Ready%20SVGs-1f516c.svg)](CATALOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563eb.svg)](LICENSE)

**Open-source stencil toolkit & 120+ cut-ready stencil templates** built for **Cricut Design Space, Silhouette Studio, LightBurn / xTool laser cutters, multi-layer spray painting, and wireless thermal tattoo printers (Phomemo M08F / Spirit transfer paper)**.

Includes a **zero-dependency Node.js SVG-to-millimeter DXF CLI** (`$INSUNITS = 4`), **3 machine-verified engineering sample files**, and **120 MIT-licensed cut-ready SVG templates**.

> **Need to convert any photo — or a ChatGPT / Midjourney / Gemini image — into a cut-ready stencil in seconds?**
> Open the full browser studio at **[PicToStencil.com — Free Online Stencil Maker](https://pictostencil.com/)** (1 free daily AI stencil preview, no account required):
> - **[Photo to Stencil Maker](https://pictostencil.com/)** — AI background cleanup + closed Bézier vector tracing
> - **[ChatGPT & Midjourney Image to Cut-Ready Stencil](https://pictostencil.com/ai-image-to-cut-stencil/)** — fix floating islands with auto-bridges for Cricut & LightBurn
> - **[Tattoo Stencil Maker (Auto-Mirror PDF)](https://pictostencil.com/tattoo-stencil-maker/)** — 0.3 mm fine-line thermal sheets
> - **[Custom Letter & Giant Banner Stencil Maker](https://pictostencil.com/letter-stencil-maker/)** — bridged A–Z fonts & multi-page tiled poster PDFs

---

## Real Physical Output Results

| 3-Layer Spray Mural (4-Corner Marks) | Mirrored Spirit Thermal Tattoo PDF | 7.5 mil Mylar Cut (0 Floating Islands) |
| :---: | :---: | :---: |
| ![3-Layer Spray Stencil on Concrete](assets/real-spray-wall.jpg) | ![Mirrored Thermal Tattoo Stencil](assets/real-tattoo-transfer.jpg) | ![7.5 mil Mylar Cut Stencil on Mat](assets/real-mylar-cut.jpg) |

---

## Quick Start: Open-Source SVG to Millimeter LightBurn DXF CLI

Convert any stencil SVG in this repository (or your own vector file) into an exact **millimeter-scaled DXF (`$INSUNITS = 4`)** with optional **4-corner `+` registration marks** — zero npm dependencies required (Node.js 18+):

```bash
git clone https://github.com/hanshan0228/stencil-maker.git
cd stencil-maker

# Export a 150 mm LightBurn / xTool DXF with millimeter $INSUNITS=4 header
node cli/svg-to-dxf.mjs stencils/animals/animal-geometric-wolf.svg --width-mm 150 --out wolf-150mm.dxf

# Add 4-corner registration crosshairs for multi-layer spray stencils
node cli/svg-to-dxf.mjs stencils/floral/floral-mandala-rose.svg --width-mm 200 --marks --out rose-200mm.dxf
```

---

## Verified Machine-Ready Engineering Samples

Open these 3 verified files directly in **Cricut Design Space**, **LightBurn**, **xTool Creative Space**, or **AutoCAD** to verify path closure, bridge integrity, and millimeter scaling before cutting:

| Sample File | Verified Engineering Spec | Target Machine |
| :--- | :--- | :--- |
| [`pictostencil-wolf-cricut-150mm.svg`](engineering-samples/pictostencil-wolf-cricut-150mm.svg) | **150 × 150 mm** · Closed Bézier paths · **0 floating islands** | Cricut Explore / Maker, Silhouette Cameo, Inkscape |
| [`pictostencil-wolf-lightburn-150mm.dxf`](engineering-samples/pictostencil-wolf-lightburn-150mm.dxf) | **150 × 150 mm** · `$ACADVER AC1015` · `$INSUNITS = 4` (mm) · Closed `LWPOLYLINE` | LightBurn, xTool Creative Space, LaserGRBL, AutoCAD |
| [`pictostencil-3layer-spray-200mm.svg`](engineering-samples/pictostencil-3layer-spray-200mm.svg) | **200 × 200 mm** · 3 tonal spray layers + **4-corner `+` registration crosshairs** | 7.5 mil Mylar multi-layer spray paint murals |

---

## Stencil Maker Workflows Supported

### 1. Cricut & Silhouette SVG Stencil Maker
- Generates closed-contour Bézier SVG paths with automatic island detection and structural bridges so inner pieces (eyes, letter counters like `A, B, D, O, P, Q, R`) never fall out on 4–7.5 mil PET Mylar or vinyl.
- Try online: **[Cricut Stencil Maker](https://pictostencil.com/cricut-stencil-maker/)** · Guide: [Best Mylar Thickness for Cricut Stencils](https://pictostencil.com/guides/best-mylar-thickness-for-cricut-stencils/)

### 2. Laser Cutting LightBurn DXF Stencil Generator
- Exports closed `LWPOLYLINE` DXF files explicitly tagged with `$INSUNITS = 4` (millimeters), preventing US inch/mm import mismatches in LightBurn and AutoCAD.
- Try online: **[Laser Cutting Stencil Maker](https://pictostencil.com/laser-cutting-stencil-maker/)**

### 3. Tattoo Stencil Maker (Auto-Mirror Thermal PDF)
- Extracts clean 0.3 mm fine-line outlines with horizontal auto-mirroring and 1:1 physical US Letter / A4 scaling for Phomemo M08F, Brother PocketJet, and Spirit hectograph transfer paper.
- Try online: **[Tattoo Stencil Maker](https://pictostencil.com/tattoo-stencil-maker/)** · Guide: [How to Print a Tattoo Stencil](https://pictostencil.com/guides/how-to-print-tattoo-stencil/)

### 4. Multi-Layer Spray Paint Stencil Maker
- Separates portraits and street-art graphics into 2–4 flat tonal sheets (Darkest, Midtone, Highlight) with aligned 4-corner `+` registration marks for crisp concrete, canvas, and wood murals.
- Try online: **[Multi-Layer Spray Paint Stencil Maker](https://pictostencil.com/spray-paint-stencil-maker/)** · Guide: [Multi-Layer Spray Paint Stencil Guide](https://pictostencil.com/guides/how-to-make-multi-layer-spray-paint-stencil/)

---

## 120+ Free Cut-Ready Stencil Templates by Category

All 120 SVG templates in `stencils/` are **MIT-licensed** (free for personal crafts, Etsy sellers, laser workshops, and tattoo studios). Browse the complete file-by-file directory in **[CATALOG.md](CATALOG.md)**.

| Category | Folder & Index | Count | Online Interactive Editor |
| :--- | :--- | :---: | :--- |
| **Fine-Line Tattoo Transfers** | [`stencils/tattoo/`](stencils/tattoo/README.md) | 16 SVGs | [Customize Online](https://pictostencil.com/gallery/tattoo/) |
| **Animals & Wildlife** | [`stencils/animals/`](stencils/animals/README.md) | 14 SVGs | [Customize Online](https://pictostencil.com/gallery/animals/) |
| **Botanical & Floral** | [`stencils/floral/`](stencils/floral/README.md) | 14 SVGs | [Customize Online](https://pictostencil.com/gallery/floral/) |
| **Sacred Geometry & Mandalas** | [`stencils/geometric/`](stencils/geometric/README.md) | 16 SVGs | [Customize Online](https://pictostencil.com/gallery/geometric/) |
| **Bridged Alphabet A–Z & 0–9** | [`stencils/lettering/`](stencils/lettering/README.md) | 36 SVGs | [Customize Online](https://pictostencil.com/gallery/lettering/) |
| **Halloween & Pumpkin Carving** | [`stencils/halloween/`](stencils/halloween/README.md) | 12 SVGs | [Customize Online](https://pictostencil.com/gallery/halloween/) |
| **Christmas & Winter Snow** | [`stencils/christmas/`](stencils/christmas/README.md) | 12 SVGs | [Customize Online](https://pictostencil.com/gallery/christmas/) |

> Prefer a single offline bundle? **[Download v1.0.0 Full Stencil Pack ZIP (120 SVGs + 3 Verified DXF/SVG Samples)](https://github.com/hanshan0228/stencil-maker/releases/tag/v1.0.0)**

---

## Engineering & Troubleshooting Guides

- **[How to Convert ChatGPT, Midjourney & Gemini Images into Cut-Ready Cricut SVG & LightBurn DXF](docs/chatgpt-image-to-cricut-svg.md)**
- **[Fixing LightBurn & AutoCAD DXF Scaling Issues (`$INSUNITS = 4` Millimeters)](docs/lightburn-dxf-mm-scaling.md)**
- **[Multi-Layer Spray Paint Stencils: Using 4-Corner `+` Registration Marks](docs/3-layer-spray-stencil-registration-marks.md)**

---

## Frequently Asked Questions

**Why do ChatGPT / Midjourney black-and-white images fail on Cricut and LightBurn?**
AI image generators output flat raster PNGs with unbridged floating islands (like pupils, nostrils, and enclosed letter centers) and zero physical millimeter scale. Converting them via [PicToStencil AI-to-Cut](https://pictostencil.com/ai-image-to-cut-stencil/) traces closed Bézier vectors, adds structural bridges, and exports true-scale SVG/DXF.

**What does `$INSUNITS = 4` in DXF files mean?**
In the DXF standard, `$INSUNITS = 4` explicitly tells LightBurn, xTool Creative Space, and AutoCAD that every coordinate is in **millimeters**, preventing a 150 mm stencil from accidentally importing at 150 inches.

**Can I use these stencil SVGs commercially on Etsy or in a studio?**
Yes. Every SVG and CLI script in this repository is released under the **[MIT License](LICENSE)**.

---

## License

MIT License — Copyright (c) 2026 [PicToStencil.com](https://pictostencil.com/).
