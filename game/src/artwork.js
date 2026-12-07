export function renderItemIcon(itemId) {
  if (itemId === 'star_key') {
    return `<svg viewBox="0 0 36 36" class="inv-icon"><rect x="4" y="8" width="28" height="20" rx="4" fill="#1d3557" stroke="#c9974c" stroke-width="2"/><circle cx="13" cy="18" r="4" fill="#4de8d8"/><path d="M19 15h9M19 21h6" stroke="#f5b963" stroke-width="2" stroke-linecap="round"/></svg>`;
  }
  if (itemId === 'prism_lens') {
    return `<svg viewBox="0 0 36 36" class="inv-icon"><polygon points="18,4 31,28 5,28" fill="rgba(94,234,212,0.35)" stroke="#5eead4" stroke-width="2"/><polygon points="18,9 25,25 11,25" fill="rgba(245,185,99,0.35)"/><line x1="8" y1="16" x2="29" y2="20" stroke="#fff3c4" stroke-width="1.5" opacity="0.8"/></svg>`;
  }
  if (itemId === 'fusion_core') {
    return `<svg viewBox="0 0 36 36" class="inv-icon"><rect x="10" y="5" width="16" height="26" rx="5" fill="#23324d" stroke="#f5b963" stroke-width="2"/><rect x="13" y="10" width="10" height="16" rx="3" fill="#f5b963"/><circle cx="18" cy="18" r="3" fill="#fff7d6"/></svg>`;
  }
  return '';
}

export function renderSpeakerPortrait(speaker) {
  if (speaker === 'ORION-7') {
    return `<svg viewBox="0 0 48 48" width="46" height="46"><circle cx="24" cy="24" r="16" fill="rgba(77,232,216,0.18)" stroke="#4de8d8" stroke-width="2"/><circle cx="24" cy="24" r="8" fill="#4de8d8"/><circle cx="24" cy="24" r="12" fill="none" stroke="#f5b963" stroke-width="1.2" stroke-dasharray="4 3"/></svg>`;
  }
  return `<svg viewBox="0 0 48 48" width="46" height="46"><line x1="24" y1="6" x2="24" y2="13" stroke="#c9974c" stroke-width="2.5"/><circle cx="24" cy="5" r="3" fill="#4de8d8"/><rect x="11" y="13" width="26" height="22" rx="10" fill="#d8e3f0" stroke="#c9974c" stroke-width="2"/><rect x="15" y="19" width="18" height="9" rx="4" fill="#0d1b2a"/><circle cx="20" cy="23.5" r="2.2" fill="#4de8d8"/><circle cx="28" cy="23.5" r="2.2" fill="#4de8d8"/></svg>`;
}

