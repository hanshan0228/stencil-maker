# Multi-Layer Spray Paint Stencils: How 4-Corner Registration Marks Keep Portraits Razor-Sharp

Multi-layer street-art stencils (Banksy / Shepard Fairey style) separate a photograph into **2 to 4 tonal sheets** — typically **Layer 1 (Darkest Shadows)**, **Layer 2 (Midtones)**, and **Layer 3 (Highlights)**.

Even a **2 mm alignment shift** between layers ruins facial features like eyes, nostrils, and lips.

## Why 4-Corner `+` Registration Crosshairs Are Essential

1. **Tape tiny painter's tape tabs** at the four corners of your wall, canvas, or wood panel before spraying Layer 3 (Lightest).
2. **Spray through the 4 corner `+` crosshairs** on your first Mylar sheet so crisp alignment marks land on the tape (not your artwork).
3. **Line up the identical `+` crosshairs** on Layer 2 (Midtone) and Layer 1 (Darkest) directly over those marks before spraying.
4. **Peel off the 4 corner tape tabs** when finished — zero registration marks remain on the final mural.

![3-Layer Spray Stencil Result on Concrete](../assets/real-spray-wall.jpg)

## Inspect a Real 3-Layer Sample File

Download [`engineering-samples/pictostencil-3layer-spray-200mm.svg`](../engineering-samples/pictostencil-3layer-spray-200mm.svg) to inspect separate tonal paths and corner registration crosshairs in Inkscape, Illustrator, or Cricut Design Space.

## Generate Multi-Layer Spray Stencils Automatically

- **Online Studio (Photo → 2–4 Tonal Layers + Auto-Bridges + 4-Corner Marks + Multi-Page Tiled PDF)**:
  **[Open Multi-Layer Spray Paint Stencil Maker →](https://pictostencil.com/spray-paint-stencil-maker/)**
- **Add 4-corner registration marks to any local SVG via CLI**:
  ```bash
  node cli/svg-to-dxf.mjs stencils/floral/floral-mandala-rose.svg --width-mm 200 --marks
  ```

---

[← Back to Stencil Maker Repository](../README.md)
