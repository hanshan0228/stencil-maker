#!/usr/bin/env node
/**
 * PicToStencil Open-Source Stencil SVG-to-DXF Converter (Zero Dependencies)
 * Converts basic closed SVG primitives (<rect>, <circle>, <polygon>, <polyline>, straight <path>)
 * into millimeter-scaled LightBurn / AutoCAD DXF ($INSUNITS = 4) with optional 4-corner registration marks.
 *
 * For AI photo cleanup, automatic 0-island structural bridging, 3-layer spray separation,
 * and 1:1 mirrored tattoo thermal PDFs, use the full online studio:
 * https://pictostencil.com/
 */

import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = { input: '', output: '', batchDir: '', widthMm: 150, marks: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--width-mm' || a === '-w') args.widthMm = Math.max(10, Number(argv[++i]) || 150);
    else if (a === '--out' || a === '-o') args.output = argv[++i] || '';
    else if (a === '--batch' || a === '-b') args.batchDir = argv[++i] || '';
    else if (a === '--marks' || a === '-m') args.marks = true;
    else if (a === '--help' || a === '-h') return null;
    else if (!args.input) args.input = a;
  }
  return args;
}

function sampleCircle(cx, cy, r, segs = 36) {
  const pts = [];
  for (let i = 0; i < segs; i++) {
    const ang = (i / segs) * Math.PI * 2;
    pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
  }
  return pts;
}

function parseSimplePath(d) {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
  const polylines = [];
  let current = [];
  let cmd = '';
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let i = 0;

  const num = () => parseFloat(tokens[i++] || '0');
  const flush = () => {
    if (current.length >= 2) polylines.push(current);
    current = [];
  };

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++];
    }
    if (cmd === 'M' || cmd === 'm') {
      flush();
      const nx = num();
      const ny = num();
      x = cmd === 'm' ? x + nx : nx;
      y = cmd === 'm' ? y + ny : ny;
      sx = x;
      sy = y;
      current.push([x, y]);
      cmd = cmd === 'm' ? 'l' : 'L';
    } else if (cmd === 'L' || cmd === 'l') {
      const nx = num();
      const ny = num();
      x = cmd === 'l' ? x + nx : nx;
      y = cmd === 'l' ? y + ny : ny;
      current.push([x, y]);
    } else if (cmd === 'H' || cmd === 'h') {
      const nx = num();
      x = cmd === 'h' ? x + nx : nx;
      current.push([x, y]);
    } else if (cmd === 'V' || cmd === 'v') {
      const ny = num();
      y = cmd === 'v' ? y + ny : ny;
      current.push([x, y]);
    } else if (cmd === 'C' || cmd === 'c') {
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
      const ax1 = cmd === 'c' ? x + x1 : x1, ay1 = cmd === 'c' ? y + y1 : y1;
      const ax2 = cmd === 'c' ? x + x2 : x2, ay2 = cmd === 'c' ? y + y2 : y2;
      const ax3 = cmd === 'c' ? x + x3 : x3, ay3 = cmd === 'c' ? y + y3 : y3;
      const steps = 8;
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const u = 1 - t;
        const px = u * u * u * x + 3 * u * u * t * ax1 + 3 * u * t * t * ax2 + t * t * t * ax3;
        const py = u * u * u * y + 3 * u * u * t * ay1 + 3 * u * t * t * ay2 + t * t * t * ay3;
        current.push([px, py]);
      }
      x = ax3;
      y = ay3;
    } else if (cmd === 'Q' || cmd === 'q') {
      const x1 = num(), y1 = num(), x2 = num(), y2 = num();
      const ax1 = cmd === 'q' ? x + x1 : x1, ay1 = cmd === 'q' ? y + y1 : y1;
      const ax2 = cmd === 'q' ? x + x2 : x2, ay2 = cmd === 'q' ? y + y2 : y2;
      const steps = 6;
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const u = 1 - t;
        current.push([u * u * x + 2 * u * t * ax1 + t * t * ax2, u * u * y + 2 * u * t * ay1 + t * t * ay2]);
      }
      x = ax2;
      y = ay2;
    } else if (cmd === 'Z' || cmd === 'z') {
      if (current.length > 0) current.push([sx, sy]);
      flush();
      x = sx;
      y = sy;
      cmd = '';
    } else {
      i++;
    }
  }
  flush();
  return polylines;
}

