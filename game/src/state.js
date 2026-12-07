export const ITEM_CATALOG = {
  star_key: {
    id: 'star_key',
    name: 'Observatory Passkey',
    description: 'Lumi\'s magnetic maintenance badge for the Lumen-9 deck.'
  },
  prism_lens: {
    id: 'prism_lens',
    name: 'Prism Lens',
    description: 'A precision-cut quartz lens from the brass telescope. Focuses light into heat.'
  },
  fusion_core: {
    id: 'fusion_core',
    name: 'Fusion Core',
    description: 'A stabilized cryo-battery cell pulsing with warm amber energy.'
  }
};

export function createInitialState() {
  return {
    lumiX: 300,
    targetX: 300,
    facing: 1,
    walking: false,
    pendingAction: null,
    selectedItem: null,
    inventory: ['star_key'],
    flags: {
      inspectedTelescope: false,
      tookPrism: false,
      inspectedLocker: false,
      meltedFrost: false,
      tookCore: false,
      talkedArchivist: false,
      coreInstalled: false,
      signalActive: false
    },
    dials: [1, 1, 1],
    stepsTaken: 0,
    interactionsCount: 0,
    dialogueQueue: [],
    currentLine: {
      speaker: 'LUMI',
      mood: 'Power Critical // 04%',
      text: 'Observatory Lumen-9 is drifting in silence. My backup cell is almost empty—I need to restore the Emergency Signal Beacon on the right.'
    }
  };
}

export function addItem(state, itemId) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
  }
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) {
    state.selectedItem = null;
  }
}
