# Open-Source Stencil Cutting & Printing Settings Cheat Sheet

A community-maintained starting reference for **Cricut, Silhouette, LightBurn / xTool / CO₂ diode lasers, and wireless thermal tattoo printers**. Always run a small corner test cut before committing a full sheet.

> Want to add your tested machine or material? Pull requests are welcome — see [CONTRIBUTING.md](../CONTRIBUTING.md).

---

## 1. Minimum Safe Bridge Width by Material (Zero Tear / Zero Burn-Through)

If a stencil bridge is thinner than the values below, Mylar tears when weeding and plywood chars straight through:

| Material | Thickness | Min. Safe Bridge Width | Ideal Bridge Width | Notes |
| :--- | :--- | :---: | :---: | :--- |
| **PET Mylar (Craft)** | 4 mil (0.10 mm) | 1.5 mm | 2.0–2.5 mm | Great for fine text & furniture |
| **PET Mylar (Reusable)** | 7.5 mil (0.19 mm) | 2.0 mm | 2.5–3.5 mm | Industry standard for wall & spray stencils |
| **Heavy Mylar (Industrial)** | 10 mil (0.25 mm) | 2.5 mm | 3.5–4.5 mm | Best for concrete / curb stencils |
| **Cardstock / Bristol** | 180–250 gsm | 2.0 mm | 3.0 mm | Single-use test cuts & classroom crafts |
| **Basswood / Birch Plywood** | 3 mm | 2.5 mm | 3.5–4.5 mm | Account for ~0.15 mm laser kerf |
| **Cast Acrylic** | 2–3 mm | 2.0 mm | 3.0 mm | Smooth reusable airbrush/spray stencils |

---

## 2. Blade Cutters (Cricut & Silhouette)

| Machine | Material | Blade | Mat | Starting Setting |
| :--- | :--- | :--- | :--- | :--- |
| **Cricut Explore 3 / Maker 3** | 4 mil Mylar | Fine-Point Blade | LightGrip / StandardGrip | *Stencil Film (0.4 mm)* · 1 pass |
| **Cricut Explore 3 / Maker 3** | 7.5 mil Mylar | Fine-Point Blade | StandardGrip (taped corners) | *Stencil Film (0.4 mm)* · **2× passes** (`Pressure: More`) |
| **Cricut Maker 3** | 10 mil Mylar | Deep-Point Blade | StrongGrip | Custom `280–300` pressure · **2× passes** |
| **Silhouette Cameo 4 / 5** | 7.5 mil Mylar | AutoBlade / Kraft | Standard Tack | Blade `6`, Force `26`, Speed `4`, **2 passes** |

---

## 3. Laser Cutters (LightBurn, xTool, LaserGRBL)

> **Critical Safety Warning**: **NEVER laser-cut PVC / Vinyl** (releases toxic chlorine gas and corrodes laser optics). Only laser-cut **PET / Polyester Mylar** (usually sold as *BoPET / Polyester Stencil Film*), wood, cardstock, or cast acrylic.

| Laser Class | Material | Speed | Power | Passes | Kerf Tip |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **10W Diode** (xTool D1 / Ortur / Sculpfun) | 7.5 mil PET Mylar | `600–800 mm/min` | `55–65%` | 1 | Keep air assist low so film stays flat |
| **20W Diode** (xTool S1 / D1 Pro 20W) | 7.5 mil PET Mylar | `1200–1500 mm/min` | `40–50%` | 1 | Use magnetic hold-downs around edges |
| **10W Diode** | 3 mm Basswood Plywood | `180–220 mm/min` | `90–100%` | 1 | `0.12–0.15 mm` kerf |
| **40W CO₂** (K40 / xTool P2 / Omtech) | 7.5 mil PET Mylar | `35–50 mm/s` | `15–20%` | 1 | Ultra-clean edges without melting |
| **40W CO₂** | 3 mm Cast Acrylic | `12–18 mm/s` | `65–75%` | 1 | Leave protective paper mask on |

**LightBurn Import Tip**: Always verify your `.dxf` includes `$INSUNITS = 4` (mm) using our offline [DXF Preflight Checker](../tools/dxf-preflight-checker.html) so a 150 mm file never imports at 150 inches.

---

## 4. Wireless Thermal Tattoo Printers

| Printer | Transfer Paper | Recommended Export Spec | Key Tip |
| :--- | :--- | :--- | :--- |
| **Phomemo M08F / TP31** | Spirit Classic Thermal (4-ply) | **Horizontally mirrored** 1:1 US Letter (`8.5×11"`) or A4 PDF, `0.3 mm` crisp outline | Remove the yellow backing sheet & thin tissue guard before feeding |
| **Brother PocketJet PJ-773 / 883** | Spirit Freehand / Thermal | Mirrored 300 DPI monochrome PDF, zero gray dithering | Set density medium-high; disable scaling ("Actual Size / 100%") |

---

[← Back to Stencil Maker Repository](../README.md) · [Online Photo-to-Stencil Studio (PicToStencil.com)](https://pictostencil.com/)
