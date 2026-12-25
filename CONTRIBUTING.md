# Contributing to Stencil Maker

Contributions are very welcome! This repository is an open-source, MIT-licensed public resource for Cricut, Silhouette, LightBurn/xTool laser makers, spray-paint artists, and tattoo studios.

## Ways to Contribute

1. **Add Tested Machine Settings** (`docs/machine-cut-settings-cheat-sheet.md`)
   - Tested a new laser (Glowforge, Sculpfun, Omtech, xTool P2, etc.) or blade cutter on Mylar, plywood, or cardstock? Submit a PR adding your verified Speed / Power / Passes row!
2. **Submit Original MIT-Licensed Stencil SVGs** (`stencils/<category>/`)
   - Must be 100% original artwork (no copyrighted logos, Disney/anime characters, or third-party paid bundles).
   - Pure closed vector paths (`240×240` viewBox preferred, zero embedded `<image>` rasters).
   - Check that floating islands are bridged cleanly so nothing drops out when cut.
3. **Improve the Offline Tools**
   - `cli/svg-to-dxf.mjs` (zero-dependency SVG → `$INSUNITS = 4` millimeter DXF converter)
   - `tools/dxf-preflight-checker.html` (offline single-file browser DXF/SVG inspector)

## Pull Request Checklist

- [ ] No copyrighted or trademarked designs
- [ ] Pure vector SVG (verified via `tools/dxf-preflight-checker.html`)
- [ ] Compatible with the MIT License in `LICENSE`
