// app.js — orchestration only.

import { wrap, fromHex, isValidHex, formatColor } from './utils.js';
import { els, renderColor, setFieldValidity, setInputsLocked, setButtonState } from './dom.js';

// ── Channel config ─────────────────────────────────────
// Single source of truth for the r/g/b channel structure.
// Drives validation, blur listeners, and tick math — no repetition.
const CHANNELS = [
  { id: 'r', valId: 'rVal', incId: 'rInc', errId: 'rErr' },
  { id: 'g', valId: 'gVal', incId: 'gInc', errId: 'gErr' },
  { id: 'b', valId: 'bVal', incId: 'bInc', errId: 'bErr' },
];

// ── State ──────────────────────────────────────────────
let rgb = { r: 0, g: 128, b: 255 };

// Increments are parsed once on Start, not on every tick.
let increments = { r: 0, g: 0, b: 0 };

let timer = null;
let intervalMs = 250;

// ── Helpers ────────────────────────────────────────────

function currentFormat() {
  return els.formatSelect.value;
}

function updateDisplay() {
  const { r, g, b } = rgb;
  renderColor(r, g, b, formatColor(r, g, b, currentFormat()));
}

// ── Validation ─────────────────────────────────────────

function validateChannel({ valId, errId }) {
  const valid = isValidHex(els.inputs[valId].value);
  setFieldValidity(valId, errId, valid);
  return valid;
}

function validateAllChannels() {
  return CHANNELS.every(validateChannel);
}

// ── Cycle ──────────────────────────────────────────────

function tick() {
  rgb.r = wrap(rgb.r + increments.r);
  rgb.g = wrap(rgb.g + increments.g);
  rgb.b = wrap(rgb.b + increments.b);
  updateDisplay();
}

function startCycle() {
  if (!validateAllChannels()) return;

  // Parse starting values and increments once, store for the duration of the cycle.
  CHANNELS.forEach(({ id, valId, incId }) => {
    rgb[id]        = fromHex(els.inputs[valId].value.trim());
    increments[id] = parseInt(els.inputs[incId].value, 10) || 0;
  });

  updateDisplay();
  setInputsLocked(true);
  setButtonState('running');
  timer = setInterval(tick, intervalMs);
}

function stopCycle() {
  clearInterval(timer);
  timer = null;
  setInputsLocked(false);
  setButtonState('stopped');
}

// ── Event listeners ────────────────────────────────────

els.toggleBtn.addEventListener('click', () => {
  if (els.toggleBtn.dataset.state === 'stopped') {
    startCycle();
  } else {
    stopCycle();
  }
});

// Blur validation wired from CHANNELS config, not repeated per field.
CHANNELS.forEach(channel => {
  els.inputs[channel.valId].addEventListener('blur', () => validateChannel(channel));
});

els.intervalSlider.addEventListener('input', () => {
  intervalMs = els.intervalSlider.value * 125;
  els.intervalVal.textContent = `${intervalMs}ms`;
  if (timer) {
    clearInterval(timer);
    timer = setInterval(tick, intervalMs);
  }
});

els.formatSelect.addEventListener('change', updateDisplay);

// ── Init ───────────────────────────────────────────────
updateDisplay();
