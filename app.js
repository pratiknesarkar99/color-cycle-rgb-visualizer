// ── Element refs ───────────────────────────────────────
const colorBox      = document.getElementById('colorBox');
const colorLabel    = document.getElementById('colorLabel');
const toggleBtn     = document.getElementById('toggleBtn');
const intervalSlider = document.getElementById('intervalSlider');
const intervalVal   = document.getElementById('intervalVal');
const formatSelect  = document.getElementById('formatSelect');

const inputs = {
  rVal: document.getElementById('rVal'),
  rInc: document.getElementById('rInc'),
  gVal: document.getElementById('gVal'),
  gInc: document.getElementById('gInc'),
  bVal: document.getElementById('bVal'),
  bInc: document.getElementById('bInc'),
};

const errors = {
  rErr: document.getElementById('rErr'),
  gErr: document.getElementById('gErr'),
  bErr: document.getElementById('bErr'),
};

// ── State ──────────────────────────────────────────────
let r = 0;
let g = 128;
let b = 255;
let timer = null;
let intervalMs = 250;

// ── Helpers ────────────────────────────────────────────

function wrap(value) {
  return ((value % 256) + 256) % 256;
}

function toHex2(n) {
  return Math.round(n).toString(16).padStart(2, '0').toUpperCase();
}

function fromHex(str) {
  return parseInt(str, 16);
}

// ── Stage 3: color format converters ──────────────────

// Pure function: takes r, g, b integers (0–255),
// returns [h (0–360), s (0–100), l (0–100)].
function rgbToHsl(r, g, b) {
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

// Returns the formatted color string based on the selected format.
function formatColor(r, g, b) {
  const format = formatSelect.value;

  if (format === 'rgb') {
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  }

  if (format === 'hsl') {
    const [h, s, l] = rgbToHsl(Math.round(r), Math.round(g), Math.round(b));
    return `hsl(${h}, ${s}%, ${l}%)`;
  }

  return `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
}

// ── Validation ─────────────────────────────────────────

function isValidHex(str) {
  return /^[0-9a-fA-F]{1,2}$/.test(str.trim());
}

function validateInputs() {
  const channels = [
    { inputId: 'rVal', errorId: 'rErr' },
    { inputId: 'gVal', errorId: 'gErr' },
    { inputId: 'bVal', errorId: 'bErr' },
  ];

  let allValid = true;

  channels.forEach(({ inputId, errorId }) => {
    const input = inputs[inputId];
    const error = errors[errorId];
    const valid = isValidHex(input.value);

    input.classList.toggle('is-invalid', !valid);
    error.textContent = valid ? '' : 'Enter a hex value (00 – FF)';

    if (!valid) allValid = false;
  });

  return allValid;
}

// ── DOM updates ────────────────────────────────────────

// Separated from applyColor so a format change while stopped
// still updates the label without triggering a full color repaint.
function updateLabel() {
  colorLabel.textContent = formatColor(r, g, b);
}

function applyColor() {
  colorBox.style.backgroundColor = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  updateLabel();
}

function setInputsLocked(locked) {
  Object.values(inputs).forEach(input => {
    input.disabled = locked;
  });
}

// ── Cycle logic ────────────────────────────────────────

function tick() {
  const rInc = parseInt(inputs.rInc.value, 10) || 0;
  const gInc = parseInt(inputs.gInc.value, 10) || 0;
  const bInc = parseInt(inputs.bInc.value, 10) || 0;

  r = wrap(r + rInc);
  g = wrap(g + gInc);
  b = wrap(b + bInc);

  applyColor();
}

function startCycle() {
  if (!validateInputs()) return;

  r = fromHex(inputs.rVal.value.trim());
  g = fromHex(inputs.gVal.value.trim());
  b = fromHex(inputs.bVal.value.trim());

  applyColor();
  setInputsLocked(true);

  toggleBtn.textContent = 'Stop';
  toggleBtn.dataset.state = 'running';

  timer = setInterval(tick, intervalMs);
}

function stopCycle() {
  clearInterval(timer);
  timer = null;

  setInputsLocked(false);

  toggleBtn.textContent = 'Start';
  toggleBtn.dataset.state = 'stopped';
}

// ── Event listeners ────────────────────────────────────

toggleBtn.addEventListener('click', () => {
  if (toggleBtn.dataset.state === 'stopped') {
    startCycle();
  } else {
    stopCycle();
  }
});

// Slider maps 1–16 steps to 125ms–2000ms (each step = 125ms).
intervalSlider.addEventListener('input', () => {
  intervalMs = intervalSlider.value * 125;
  intervalVal.textContent = `${intervalMs}ms`;

  // If already running, restart the interval at the new speed.
  if (timer) {
    clearInterval(timer);
    timer = setInterval(tick, intervalMs);
  }
});

// Format change takes effect immediately, even while stopped.
formatSelect.addEventListener('change', updateLabel);

// ── Init ───────────────────────────────────────────────

applyColor();
