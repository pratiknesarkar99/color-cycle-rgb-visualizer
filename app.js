// ── Element refs ───────────────────────────────────────
const colorBox   = document.getElementById('colorBox');
const colorLabel = document.getElementById('colorLabel');
const toggleBtn  = document.getElementById('toggleBtn');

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

const INTERVAL_MS = 250;

// ── Helpers ────────────────────────────────────────────

// Wrap a value within 0–255 so the cycle is continuous.
function wrap(value) {
  return ((value % 256) + 256) % 256;
}

// Convert an integer 0–255 to a two-character uppercase hex string.
function toHex2(n) {
  return Math.round(n).toString(16).padStart(2, '0').toUpperCase();
}

// Parse a hex string (1–2 chars) to an integer.
function fromHex(str) {
  return parseInt(str, 16);
}

// ── Validation ─────────────────────────────────────────

// Returns true if the string is a valid 1–2 digit hex value.
function isValidHex(str) {
  return /^[0-9a-fA-F]{1,2}$/.test(str.trim());
}

// Validates all three value inputs. Marks invalid ones, clears valid ones.
// Returns true only if all three pass.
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

function applyColor() {
  const hex = `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
  colorBox.style.backgroundColor = hex;
  colorLabel.textContent = hex;
}

// Lock or unlock the value/increment inputs.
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

  timer = setInterval(tick, INTERVAL_MS);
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

// ── Init ───────────────────────────────────────────────

// Render the initial color so the box isn't blank on load.
applyColor();