export function renderObservatoryScene(state) {
  const { flags, lumiX, facing } = state;
  const beamOpacity = flags.signalActive ? '0.95' : '0';
  const frostOpacity = flags.meltedFrost ? '0' : '0.9';
  const coreVisible = flags.meltedFrost && !flags.tookCore ? '1' : '0';
  const prismVisible = flags.tookPrism ? '0' : '1';
  const beaconGlow = flags.signalActive ? '#4de8d8' : flags.coreInstalled ? '#f5b963' : '#3a4a66';

  return `
  <svg viewBox="0 0 1040 520" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#060b1a"/>
        <stop offset="55%" stop-color="#122142"/>
        <stop offset="100%" stop-color="#1c2747"/>
      </linearGradient>
      <radialGradient id="nebulaGlow" cx="62%" cy="34%" r="48%">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.34"/>
        <stop offset="45%" stop-color="#14b8a6" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#060b1a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="amberLight" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#f5b963" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#f5b963" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#182238"/>
        <stop offset="100%" stop-color="#0b101d"/>
      </linearGradient>
      <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e4b86a"/>
        <stop offset="50%" stop-color="#b7833a"/>
        <stop offset="100%" stop-color="#7c5320"/>
      </linearGradient>
      <linearGradient id="signalBeam" x1="0" y1="1" x2="0.4" y2="0">
        <stop offset="0%" stop-color="#4de8d8" stop-opacity="0.95"/>
        <stop offset="50%" stop-color="#f5b963" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.1"/>
      </linearGradient>
    </defs>

    <!-- Deep Space Sky & Nebula -->
    <rect width="1040" height="520" fill="url(#skyGrad)"/>
    <rect width="1040" height="390" fill="url(#nebulaGlow)"/>

    <!-- Starfield & Constellation -->
    <g fill="#e6f1ff" opacity="0.85">
      <circle cx="140" cy="80" r="1.5"/><circle cx="220" cy="52" r="2"/><circle cx="310" cy="110" r="1.2"/>
      <circle cx="430" cy="68" r="1.8"/><circle cx="540" cy="130" r="1.4"/><circle cx="670" cy="76" r="2.2"/>
      <circle cx="760" cy="118" r="1.6"/><circle cx="885" cy="65" r="2"/><circle cx="940" cy="145" r="1.5"/>
      <circle cx="485" cy="175" r="1.2"/><circle cx="615" cy="195" r="1.5"/><circle cx="810" cy="180" r="1.4"/>
    </g>
    <g stroke="#5eead4" stroke-width="0.9" opacity="0.35" stroke-dasharray="3 4">
      <polyline points="430,68 540,130 670,76 760,118"/>
    </g>

    <!-- Distant Ringed Planet -->
    <g transform="translate(760, 125)">
      <circle cx="0" cy="0" r="34" fill="#233d63" stroke="#4de8d8" stroke-opacity="0.35" stroke-width="1.5"/>
      <ellipse cx="0" cy="3" rx="56" ry="12" fill="none" stroke="#f5b963" stroke-opacity="0.48" stroke-width="3" transform="rotate(-14)"/>
    </g>

    <!-- Observatory Dome Arches -->
    <path d="M0,380 L0,0 L1040,0 L1040,380 L980,380 C960,145 770,25 520,25 C270,25 80,145 60,380 Z" fill="#0d1526"/>
    <path d="M60,380 C80,145 270,25 520,25 C770,25 960,145 980,380" fill="none" stroke="url(#brassGrad)" stroke-width="6"/>
    <path d="M210,380 C225,180 350,45 520,45 C690,45 815,180 830,380" fill="none" stroke="#263859" stroke-width="3"/>
    <line x1="520" y1="25" x2="520" y2="380" stroke="#1e2d4a" stroke-width="3"/>

    <!-- Warm Calibration Sunbeam & Ambient Glow -->
    <polygon points="240,60 440,375 350,375 180,60" fill="url(#amberLight)" opacity="0.55"/>

    <!-- Active Emergency Signal Beam -->
    <polygon points="870,225 965,0 1015,0 886,225" fill="url(#signalBeam)" opacity="${beamOpacity}"/>

    <!-- Observatory Deck Floor -->
    <rect x="0" y="370" width="1040" height="150" fill="url(#floorGrad)"/>
    <line x1="0" y1="370" x2="1040" y2="370" stroke="url(#brassGrad)" stroke-width="3"/>
    <g stroke="#243352" stroke-width="1.5" opacity="0.65">
      <line x1="160" y1="370" x2="80" y2="520"/>
      <line x1="360" y1="370" x2="310" y2="520"/>
      <line x1="520" y1="370" x2="520" y2="520"/>
      <line x1="680" y1="370" x2="730" y2="520"/>
      <line x1="880" y1="370" x2="960" y2="520"/>
    </g>

    <!-- Floating Dust Motes -->
    <g fill="#f5b963">
      <circle class="dust-mote" cx="270" cy="240" r="2"/>
      <circle class="dust-mote" cx="460" cy="210" r="1.6" style="animation-delay:1.1s"/>
      <circle class="dust-mote" cx="690" cy="250" r="2.2" style="animation-delay:2.2s"/>
    </g>

    <!-- HOTSPOT 1: BRASS STAR TELESCOPE -->
    <g class="hotspot-group" data-hotspot="telescope" transform="translate(145, 225)">
      <rect x="-15" y="10" width="145" height="150" fill="transparent"/>
      <rect x="35" y="102" width="14" height="50" fill="#2c3e5e" stroke="#c9974c" stroke-width="2"/>
      <path d="M12,155 L42,115 L72,155" fill="none" stroke="url(#brassGrad)" stroke-width="6" stroke-linecap="round"/>
      <g transform="rotate(-24 45 75)">
        <rect x="-18" y="58" width="128" height="28" rx="6" fill="url(#brassGrad)" stroke="#5c3b14" stroke-width="2"/>
        <rect x="102" y="54" width="18" height="36" rx="4" fill="#3a4f75" stroke="#c9974c" stroke-width="2"/>
        <circle cx="118" cy="72" r="9" fill="#5eead4" opacity="0.65"/>
      </g>
      <!-- Loose Prism Lens on Tray -->
      <g opacity="${prismVisible}" transform="translate(65, 118)">
        <polygon points="10,0 20,16 0,16" fill="#5eead4" stroke="#ffffff" stroke-width="1.5"/>
      </g>
    </g>

    <!-- HOTSPOT 2: CRYO-POWER LOCKER -->
    <g class="hotspot-group" data-hotspot="locker" transform="translate(360, 232)">
      <rect x="-4" y="-4" width="102" height="150" fill="transparent"/>
      <rect x="0" y="0" width="94" height="142" rx="8" fill="#1b2944" stroke="#7089ad" stroke-width="2.5"/>
      <rect x="10" y="14" width="74" height="86" rx="5" fill="#0e1729" stroke="#475e82" stroke-width="2"/>
      <!-- Fusion Core inside locker -->
      <g opacity="${coreVisible}" transform="translate(33, 35)">
        <rect x="0" y="0" width="28" height="46" rx="6" fill="#253657" stroke="#f5b963" stroke-width="2"/>
        <rect x="6" y="8" width="16" height="30" rx="3" fill="#f5b963"/>
      </g>
      <!-- Frost Seal Overlay -->
      <g opacity="${frostOpacity}">
        <rect x="10" y="14" width="74" height="86" rx="5" fill="rgba(147, 226, 255, 0.38)" stroke="#93e2ff" stroke-width="2"/>
        <path d="M18,28 L42,50 L24,78 M74,24 L50,55 L76,84" stroke="#e0f7ff" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>
      <circle cx="47" cy="118" r="7" fill="${flags.meltedFrost ? '#4de8d8' : '#93e2ff'}"/>
    </g>

    <!-- HOTSPOT 3: ORION-7 ARCHIVIST CONSOLE -->
    <g class="hotspot-group" data-hotspot="archivist" transform="translate(575, 235)">
      <rect x="8" y="8" width="98" height="136" fill="transparent"/>
      <path d="M18,140 L32,86 L82,86 L96,140 Z" fill="#1c2c4a" stroke="url(#brassGrad)" stroke-width="2.5"/>
      <ellipse cx="57" cy="86" rx="30" ry="7" fill="#0d182b" stroke="#4de8d8" stroke-width="1.5"/>
      <!-- Holographic ORION-7 Projection -->
      <polygon points="34,84 80,84 94,20 20,20" fill="rgba(77, 232, 216, 0.14)"/>
      <circle cx="57" cy="46" r="21" fill="rgba(77, 232, 216, 0.25)" stroke="#4de8d8" stroke-width="2"/>
      <circle cx="57" cy="46" r="10" fill="#4de8d8"/>
      <circle cx="57" cy="46" r="28" fill="none" stroke="#f5b963" stroke-width="1.3" stroke-dasharray="6 5"/>
    </g>

    <!-- HOTSPOT 4: EMERGENCY SIGNAL BEACON -->
    <g class="hotspot-group" data-hotspot="beacon" transform="translate(815, 195)">
      <rect x="16" y="4" width="86" height="180" fill="transparent"/>
      <rect x="26" y="55" width="66" height="125" rx="8" fill="#1e2d4a" stroke="url(#brassGrad)" stroke-width="3"/>
      <rect x="38" y="75" width="42" height="54" rx="4" fill="#0b1324" stroke="#4a6187" stroke-width="2"/>
      <circle cx="59" cy="102" r="14" fill="${beaconGlow}"/>
      <!-- Dish Array -->
      <path d="M35,55 Q59,18 83,55" fill="#2c4166" stroke="#c9974c" stroke-width="2.5"/>
      <line x1="59" y1="36" x2="59" y2="12" stroke="#e4b86a" stroke-width="3"/>
      <circle cx="59" cy="10" r="5" fill="${beaconGlow}"/>
    </g>

    <!-- CHARACTER: LUMI THE ROBOT -->
    <g id="lumi-character" pointer-events="none" transform="translate(${lumiX}, 315) scale(${facing}, 1)">
      <ellipse cx="0" cy="64" rx="26" ry="7" fill="rgba(77,232,216,0.28)"/>
      <!-- Hover Thruster -->
      <path d="M-12,48 L12,48 L7,60 L-7,60 Z" fill="#4de8d8" opacity="0.75"/>
      <!-- Body -->
      <rect x="-18" y="12" width="36" height="36" rx="10" fill="#cad8eb" stroke="#c9974c" stroke-width="2.2"/>
      <circle cx="0" cy="30" r="6" fill="${flags.coreInstalled ? '#4de8d8' : '#f5b963'}"/>
      <!-- Head -->
      <line x1="0" y1="-22" x2="0" y2="-32" stroke="#c9974c" stroke-width="2.5"/>
      <circle cx="0" cy="-35" r="4" fill="#4de8d8"/>
      <rect x="-22" y="-22" width="44" height="30" rx="13" fill="#e5edf7" stroke="#c9974c" stroke-width="2.2"/>
      <!-- Visor & Eyes -->
      <rect x="-14" y="-15" width="28" height="14" rx="6" fill="#0b1626"/>
      <circle cx="-5" cy="-8" r="3" fill="#4de8d8"/>
      <circle cx="7" cy="-8" r="3" fill="#4de8d8"/>
    </g>
  </svg>`;
}
