import { addItem, removeItem } from './state.js';
import { sound } from './audio.js';

export const HOTSPOT_TARGETS = {
  telescope: { x: 215, label: 'Brass Star Telescope' },
  locker: { x: 405, label: 'Cryo-Power Locker' },
  archivist: { x: 630, label: 'ORION-7 Archivist' },
  beacon: { x: 840, label: 'Emergency Signal Beacon' }
};

export function getHoverLabel(state, hotspotId) {
  const base = HOTSPOT_TARGETS[hotspotId]?.label ?? hotspotId;
  if (state.selectedItem === 'prism_lens' && hotspotId === 'locker' && !state.flags.meltedFrost) {
    return 'Use Prism Lens on Cryo-Power Locker';
  }
  if (state.selectedItem === 'fusion_core' && hotspotId === 'beacon' && !state.flags.coreInstalled) {
    return 'Install Fusion Core into Beacon';
  }
  if (state.selectedItem === 'star_key' && hotspotId === 'locker' && !state.flags.meltedFrost) {
    return 'Scan Observatory Passkey on Locker';
  }
  if (hotspotId === 'archivist') return 'Talk to ORION-7 Archivist';
  if (hotspotId === 'locker' && state.flags.meltedFrost && !state.flags.tookCore) {
    return 'Take Fusion Core from Locker';
  }
  if (hotspotId === 'beacon' && state.flags.coreInstalled && !state.flags.signalActive) {
    return 'Tune Emergency Signal Beacon';
  }
  return `Inspect ${base}`;
}

export function resolveHotspotInteraction(state, hotspotId, openPuzzle) {
  state.interactionsCount += 1;
  const item = state.selectedItem;

  if (hotspotId === 'telescope') {
    if (!state.flags.tookPrism) {
      state.flags.inspectedTelescope = true;
      state.flags.tookPrism = true;
      addItem(state, 'prism_lens');
      sound.playPickup();
      return [
        { speaker: 'LUMI', mood: 'Discovery', text: 'Through the brass lens, Sector Lyra-742 is clear! The rescue relay frequency is 7 - 4 - 2.' },
        { speaker: 'LUMI', mood: 'Item Acquired', text: 'I also found a loose Prism Lens on the focusing tray. It can concentrate light into heat!' }
      ];
    }
    sound.playClick();
    return [
      { speaker: 'LUMI', mood: 'Observing', text: 'The Brass Telescope is still locked onto Sector Lyra. Relay frequency: 7 - 4 - 2.' }
    ];
  }

  if (hotspotId === 'locker') {
    if (item === 'prism_lens' && !state.flags.meltedFrost) {
      state.flags.meltedFrost = true;
      state.selectedItem = null;
      sound.playSuccess();
      return [
        { speaker: 'LUMI', mood: 'Heat Focus', text: 'I angle the Prism Lens into the observatory sunbeam—the focused ray melts the cryogenic frost right off the hatch!' },
        { speaker: 'LUMI', mood: 'Unlocked', text: 'Inside the locker, a warm Fusion Core is glowing. Click the locker again to pick it up.' }
      ];
    }
    if (item === 'star_key' && !state.flags.meltedFrost) {
      sound.playError();
      return [
        { speaker: 'LUMI', mood: 'Frost Jammed', text: 'The magnetic lock chirps green for my Observatory Passkey, but thick cryo-ice holds the door shut. Something needs to melt it.' }
      ];
    }
    if (!state.flags.meltedFrost) {
      state.flags.inspectedLocker = true;
      sound.playClick();
      return [
        { speaker: 'LUMI', mood: 'Inspecting', text: 'A Cryo-Power Locker! There is a Fusion Core inside, but a thick sheet of frost seals the glass. Maybe I can focus light onto it.' }
      ];
    }
    if (!state.flags.tookCore) {
      state.flags.tookCore = true;
      addItem(state, 'fusion_core');
      sound.playPickup();
      return [
        { speaker: 'LUMI', mood: 'Item Acquired', text: 'Got the Fusion Core! Its amber charge is steady—now the Emergency Signal Beacon can finally run.' }
      ];
    }
    sound.playClick();
    return [
      { speaker: 'LUMI', mood: 'Empty Locker', text: 'The Cryo-Power Locker is thawed and empty.' }
    ];
  }

  if (hotspotId === 'archivist') {
    state.flags.talkedArchivist = true;
    sound.playClick();
    if (state.flags.signalActive) {
      return [
        { speaker: 'ORION-7', mood: 'Relay Online', text: 'Our distress beam is cutting through the nebula, Lumi. A rescue vessel has already acknowledged Sector 7-4-2.' }
      ];
    }
    if (state.flags.coreInstalled) {
      return [
        { speaker: 'ORION-7', mood: 'Archivist Memory', text: 'Power is restored to the beacon! Now align its three harmonic rings to 7 - 4 - 2 from the telescope.' }
      ];
    }
    if (state.flags.tookCore) {
      return [
        { speaker: 'ORION-7', mood: 'Archivist Memory', text: 'I see you recovered the Fusion Core from the cryo-locker, Lumi. Select it in your inventory and install it into the Beacon on the right.' }
      ];
    }
    if (state.flags.meltedFrost) {
      return [
        { speaker: 'ORION-7', mood: 'Archivist Memory', text: 'Clever use of that Prism Lens! The Cryo-Locker is thawed—collect the Fusion Core inside.' }
      ];
    }
    if (state.flags.tookPrism) {
      return [
        { speaker: 'ORION-7', mood: 'Archivist Memory', text: 'You checked the Brass Telescope and found the Prism Lens. Try using it on the frosted Cryo-Locker to focus the sunbeam.' }
      ];
    }
    return [
      { speaker: 'ORION-7', mood: 'Hologram Standby', text: 'Welcome back, Lumi. The Emergency Signal Beacon needs a Fusion Core and our relay frequency. Start by inspecting the Brass Telescope on the left.' }
    ];
  }

  if (hotspotId === 'beacon') {
    if (state.flags.signalActive) {
      sound.playClick();
      return [
        { speaker: 'LUMI', mood: 'Signal Active', text: 'The Emergency Signal Beacon is transmitting steadily into deep space!' }
      ];
    }
    if (!state.flags.coreInstalled) {
      if (item === 'fusion_core') {
        state.flags.coreInstalled = true;
        removeItem(state, 'fusion_core');
        sound.playSuccess();
        openPuzzle();
        return [
          { speaker: 'LUMI', mood: 'Power Restored', text: 'Fusion Core slotted! The beacon hums to life—now I just need to tune the harmonic dials to 7 - 4 - 2.' }
        ];
      }
      sound.playError();
      return [
        { speaker: 'LUMI', mood: 'No Power', text: 'The Emergency Signal Beacon\'s core socket is dark. I need to install a charged Fusion Core first.' }
      ];
    }
    sound.playClick();
    openPuzzle();
    return [
      { speaker: 'LUMI', mood: 'Tuning Beacon', text: 'Aligning the harmonic dials to the rescue frequency from the telescope (7 - 4 - 2).' }
    ];
  }

  return [];
}
