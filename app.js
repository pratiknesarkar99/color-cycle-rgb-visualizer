// app.js — orchestration only.
// Imports utilities and DOM helpers, owns state, wires events.

import { wrap, fromHex, isValidHex, formatColor } from './utils.js';
import { els, renderColor, setFieldValidity, setInputsLocked, setButtonState } from './dom.js';

// ── State ──────────────────────────────────────────────
let r = 0;
let g = 128;
let b = 255;
let timer = null;
let intervalMs = 250;

// ── Internal helpers ───────────────────────────────────

function currentFormat() {
  return els.formatSelect.value;
}

function updateDisplay() {
  renderColor(r, g, b, formatColor(r, g, b, currentFormat()));
}

// ── Validation ─────────────────────────────────────────

const CHANNEL_FIELDS = [
  { inputId: 'rVal', errorId: 'rErr' },
  { inputId: 'gVal', errorId: 'gErr' },
  { inputId: 'bVal', errorId: 'bErr' },
];

function validateField(inputId, errorId) {
  const valid = isValidHex(els.inputs[inputId].value);
  setFieldValidity(inputId, errorId, valid);
  return valid;
}

function validateAllFields() {
  return CHANNEL_FIELDS.every(({ inputId, errorId }) =>
    validateField(inputId, errorId)
  );
}

// ── Cycle ──────────────────────────────────────────────

function tick() {
  const rInc = parseInt(els.inputs.rInc.value, 10) || 0;
  const gInc = parseInt(els.inputs.gInc.value, 10) || 0;
  const bInc = parseInt(els.inputs.bInc.value, 10) || 0;

  r = wrap(r + rInc);
  g = wrap(g + gInc);
  b = wrap(b + bInc);

  updateDisplay();
}

function startCycle() {
  if (!validateAllFields()) return;

  r = fromHex(els.inputs.rVal.value.trim());
  g = fromHex(els.inputs.gVal.value.trim());
  b = fromHex(els.inputs.bVal.value.trim());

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

// Validate each value input on blur so errors appear as the user tabs away,
// not only on Start. Increment fields are intentionally excluded since
// any integer (including negatives) is valid there.
CHANNEL_FIELDS.forEach(({ inputId, errorId }) => {
  els.inputs[inputId].addEventListener('blur', () => {
    validateField(inputId, errorId);
  });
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
