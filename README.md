# Stencil Maker — Open-Source Cut-Ready Stencil Toolkit (120 SVGs + 120 LightBurn DXFs + Preflight Checker)

[![Download v1.1.0 Packs](https://img.shields.io/badge/Release-v1.1.0%20SVG%20%2B%20DXF%20ZIPs-1f516c.svg)](https://github.com/hanshan0228/stencil-maker/releases/tag/v1.1.0)
[![License: MIT](https://img.shields.io/badge/License-MIT%20Commercial%20OK-0f172a.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/CLI-Zero%20Dependencies-2563eb.svg)](#quick-start-svg-to-millimeter-dxf-cli)

An **open-source, MIT-licensed stencil toolkit and template library** for **Cricut Design Space, Silhouette Studio, LightBurn, xTool Creative Space, multi-layer spray painting, and wireless thermal tattoo printers (Phomemo M08F / Spirit paper)**.

Everything in this repository is **100% free, offline-capable, and commercial-friendly (Etsy / studio OK)** with zero login required:
- **120 Cut-Ready SVG Templates** (7 categories, bridged A–Z & 0–9 alphabet included) + **120 Pre-Built 150 mm LightBurn DXFs** in [Releases](https://github.com/hanshan0228/stencil-maker/releases/tag/v1.1.0)
- **Offline Browser Preflight Checker** ([`tools/dxf-preflight-checker.html`](tools/dxf-preflight-checker.html)) — inspect DXF `$INSUNITS` scaling, closed cut paths, and registration marks locally
- **Zero-Dependency SVG→Millimeter DXF CLI** ([`cli/svg-to-dxf.mjs`](cli/svg-to-dxf.mjs)) — single file & `--batch` folder conversion with `$INSUNITS = 4` (mm)
- **Community Machine Settings Cheat Sheet** ([`docs/machine-cut-settings-cheat-sheet.md`](docs/machine-cut-settings-cheat-sheet.md)) — starting blade/laser parameters & minimum safe bridge widths

> *Need to convert your own photo — or a ChatGPT / Midjourney PNG — with automated AI background cleanup, auto-bridging, and 1:1 mirrored thermal tattoo PDFs? Try the companion web studio at [PicToStencil.com](https://pictostencil.com/) (free daily AI preview).*

---

## Visual Overview (120 Free Cut-Ready Templates)

![Visual Overview of 120 Free Cut-Ready Stencil SVGs](assets/sheet-overview.svg)

**[Download v1.1.0 Offline ZIP Bundles (Ready-to-Cut SVGs + Pre-Built 150 mm LightBurn DXFs) →](https://github.com/hanshan0228/stencil-maker/releases/tag/v1.1.0)**

| Category | Visual Sheet & Files | Count |
| :--- | :--- | :---: |
| **Fine-Line Tattoo Transfers** | [`stencils/tattoo/`](stencils/tattoo/README.md) | 16 SVGs |
| **Animals & Wildlife** | [`stencils/animals/`](stencils/animals/README.md) | 14 SVGs |
| **Botanical & Floral** | [`stencils/floral/`](stencils/floral/README.md) | 14 SVGs |
| **Sacred Geometry & Mandalas** | [`stencils/geometric/`](stencils/geometric/README.md) | 16 SVGs |
| **Bridged Alphabet A–Z & 0–9** | [`stencils/lettering/`](stencils/lettering/README.md) | 36 SVGs |
| **Halloween & Pumpkin Carving** | [`stencils/halloween/`](stencils/halloween/README.md) | 12 SVGs |
| **Christmas & Winter Snow** | [`stencils/christmas/`](stencils/christmas/README.md) | 12 SVGs |

Full file-by-file directory: **[`CATALOG.md`](CATALOG.md)**

---

## Offline Tools Included (Zero Install & Zero Dependencies)

### 1. Offline & Online DXF / SVG Preflight Checker (No Node.js Required)
Download and double-click **[`tools/dxf-preflight-checker.html`](tools/dxf-preflight-checker.html)** locally — or use the **[zero-upload browser version online](https://pictostencil.com/dxf-svg-preflight-checker/)** — to inspect `.dxf` or `.svg` files before cutting:
- Verifies `$INSUNITS = 4` (millimeters) so LightBurn / AutoCAD never imports a 150 mm stencil at 150 inches
- Counts closed vs. open `LWPOLYLINE` cut contours and highlights open paths in red
- Detects `REGISTRATION_MARKS` alignment layers and embedded raster `<image>` tags

### 2. Quick Start: SVG to Millimeter DXF CLI (Single & Batch)
Convert one stencil SVG or an entire folder into LightBurn / xTool DXF files (`$ACADVER AC1015`, `$INSUNITS = 4` mm):

```bash
git clone https://github.com/hanshan0228/stencil-maker.git
cd stencil-maker

# Convert a single SVG to a 150 mm LightBurn DXF
node cli/svg-to-dxf.mjs stencils/animals/animal-geometric-wolf.svg --width-mm 150 --out wolf-150mm.dxf

# Add 4-corner '+' registration marks for multi-layer spray painting
node cli/svg-to-dxf.mjs stencils/floral/floral-mandala-rose.svg --width-mm 200 --marks --out rose-200mm.dxf

# Batch-convert an entire folder of SVGs into 150 mm DXFs
node cli/svg-to-dxf.mjs --batch stencils/ --out ./dxf-150mm/ --width-mm 150
```

---

## Real Physical Output Workflows

| 3-Layer Spray Mural (4-Corner Marks) | Mirrored Spirit Thermal Tattoo PDF | 7.5 mil Mylar Cut (0 Floating Islands) |
| :---: | :---: | :---: |
| ![3-Layer Spray Stencil on Concrete](assets/real-spray-wall.jpg) | ![Mirrored Thermal Tattoo Stencil](assets/real-tattoo-transfer.jpg) | ![7.5 mil Mylar Cut Stencil on Mat](assets/real-mylar-cut.jpg) |

---

## Verified Machine Test Samples

| Sample File | Verified Spec | Target Machine |
| :--- | :--- | :--- |
| [`pictostencil-wolf-cricut-150mm.svg`](engineering-samples/pictostencil-wolf-cricut-150mm.svg) | **150 × 150 mm** · Closed Bézier paths · **0 floating islands** | Cricut Explore / Maker, Silhouette Cameo |
| [`pictostencil-wolf-lightburn-150mm.dxf`](engineering-samples/pictostencil-wolf-lightburn-150mm.dxf) | **150 × 150 mm** · `$INSUNITS = 4` (mm) · Closed `LWPOLYLINE` | LightBurn, xTool Creative Space, LaserGRBL |
| [`pictostencil-3layer-spray-200mm.svg`](engineering-samples/pictostencil-3layer-spray-200mm.svg) | **200 × 200 mm** · 3 tonal layers + **4-corner `+` marks** | 7.5 mil Mylar spray-paint murals |

---

## Community Guides & Reference Tables

- **[Machine Cut Settings & Minimum Safe Bridge Width Cheat Sheet](docs/machine-cut-settings-cheat-sheet.md)** — Cricut, Silhouette, xTool, 10W–40W Lasers & Phomemo M08F
- **[Fixing LightBurn & AutoCAD DXF Scaling (`$INSUNITS = 4` Millimeters)](docs/lightburn-dxf-mm-scaling.md)**
- **[Converting ChatGPT & Midjourney PNGs into 0-Island Cricut SVGs](docs/chatgpt-image-to-cricut-svg.md)**
- **[Multi-Layer Spray Paint Stencils: 4-Corner `+` Registration Marks](docs/3-layer-spray-stencil-registration-marks.md)**

---

## Contributing & License

Pull requests for additional tested laser/blade settings, original MIT SVG stencils, or preflight checker improvements are welcome — see **[CONTRIBUTING.md](CONTRIBUTING.md)**.

Released under the **[MIT License](LICENSE)** — free for personal, educational, Etsy, laser workshop, and tattoo studio use. Maintained by the team behind [PicToStencil.com](https://pictostencil.com/).
