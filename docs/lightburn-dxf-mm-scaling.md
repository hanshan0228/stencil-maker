# Fixing LightBurn & AutoCAD DXF Scaling Issues (Why `$INSUNITS = 4` Matters)

One of the most common frustrations for US laser cutter owners using **LightBurn**, **xTool Creative Space**, **LaserGRBL**, or **AutoCAD** is importing a 150 mm stencil DXF only to have it appear **25.4× too large (150 inches / 3.8 meters)** or **25.4× too small (5.9 mm)**.

## Root Cause: Missing DXF `HEADER` Units

Many online image-to-DXF converters write an empty `HEADER` section:

```text
0
SECTION
2
HEADER
0
ENDSEC
```

Without an explicit unit declaration, CAD/CAM software falls back to the user's default import unit (often **Inches** in North America).

## The Fix: Explicit `$ACADVER` + `$INSUNITS = 4` (Millimeters)

Every DXF exported by **[PicToStencil Laser Cutting Stencil Maker](https://pictostencil.com/laser-cutting-stencil-maker/)** and our open-source CLI [`cli/svg-to-dxf.mjs`](../cli/svg-to-dxf.mjs) writes the standard millimeter unit header:

```text
0
SECTION
2
HEADER
9
$ACADVER
1
AC1015
9
$INSUNITS
70
4
0
ENDSEC
```

- `$INSUNITS = 4` = **Millimeters** (ISO standard for laser cutting)
- All cut boundaries are written as closed `LWPOLYLINE` entities (`70 = 1`) on layer `STENCIL_CUT`
- Optional 4-corner alignment crosshairs are placed on a separate `REGISTRATION_MARKS` layer

## Verify in LightBurn Right Now

1. Download [`engineering-samples/pictostencil-wolf-lightburn-150mm.dxf`](../engineering-samples/pictostencil-wolf-lightburn-150mm.dxf).
2. Drag it into **LightBurn**.
3. Check the bounding box in the top toolbar — it imports at **150.0 × 150.0 mm** immediately with closed cut paths.

## Generate Your Own Millimeter DXF

- **From any SVG (Local CLI)**:
  ```bash
  node cli/svg-to-dxf.mjs stencils/geometric/geo-lotus-mandala-16.svg --width-mm 180
  ```
- **From any photo or sketch (Online with AI Cleanup & Auto-Bridging)**:
  **[Open PicToStencil Laser Cutting DXF Maker →](https://pictostencil.com/laser-cutting-stencil-maker/)**

---

[← Back to Stencil Maker Repository](../README.md)
