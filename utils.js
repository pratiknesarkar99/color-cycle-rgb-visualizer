// utils.js — pure functions only. No DOM, no state, no side effects.
// Every function here is independently testable.

/**
 * Wraps a value into the 0–255 range using modulo arithmetic.
 * This keeps the cycle continuous rather than stopping at boundaries.
 */
export function wrap(value) {
  return ((value % 256) + 256) % 256;
}

/**
 * Converts an integer 0–255 to a two-character uppercase hex string.
 * e.g. 10 -> "0A", 255 -> "FF"
 */
export function toHex2(n) {
  return Math.round(n).toString(16).padStart(2, '0').toUpperCase();
}

/**
 * Parses a one-or-two-character hex string to an integer.
 * e.g. "FF" -> 255, "0A" -> 10
 */
export function fromHex(str) {
  return parseInt(str, 16);
}

/**
 * Returns true if the string is a valid one-or-two-digit hex value.
 */
export function isValidHex(str) {
  return /^[0-9a-fA-F]{1,2}$/.test(str.trim());
}

/**
 * Converts r, g, b integers (0–255) to HSL.
 * Returns [h (0–360), s (0–100), l (0–100)] as rounded integers.
 */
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

  return [
    Math.round(h * 360),
    Math.round(s * 100),
    Math.round(l * 100),
  ];
}

/**
 * Formats r, g, b values as a color string in the given format.
 * format: 'hex' | 'rgb' | 'hsl'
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

  return `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
}
