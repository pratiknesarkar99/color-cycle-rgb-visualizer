// dom.js — element references and DOM helper functions.
// Keeps app.js free of querySelector noise and raw DOM manipulation.

export const els = {
  colorBox:       document.getElementById('colorBox'),
  colorLabel:     document.getElementById('colorLabel'),
  toggleBtn:      document.getElementById('toggleBtn'),
  intervalSlider: document.getElementById('intervalSlider'),
  intervalVal:    document.getElementById('intervalVal'),
  formatSelect:   document.getElementById('formatSelect'),
  inputs: {
    rVal: document.getElementById('rVal'),
    rInc: document.getElementById('rInc'),
    gVal: document.getElementById('gVal'),
    gInc: document.getElementById('gInc'),
    bVal: document.getElementById('bVal'),
    bInc: document.getElementById('bInc'),
  },
  errors: {
    rErr: document.getElementById('rErr'),
    gErr: document.getElementById('gErr'),
    bErr: document.getElementById('bErr'),
  },
};

/** Sets the color box background and label text. */
export function renderColor(r, g, b, label) {
  els.colorBox.style.backgroundColor = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  els.colorLabel.textContent = label;
}

/** Marks a value input as valid or invalid and sets the error message. */
export function setFieldValidity(inputId, errorId, valid) {
  els.inputs[inputId].classList.toggle('is-invalid', !valid);
  els.errors[errorId].textContent = valid ? '' : 'Enter a hex value (00 – FF)';
}

/** Enables or disables all value and increment inputs. */
export function setInputsLocked(locked) {
  Object.values(els.inputs).forEach(input => {
    input.disabled = locked;
  });
}

/** Switches the toggle button between its Start and Stop states. */
export function setButtonState(state) {
  els.toggleBtn.textContent = state === 'running' ? 'Stop' : 'Start';
  els.toggleBtn.dataset.state = state;
}
