import { sound } from './audio.js';

export function setupPuzzleModal(getState, onSolved) {
  const modal = document.getElementById('puzzle-modal');
  const closeBtn = document.getElementById('puzzle-close');
  const transmitBtn = document.getElementById('puzzle-transmit');
  const statusEl = document.getElementById('puzzle-status');
  const dialEls = [
    document.getElementById('dial-0'),
    document.getElementById('dial-1'),
    document.getElementById('dial-2')
  ];

  function renderDials() {
    const state = getState();
    state.dials.forEach((val, idx) => {
      dialEls[idx].textContent = String(val);
    });
    const matched = state.dials[0] === 7 && state.dials[1] === 4 && state.dials[2] === 2;
    statusEl.textContent = matched
      ? 'Harmonic Lock: READY (7-4-2)'
      : 'Signal Drift: Adjust rings to 7 - 4 - 2';
  }

  modal.querySelectorAll('.tuner-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      const state = getState();
      const idx = Number(btn.dataset.dial);
      const delta = Number(btn.dataset.delta);
      state.dials[idx] = (state.dials[idx] + delta + 10) % 10;
      sound.playClick();
      renderDials();
    });
  });

  closeBtn.addEventListener('click', () => {
    sound.playClick();
    modal.classList.add('hidden');
  });

  transmitBtn.addEventListener('click', () => {
    const state = getState();
    const matched = state.dials[0] === 7 && state.dials[1] === 4 && state.dials[2] === 2;
    if (!matched) {
      sound.playError();
      statusEl.textContent = 'Mismatch! Telescope frequency is 7 - 4 - 2.';
      return;
    }
    modal.classList.add('hidden');
    onSolved();
  });

  return {
    open() {
      renderDials();
      modal.classList.remove('hidden');
    },
    close() {
      modal.classList.add('hidden');
    }
  };
}