export function svgToMillimeterDxf(svgText, widthMm = 150, includeMarks = false) {
  const vbMatch = svgText.match(/viewBox=["']([^"']+)["']/i);
  const [, , vbW = 240, vbH = 240] = vbMatch
    ? vbMatch[1].trim().split(/[\s,]+/).map(Number)
    : [0, 0, 240, 240];
  const scale = widthMm / Math.max(1, vbW);
  const heightMm = vbH * scale;
  const shapes = [];

  for (const m of svgText.matchAll(/<path[^>]*\bd=["']([^"']+)["'][^>]*>/gi)) {
    shapes.push(...parseSimplePath(m[1]));
  }
  for (const m of svgText.matchAll(/<polygon[^>]*\bpoints=["']([^"']+)["'][^>]*>/gi)) {
    const nums = m[1].trim().split(/[\s,]+/).map(Number);
    const pts = [];
    for (let k = 0; k + 1 < nums.length; k += 2) pts.push([nums[k], nums[k + 1]]);
    if (pts.length >= 3) shapes.push(pts);
  }
  for (const m of svgText.matchAll(/<circle([^>]*)>/gi)) {
    const attrs = m[1];
    const cx = Number((attrs.match(/\bcx=["']([^"']+)["']/i) || [])[1] || 0);
    const cy = Number((attrs.match(/\bcy=["']([^"']+)["']/i) || [])[1] || 0);
    const r = Number((attrs.match(/\br=["']([^"']+)["']/i) || [])[1] || 0);
    if (r > 0) shapes.push(sampleCircle(cx, cy, r));
  }
  for (const m of svgText.matchAll(/<rect([^>]*)>/gi)) {
    const attrs = m[1];
    const rx = Number((attrs.match(/\bx=["']([^"']+)["']/i) || [])[1] || 0);
    const ry = Number((attrs.match(/\by=["']([^"']+)["']/i) || [])[1] || 0);
    const rw = Number((attrs.match(/\bwidth=["']([^"']+)["']/i) || [])[1] || 0);
    const rh = Number((attrs.match(/\bheight=["']([^"']+)["']/i) || [])[1] || 0);
    // Skip full-canvas white background rectangles
    if (rw > 0 && rh > 0 && !(rw >= vbW * 0.98 && rh >= vbH * 0.98)) {
      shapes.push([
        [rx, ry],
        [rx + rw, ry],
        [rx + rw, ry + rh],
        [rx, ry + rh],
      ]);
    }
  }

  const lines = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$ACADVER', '1', 'AC1015',
    '9', '$INSUNITS', '70', '4',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES',
  ];

  for (const pts of shapes) {
    lines.push('0', 'LWPOLYLINE', '8', 'STENCIL_CUT', '90', String(pts.length), '70', '1');
    for (const [px, py] of pts) {
      lines.push('10', (px * scale).toFixed(2), '20', ((vbH - py) * scale).toFixed(2));
    }
  }

  if (includeMarks) {
    const m = Math.max(5, Math.min(widthMm, heightMm) * 0.04);
    const arm = Math.max(4, Math.min(widthMm, heightMm) * 0.028);
    const corners = [
      [m, m],
      [widthMm - m, m],
      [m, heightMm - m],
      [widthMm - m, heightMm - m],
    ];
    for (const [cx, cy] of corners) {
      lines.push(
        '0', 'LINE', '8', 'REGISTRATION_MARKS',
        '10', (cx - arm).toFixed(2), '20', cy.toFixed(2),
        '11', (cx + arm).toFixed(2), '21', cy.toFixed(2),
        '0', 'LINE', '8', 'REGISTRATION_MARKS',
        '10', cx.toFixed(2), '20', (cy - arm).toFixed(2),
        '11', cx.toFixed(2), '21', (cy + arm).toFixed(2),
      );
    }
  }

  lines.push('0', 'ENDSEC', '0', 'EOF');
  return { dxf: lines.join('\n'), entityCount: shapes.length, widthMm, heightMm: +heightMm.toFixed(1) };
}

function walkSvgs(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkSvgs(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.svg')) results.push(full);
  }
  return results.sort();
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isCli) {
  const args = parseArgs(process.argv.slice(2));
  if (!args || (!args.input && !args.batchDir)) {
    console.log('Usage:');
    console.log('  Single: node cli/svg-to-dxf.mjs <input.svg> [--width-mm 150] [--marks] [--out output.dxf]');
    console.log('  Batch:  node cli/svg-to-dxf.mjs --batch <svg-dir> --out <dxf-out-dir> [--width-mm 150] [--marks]');
    process.exit(args ? 1 : 0);
  }
  if (args.batchDir) {
    const srcRoot = path.resolve(args.batchDir);
    const outRoot = path.resolve(args.output || path.join(srcRoot, '..', 'dxf-export'));
    const files = walkSvgs(srcRoot);
    let totalEntities = 0;
    for (const fp of files) {
      const rel = path.relative(srcRoot, fp);
      const dest = path.join(outRoot, rel.replace(/\.svg$/i, '.dxf'));
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      const { dxf, entityCount } = svgToMillimeterDxf(fs.readFileSync(fp, 'utf8'), args.widthMm, args.marks);
      fs.writeFileSync(dest, dxf, 'utf8');
      totalEntities += entityCount;
    }
    console.log(`Batch exported ${files.length} DXF files (${args.widthMm} mm, $INSUNITS=4, ${totalEntities} closed contours) -> ${outRoot}`);
  } else {
    const svgText = fs.readFileSync(args.input, 'utf8');
    const { dxf, entityCount, widthMm, heightMm } = svgToMillimeterDxf(svgText, args.widthMm, args.marks);
    const outPath = args.output || args.input.replace(/\.svg$/i, '') + `-${widthMm}mm.dxf`;
    fs.writeFileSync(outPath, dxf, 'utf8');
    console.log(`Exported ${outPath} (${widthMm} x ${heightMm} mm, ${entityCount} closed LWPOLYLINE contours, $INSUNITS=4 mm)`);
  }
}
