import { createInitialState, ITEM_CATALOG } from './state.js';
import { sound } from './audio.js';
import { renderItemIcon, renderObservatoryScene, renderSpeakerPortrait } from './artwork.js';
import { getHoverLabel, HOTSPOT_TARGETS, resolveHotspotInteraction } from './dialogue.js';
import { setupPuzzleModal } from './puzzle.js';

let state = createInitialState();

const sceneRoot = document.getElementById('scene-root');
const stageFrame = document.getElementById('stage-frame');
const cursorTag = document.getElementById('cursor-tag');
const speakerNameEl = document.getElementById('speaker-name');
const speakerMoodEl = document.getElementById('speaker-mood');
const dialogueTextEl = document.getElementById('dialogue-text');
const speakerPortraitEl = document.getElementById('speaker-portrait');
const dialogueNextBtn = document.getElementById('dialogue-next');
const inventorySlotsEl = document.getElementById('inventory-slots');
const selectedHintEl = document.getElementById('selected-hint');
const objectivePillEl = document.getElementById('objective-pill');
const audioToggleBtn = document.getElementById('audio-toggle');
const resetBtn = document.getElementById('reset-btn');
const endingOverlay = document.getElementById('ending-overlay');
const endingStatsEl = document.getElementById('ending-stats');
const endingReplayBtn = document.getElementById('ending-replay');

const puzzle = setupPuzzleModal(() => state, () => {
  state.flags.signalActive = true;
  sound.playSuccess();
  setDialogue([
    {
      speaker: 'LUMI',
      mood: 'Transmission Complete',
      text: 'The beacon flares! Sector Lyra-742 has locked onto our distress beam. Help is on the way!'
    }
  ]);
  updateObjective();
  renderScene();
  endingStatsEl.textContent = `Interactions: ${state.interactionsCount} | Steps: ${state.stepsTaken} | Frequency: 7-4-2`;
  endingOverlay.classList.remove('hidden');
});

function setDialogue(lines) {
  if (!lines || lines.length === 0) return;
  state.currentLine = lines[0];
  state.dialogueQueue = lines.slice(1);
  renderDialogue();
}

function advanceDialogue() {
  if (state.dialogueQueue.length > 0) {
    state.currentLine = state.dialogueQueue.shift();
    sound.playClick();
    renderDialogue();
  }
}

function renderDialogue() {
  speakerNameEl.textContent = state.currentLine.speaker;
  speakerMoodEl.textContent = state.currentLine.mood;
  dialogueTextEl.textContent = state.currentLine.text;
  speakerPortraitEl.innerHTML = renderSpeakerPortrait(state.currentLine.speaker);
  dialogueNextBtn.style.visibility = state.dialogueQueue.length > 0 ? 'visible' : 'hidden';
}

function updateObjective() {
  if (state.flags.signalActive) {
    objectivePillEl.textContent = 'Objective: Signal Restored!';
  } else if (state.flags.coreInstalled) {
    objectivePillEl.textContent = 'Objective: Tune Beacon to 7-4-2';
  } else if (state.flags.tookCore) {
    objectivePillEl.textContent = 'Objective: Install Fusion Core in Beacon';
  } else if (state.flags.meltedFrost) {
    objectivePillEl.textContent = 'Objective: Collect Fusion Core from Cryo-Locker';
  } else if (state.flags.tookPrism) {
    objectivePillEl.textContent = 'Objective: Thaw Cryo-Locker with Prism Lens';
  } else {
    objectivePillEl.textContent = 'Objective: Restore the Emergency Signal';
  }
}

function renderInventory() {
  inventorySlotsEl.innerHTML = '';
  const slotCount = Math.max(3, state.inventory.length);
  for (let i = 0; i < slotCount; i++) {
    const itemId = state.inventory[i];
    if (!itemId) {
      const empty = document.createElement('div');
      empty.className = 'inv-slot empty';
      empty.textContent = 'Empty Slot';
      inventorySlotsEl.appendChild(empty);
      continue;
    }
    const item = ITEM_CATALOG[itemId];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `inv-slot${state.selectedItem === itemId ? ' selected' : ''}`;
    btn.innerHTML = `${renderItemIcon(itemId)}<span class="inv-name">${item.name}</span>`;
    btn.title = item.description;
    btn.addEventListener('click', () => {
      sound.playClick();
      state.selectedItem = state.selectedItem === itemId ? null : itemId;
      renderInventory();
    });
    inventorySlotsEl.appendChild(btn);
  }

  if (state.selectedItem) {
    const sel = ITEM_CATALOG[state.selectedItem];
    selectedHintEl.textContent = `Selected: ${sel.name} — click a hotspot to use it.`;
  } else {
    selectedHintEl.textContent = 'Click a hotspot to inspect, or select an item to use it.';
  }
}

