// utils.js — pure functions only. No DOM, no state, no side effects.

export function wrap(value) {
  return ((value % 256) + 256) % 256;
}

export function toHex2(n) {
  return Math.round(n).toString(16).padStart(2, '0').toUpperCase();
}

export function fromHex(str) {
  return parseInt(str, 16);
}

export function isValidHex(str) {
  return /^[0-9a-fA-F]{1,2}$/.test(str.trim());
}

export function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn: h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) / 6; break;
      case gn: h = ((bn - rn) / delta + 2) / 6; break;
      case bn: h = ((rn - gn) / delta + 4) / 6; break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

/**
 * Formats r, g, b as a color string.
 * Skips HSL conversion entirely when format is 'hex' or 'rgb'.
 */
export function formatColor(r, g, b, format) {
  const ri = Math.round(r);
  const gi = Math.round(g);
  const bi = Math.round(b);

  if (format === 'rgb') return `rgb(${ri}, ${gi}, ${bi})`;
  if (format === 'hsl') {
    const [h, s, l] = rgbToHsl(ri, gi, bi);
    return `hsl(${h}, ${s}%, ${l}%)`;
  }
  return `#${toHex2(ri)}${toHex2(gi)}${toHex2(bi)}`;
}