function renderScene() {
  sceneRoot.innerHTML = renderObservatoryScene(state);
  sceneRoot.querySelectorAll('.hotspot-group').forEach((el) => {
    const hotspotId = el.dataset.hotspot;
    el.addEventListener('mouseenter', () => {
      cursorTag.textContent = getHoverLabel(state, hotspotId);
      cursorTag.classList.add('visible');
    });
    el.addEventListener('mouseleave', () => {
      cursorTag.classList.remove('visible');
    });
    el.addEventListener('click', (ev) => {
      ev.stopPropagation();
      walkToAndAct(hotspotId);
    });
  });
}

function walkToAndAct(hotspotId) {
  const target = HOTSPOT_TARGETS[hotspotId];
  if (!target) return;
  state.targetX = target.x;
  state.facing = target.x >= state.lumiX ? 1 : -1;
  state.walking = true;
  state.pendingAction = () => {
    const lines = resolveHotspotInteraction(state, hotspotId, () => puzzle.open());
    setDialogue(lines);
    updateObjective();
    renderInventory();
    renderScene();
  };
}

stageFrame.addEventListener('mousemove', (ev) => {
  const rect = stageFrame.getBoundingClientRect();
  cursorTag.style.left = `${ev.clientX - rect.left}px`;
  cursorTag.style.top = `${ev.clientY - rect.top}px`;
});

stageFrame.addEventListener('click', (ev) => {
  if (ev.target.closest('.dialogue-panel, .puzzle-modal, .ending-overlay, .hotspot-group')) return;
  const rect = stageFrame.getBoundingClientRect();
  const relX = ((ev.clientX - rect.left) / rect.width) * 1040;
  state.targetX = Math.max(90, Math.min(950, relX));
  state.facing = state.targetX >= state.lumiX ? 1 : -1;
  state.walking = true;
  state.pendingAction = null;
  sound.playStep();
});

dialogueNextBtn.addEventListener('click', advanceDialogue);

audioToggleBtn.addEventListener('click', () => {
  const on = sound.toggle();
  audioToggleBtn.textContent = `Audio: ${on ? 'ON' : 'OFF'}`;
});

function resetGame() {
  state = createInitialState();
  puzzle.close();
  endingOverlay.classList.add('hidden');
  updateObjective();
  renderDialogue();
  renderInventory();
  renderScene();
}

resetBtn.addEventListener('click', resetGame);
endingReplayBtn.addEventListener('click', resetGame);

window.addEventListener('keydown', (ev) => {
  if (ev.key === ' ' || ev.key === 'Enter') {
    if (state.dialogueQueue.length > 0) {
      ev.preventDefault();
      advanceDialogue();
    }
  } else if (ev.key === 'ArrowLeft' || ev.key === 'a' || ev.key === 'A') {
    state.targetX = Math.max(90, state.lumiX - 55);
    state.facing = -1;
    state.walking = true;
    state.pendingAction = null;
  } else if (ev.key === 'ArrowRight' || ev.key === 'd' || ev.key === 'D') {
    state.targetX = Math.min(950, state.lumiX + 55);
    state.facing = 1;
    state.walking = true;
    state.pendingAction = null;
  } else if (ev.key === 'm' || ev.key === 'M') {
    const on = sound.toggle();
    audioToggleBtn.textContent = `Audio: ${on ? 'ON' : 'OFF'}`;
  } else if (ev.key === 'r' || ev.key === 'R') {
    resetGame();
  } else if (['1', '2', '3', '4'].includes(ev.key)) {
    const keys = ['telescope', 'locker', 'archivist', 'beacon'];
    walkToAndAct(keys[Number(ev.key) - 1]);
  }
});

function tick() {
  if (state.walking) {
    const diff = state.targetX - state.lumiX;
    if (Math.abs(diff) <= 6) {
      state.lumiX = state.targetX;
      state.walking = false;
      state.stepsTaken += 1;
      const lumiEl = document.getElementById('lumi-character');
      if (lumiEl) {
        lumiEl.setAttribute('transform', `translate(${state.lumiX}, 315) scale(${state.facing}, 1)`);
      }
      if (state.pendingAction) {
        const act = state.pendingAction;
        state.pendingAction = null;
        act();
      }
    } else {
      state.lumiX += Math.sign(diff) * 6.5;
      const lumiEl = document.getElementById('lumi-character');
      if (lumiEl) {
        const bob = Math.sin(performance.now() * 0.02) * 2.5;
        lumiEl.setAttribute('transform', `translate(${state.lumiX}, ${315 + bob}) scale(${state.facing}, 1)`);
      }
    }
  }
  requestAnimationFrame(tick);
}

updateObjective();
renderDialogue();
renderInventory();
renderScene();
requestAnimationFrame(tick);
