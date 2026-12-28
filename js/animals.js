/**
 * WorldController — Renders 6 bespoke interactive SVG funny animals with live
 * cursor-tracking eyes, multi-gag click reactions, drifting clickable clouds,
 * day/night celestial toggle, starry night sky, and a playful butterfly.
 */

const ANIMALS_CONFIG = [
  {
    id: 'cow',
    name: 'Marguerite la vache',
    className: 'animal-cow',
    breatheDur: '3.4s',
    gags: [
      { anim: 'anim-boing', text: 'MEUUUH !', fx: 'hearts' },
      { anim: 'anim-wiggle', text: 'HIHIHI !', fx: 'burst' },
      { anim: 'anim-spin', text: 'VACHE VOLANTE !', fx: 'notes' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 180 165" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Cute tail -->
          <path d="M22 100 Q6 88 12 72" fill="none" stroke="#2F261D" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="12" cy="68" rx="6" ry="9" fill="#3D312A" stroke="#2F261D" stroke-width="2.5"/>
          <!-- Legs -->
          <rect x="44" y="122" width="16" height="32" rx="8" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.5"/>
          <rect x="44" y="144" width="16" height="10" rx="4" fill="#3D312A"/>
          <rect x="114" y="122" width="16" height="32" rx="8" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.5"/>
          <rect x="114" y="144" width="16" height="10" rx="4" fill="#3D312A"/>
          <!-- Chubby body -->
          <ellipse cx="88" cy="100" rx="64" ry="42" fill="#FFFDF7" stroke="#2F261D" stroke-width="4"/>
          <!-- Playful spots -->
          <ellipse cx="56" cy="94" rx="18" ry="14" fill="#3D312A" transform="rotate(-14 56 94)"/>
          <ellipse cx="118" cy="112" rx="14" ry="10" fill="#3D312A" transform="rotate(16 118 112)"/>
          <circle cx="96" cy="80" r="8" fill="#3D312A"/>
          <!-- Bell -->
          <path d="M114 82 Q132 95 144 82" fill="none" stroke="#FF595E" stroke-width="6" stroke-linecap="round"/>
          <circle cx="131" cy="95" r="8" fill="#FFD166" stroke="#2F261D" stroke-width="2.8"/>
          <!-- Head -->
          <g transform="translate(86, 12)">
            <!-- Ears -->
            <ellipse cx="10" cy="26" rx="15" ry="9" transform="rotate(-24 10 26)" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.5"/>
            <ellipse cx="10" cy="27" rx="8" ry="4.5" transform="rotate(-24 10 27)" fill="#FF9EB5"/>
            <ellipse cx="78" cy="26" rx="15" ry="9" transform="rotate(24 78 26)" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.5"/>
            <ellipse cx="78" cy="27" rx="8" ry="4.5" transform="rotate(24 78 27)" fill="#FF9EB5"/>
            <!-- Little horns -->
            <path d="M24 14 Q20 2 30 6" fill="#FFD166" stroke="#2F261D" stroke-width="3" stroke-linecap="round"/>
            <path d="M64 14 Q68 2 58 6" fill="#FFD166" stroke="#2F261D" stroke-width="3" stroke-linecap="round"/>
            <!-- Face base -->
            <rect x="14" y="10" width="60" height="58" rx="28" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.8"/>
            <path d="M18 22 Q36 10 42 28 Q30 34 18 22 Z" fill="#3D312A"/>
            <!-- Eyes following mouse -->
            <g class="eye" data-cx="32" data-cy="34" data-r="3.2">
              <circle cx="32" cy="34" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.4"/>
              <circle class="pupil" cx="32" cy="34" r="3.8" fill="#2F261D"/>
            </g>
            <g class="eye" data-cx="56" data-cy="34" data-r="3.2">
              <circle cx="56" cy="34" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.4"/>
              <circle class="pupil" cx="56" cy="34" r="3.8" fill="#2F261D"/>
            </g>
            <!-- Big pink snout -->
            <ellipse cx="44" cy="56" rx="26" ry="17" fill="#FFB3C6" stroke="#2F261D" stroke-width="3.5"/>
            <ellipse cx="34" cy="53" rx="4" ry="5.5" fill="#C95B7A"/>
            <ellipse cx="54" cy="53" rx="4" ry="5.5" fill="#C95B7A"/>
            <path d="M35 64 Q44 71 53 64" fill="none" stroke="#2F261D" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'frog',
    name: 'Croa la grenouille',
    className: 'animal-frog',
    breatheDur: '2.6s',
    gags: [
      { anim: 'anim-tongue', text: 'CROA-CROA !', fx: 'splash' },
      { anim: 'anim-leap', text: 'BOING !', fx: 'splash' },
      { anim: 'anim-wiggle', text: 'GLOUPS !', fx: 'burst' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 140 130" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Back legs -->
          <ellipse cx="30" cy="100" rx="20" ry="14" fill="#52B788" stroke="#2F261D" stroke-width="3.5"/>
          <ellipse cx="110" cy="100" rx="20" ry="14" fill="#52B788" stroke="#2F261D" stroke-width="3.5"/>
          <!-- Chubby body -->
          <ellipse cx="70" cy="82" rx="46" ry="35" fill="#74C69D" stroke="#2F261D" stroke-width="4"/>
          <ellipse cx="70" cy="92" rx="28" ry="20" fill="#D8F3DC"/>
          <!-- Big silly top eyes -->
          <circle cx="46" cy="40" r="19" fill="#74C69D" stroke="#2F261D" stroke-width="3.8"/>
          <circle cx="94" cy="40" r="19" fill="#74C69D" stroke="#2F261D" stroke-width="3.8"/>
          <g class="eye" data-cx="46" data-cy="40" data-r="4.5">
            <circle cx="46" cy="40" r="12" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.6"/>
            <circle class="pupil" cx="46" cy="40" r="5.5" fill="#2F261D"/>
          </g>
          <g class="eye" data-cx="94" data-cy="40" data-r="4.5">
            <circle cx="94" cy="40" r="12" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.6"/>
            <circle class="pupil" cx="94" cy="40" r="5.5" fill="#2F261D"/>
          </g>
          <!-- Rosy cheeks -->
          <circle cx="38" cy="72" r="7" fill="#FF8FA3" opacity="0.65"/>
          <circle cx="102" cy="72" r="7" fill="#FF8FA3" opacity="0.65"/>
          <!-- Big smile -->
          <path d="M44 72 Q70 90 96 72" fill="none" stroke="#2F261D" stroke-width="3.8" stroke-linecap="round"/>
          <!-- Springy tongue gag -->
          <g class="frog-tongue">
            <path d="M70 76 L70 16" stroke="#FF5D8F" stroke-width="9" stroke-linecap="round"/>
            <circle cx="70" cy="14" r="9" fill="#FF5D8F" stroke="#2F261D" stroke-width="2.5"/>
          </g>
          <!-- Little front feet -->
          <path d="M48 112 L42 120 M54 113 L52 122 M92 112 L98 120 M86 113 L88 122" stroke="#2F261D" stroke-width="3.5" stroke-linecap="round"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'duck',
    name: 'Coin-Coin le canard',
    className: 'animal-duck',
    breatheDur: '2.9s',
    gags: [
      { anim: 'anim-wiggle', text: 'COIN-COIN !', fx: 'splash' },
      { anim: 'anim-spin', text: 'PLOUF !', fx: 'splash' },
      { anim: 'anim-boing', text: 'COUCOU !', fx: 'notes' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 150 135" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Tail feathers -->
          <path d="M22 76 L6 62 L24 64 L14 52 L36 66 Z" fill="#FFD166" stroke="#2F261D" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Duck body floating -->
          <path d="M24 84 C24 54 114 54 118 86 C120 112 96 122 70 122 C40 122 24 108 24 84 Z" fill="#FFD166" stroke="#2F261D" stroke-width="4"/>
          <!-- Wing -->
          <path d="M46 84 C54 70 86 72 90 90 C84 104 52 104 46 84 Z" fill="#FFC233" stroke="#2F261D" stroke-width="3.2"/>
          <!-- Round head -->
          <circle cx="96" cy="48" r="28" fill="#FFD166" stroke="#2F261D" stroke-width="4"/>
          <!-- Silly hair tuft -->
          <path d="M90 21 Q86 8 96 14 Q104 5 104 20" fill="none" stroke="#2F261D" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Orange beak -->
          <path d="M118 46 C138 44 146 54 138 61 C130 67 116 64 114 58 Z" fill="#FF8811" stroke="#2F261D" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M120 55 Q132 56 138 54" fill="none" stroke="#2F261D" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Rosy cheek -->
          <circle cx="102" cy="58" r="6" fill="#FF8FA3" opacity="0.65"/>
          <!-- Eyes -->
          <g class="eye" data-cx="90" data-cy="44" data-r="3.2">
            <circle cx="90" cy="44" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.4"/>
            <circle class="pupil" cx="90" cy="44" r="3.8" fill="#2F261D"/>
          </g>
          <g class="eye" data-cx="109" data-cy="44" data-r="3.2">
            <circle cx="109" cy="44" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.4"/>
            <circle class="pupil" cx="109" cy="44" r="3.8" fill="#2F261D"/>
          </g>
          <!-- Water ripple underneath -->
          <path d="M26 122 Q72 130 120 122" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'cat',
    name: 'Moustache le chat',
    className: 'animal-cat',
    breatheDur: '3.1s',
    gags: [
      { anim: 'anim-leap', text: 'MIAOU !', fx: 'hearts' },
      { anim: 'anim-wiggle', text: 'RONRON...', fx: 'notes' },
      { anim: 'anim-spin', text: 'YOUPIII !', fx: 'burst' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 155 160" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Swishy tail -->
          <path d="M118 124 C146 118 148 76 130 74 C118 73 120 88 130 92" fill="none" stroke="#FF9F43" stroke-width="11" stroke-linecap="round"/>
          <path d="M118 124 C146 118 148 76 130 74 C118 73 120 88 130 92" fill="none" stroke="#2F261D" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Sitting body -->
          <ellipse cx="76" cy="112" rx="42" ry="38" fill="#FF9F43" stroke="#2F261D" stroke-width="4"/>
          <ellipse cx="76" cy="120" rx="22" ry="24" fill="#FFF3D6"/>
          <!-- Paws -->
          <ellipse cx="56" cy="144" rx="14" ry="9" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.4"/>
          <ellipse cx="96" cy="144" rx="14" ry="9" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.4"/>
          <!-- Ears -->
          <polygon points="42,50 38,14 66,34" fill="#FF9F43" stroke="#2F261D" stroke-width="3.8" stroke-linejoin="round"/>
          <polygon points="46,44 44,24 60,35" fill="#FFB3C6"/>
          <polygon points="110,50 114,14 86,34" fill="#FF9F43" stroke="#2F261D" stroke-width="3.8" stroke-linejoin="round"/>
          <polygon points="106,44 108,24 92,35" fill="#FFB3C6"/>
          <!-- Round head -->
          <ellipse cx="76" cy="58" rx="38" ry="32" fill="#FF9F43" stroke="#2F261D" stroke-width="4"/>
          <!-- Forehead stripes -->
          <path d="M76 28 L76 38 M66 30 L68 39 M86 30 L84 39" stroke="#D97724" stroke-width="4" stroke-linecap="round"/>
          <!-- Eyes -->
          <g class="eye" data-cx="61" data-cy="56" data-r="3.5">
            <circle cx="61" cy="56" r="8.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.5"/>
            <circle class="pupil" cx="61" cy="56" r="4.2" fill="#2F261D"/>
          </g>
          <g class="eye" data-cx="91" data-cy="56" data-r="3.5">
            <circle cx="91" cy="56" r="8.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.5"/>
            <circle class="pupil" cx="91" cy="56" r="4.2" fill="#2F261D"/>
          </g>
          <!-- Pink nose & smile -->
          <polygon points="71,65 81,65 76,71" fill="#FF6B8B" stroke="#2F261D" stroke-width="2" stroke-linejoin="round"/>
          <path d="M66 74 Q71 79 76 73 Q81 79 86 74" fill="none" stroke="#2F261D" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Whiskers -->
          <path d="M32 62 L50 65 M30 71 L50 70 M120 62 L102 65 M122 71 L102 70" stroke="#2F261D" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'sheep',
    name: 'Nuage le mouton',
    className: 'animal-sheep',
    breatheDur: '3.0s',
    gags: [
      { anim: 'anim-fluff', text: 'BÊÊÊÊ !', fx: 'burst' },
      { anim: 'anim-boing', text: 'BOING-BOING !', fx: 'hearts' },
      { anim: 'anim-spin', text: 'NUAGE FOU !', fx: 'notes' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 180 155" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Little legs -->
          <rect x="54" y="114" width="14" height="32" rx="7" fill="#3D312A" stroke="#2F261D" stroke-width="3"/>
          <rect x="78" y="116" width="14" height="30" rx="7" fill="#3D312A" stroke="#2F261D" stroke-width="3"/>
          <rect x="112" y="114" width="14" height="32" rx="7" fill="#3D312A" stroke="#2F261D" stroke-width="3"/>
          <!-- Fluffy cloud wool body -->
          <g fill="#FFFDF7" stroke="#2F261D" stroke-width="3.8">
            <circle cx="62" cy="78" r="28"/>
            <circle cx="94" cy="64" r="30"/>
            <circle cx="126" cy="78" r="27"/>
            <circle cx="116" cy="104" r="26"/>
            <circle cx="76" cy="104" r="27"/>
            <circle cx="96" cy="88" r="30" stroke="none"/>
          </g>
          <!-- Cute dark-cream face -->
          <ellipse cx="44" cy="72" rx="26" ry="29" fill="#4A3F3B" stroke="#2F261D" stroke-width="3.8"/>
          <!-- Floppy ears -->
          <ellipse cx="18" cy="66" rx="14" ry="8" transform="rotate(-28 18 66)" fill="#4A3F3B" stroke="#2F261D" stroke-width="3.2"/>
          <ellipse cx="70" cy="66" rx="14" ry="8" transform="rotate(28 70 66)" fill="#4A3F3B" stroke="#2F261D" stroke-width="3.2"/>
          <!-- Woolly bangs -->
          <circle cx="34" cy="46" r="11" fill="#FFFDF7" stroke="#2F261D" stroke-width="3"/>
          <circle cx="48" cy="44" r="12" fill="#FFFDF7" stroke="#2F261D" stroke-width="3"/>
          <circle cx="58" cy="49" r="9" fill="#FFFDF7" stroke="#2F261D" stroke-width="3"/>
          <!-- Eyes -->
          <g class="eye" data-cx="34" data-cy="70" data-r="3.2">
            <circle cx="34" cy="70" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.2"/>
            <circle class="pupil" cx="34" cy="70" r="3.8" fill="#2F261D"/>
          </g>
          <g class="eye" data-cx="54" data-cy="70" data-r="3.2">
            <circle cx="54" cy="70" r="7.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2.2"/>
            <circle class="pupil" cx="54" cy="70" r="3.8" fill="#2F261D"/>
          </g>
          <!-- Pink cheeks & smile -->
          <circle cx="25" cy="82" r="4.5" fill="#FF8FA3" opacity="0.7"/>
          <circle cx="63" cy="82" r="4.5" fill="#FF8FA3" opacity="0.7"/>
          <path d="M37 86 Q44 92 51 86" fill="none" stroke="#FFFDF7" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'owl',
    name: 'Hou-Hou le hibou',
    className: 'animal-owl',
    breatheDur: '3.6s',
    gags: [
      { anim: 'anim-owl-head', text: 'HOU-HOU !', fx: 'notes' },
      { anim: 'anim-wiggle', text: 'COUCOU !', fx: 'burst' },
      { anim: 'anim-boing', text: 'TROP RIGOLO !', fx: 'hearts' },
    ],
    svg: `
      <svg class="animal-svg" viewBox="0 0 140 155" aria-hidden="true">
        <g class="animal-body-anim">
          <!-- Little talons -->
          <path d="M52 138 L46 148 M56 139 L56 149 M60 138 L64 147 M80 138 L76 147 M84 139 L84 149 M88 138 L94 148" stroke="#FF9F1C" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Round owl body -->
          <ellipse cx="70" cy="96" rx="44" ry="46" fill="#A06CD5" stroke="#2F261D" stroke-width="4"/>
          <ellipse cx="70" cy="108" rx="28" ry="29" fill="#F3E8FF"/>
          <!-- Belly feather scallops -->
          <path d="M54 98 Q60 104 66 98 M74 98 Q80 104 86 98 M62 112 Q70 119 78 112" fill="none" stroke="#A06CD5" stroke-width="3" stroke-linecap="round"/>
          <!-- Wings -->
          <ellipse cx="28" cy="96" rx="14" ry="28" transform="rotate(14 28 96)" fill="#8B5CF6" stroke="#2F261D" stroke-width="3.5"/>
          <ellipse cx="112" cy="96" rx="14" ry="28" transform="rotate(-14 112 96)" fill="#8B5CF6" stroke="#2F261D" stroke-width="3.5"/>
          <!-- Rotating head group for 360 gag! -->
          <g class="owl-head">
            <!-- Ear tufts -->
            <polygon points="34,42 26,14 54,28" fill="#A06CD5" stroke="#2F261D" stroke-width="3.6" stroke-linejoin="round"/>
            <polygon points="106,42 114,14 86,28" fill="#A06CD5" stroke="#2F261D" stroke-width="3.6" stroke-linejoin="round"/>
            <ellipse cx="70" cy="58" rx="40" ry="33" fill="#A06CD5" stroke="#2F261D" stroke-width="4"/>
            <!-- Huge expressive owl eyes -->
            <g class="eye" data-cx="52" data-cy="56" data-r="5">
              <circle cx="52" cy="56" r="16" fill="#FFFFFF" stroke="#2F261D" stroke-width="3"/>
              <circle class="pupil" cx="52" cy="56" r="7" fill="#2F261D"/>
            </g>
            <g class="eye" data-cx="88" data-cy="56" data-r="5">
              <circle cx="88" cy="56" r="16" fill="#FFFFFF" stroke="#2F261D" stroke-width="3"/>
              <circle class="pupil" cx="88" cy="56" r="7" fill="#2F261D"/>
            </g>
            <!-- Cute beak -->
            <polygon points="63,64 77,64 70,77" fill="#FFB703" stroke="#2F261D" stroke-width="2.8" stroke-linejoin="round"/>
          </g>
        </g>
      </svg>
    `,
  },
];

const CLOUDS_CONFIG = [
  { top: '6%', startX: 16, width: 158, speed: 0.16 },
  { top: '14%', startX: 68, width: 136, speed: 0.11 },
  { top: '4%', startX: 46, width: 120, speed: 0.13 },
];

export class WorldController {
  constructor({ animalsLayer, cloudsLayer, nightStarsEl, celestialBtn, butterflyBtn, particles, sound }) {
    this.animalsLayer = animalsLayer;
    this.cloudsLayer = cloudsLayer;
    this.nightStarsEl = nightStarsEl;
    this.celestialBtn = celestialBtn;
    this.butterflyBtn = butterflyBtn;
    this.particles = particles;
    this.sound = sound;

    this.isNight = false;
    this.animalGagIndex = new Map();
    this.eyeElements = [];
    this.clouds = [];

    // Butterfly state
    this.bf = {
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.28,
      targetX: window.innerWidth * 0.68,
      targetY: window.innerHeight * 0.3,
      angle: 0,
      fleeUntil: 0,
    };

    this.renderStars();
    this.renderClouds();
    this.renderAnimals();
    this.collectEyes();
    this.bindCelestial();
    this.bindButterfly();
    this.startAmbientLoop();
  }

  renderStars() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 42; i++) {
      const star = document.createElement('span');
      star.className = 'sky-star';
      const size = 3 + Math.random() * 5;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 98}%`;
      star.style.top = `${Math.random() * 92}%`;
      star.style.setProperty('--dur', `${1.8 + Math.random() * 3}s`);
      star.style.setProperty('--delay', `${Math.random() * 2.5}s`);
      frag.appendChild(star);
    }
    this.nightStarsEl.appendChild(frag);
  }

  renderClouds() {
    CLOUDS_CONFIG.forEach((cfg, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `cloud-${idx + 1}`;
      btn.className = 'cloud-btn';
      btn.setAttribute('aria-label', 'Nuage rigolo');
      btn.style.top = cfg.top;
      btn.style.setProperty('--cloud-w', `${cfg.width}px`);
      btn.innerHTML = `
        <svg class="cloud-svg" viewBox="0 0 180 100" aria-hidden="true">
          <path d="M36 82 C16 82 10 66 20 53 C22 36 42 28 58 34 C68 16 102 14 118 32 C136 28 156 40 156 58 C166 64 162 82 142 82 Z"
            fill="#FFFDF9" stroke="rgba(255,255,255,0.9)" stroke-width="3"/>
          <circle cx="72" cy="56" r="3.5" fill="#475569"/>
          <circle cx="102" cy="56" r="3.5" fill="#475569"/>
          <path d="M80 65 Q87 72 94 65" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
          <circle cx="64" cy="63" r="4" fill="#FF9EB5" opacity="0.55"/>
          <circle cx="110" cy="63" r="4" fill="#FF9EB5" opacity="0.55"/>
        </svg>
      `;

      const state = {
        el: btn,
        x: (cfg.startX / 100) * window.innerWidth,
        width: cfg.width,
        speed: cfg.speed,
      };
      btn.style.transform = `translateX(${state.x}px)`;

      btn.addEventListener('pointerdown', (ev) => {
        ev.stopPropagation();
        btn.classList.remove('is-popped');
        void btn.offsetWidth;
        btn.classList.add('is-popped');

        const rect = btn.getBoundingClientRect();
        this.particles.rainbowRain(rect.left + rect.width / 2, rect.bottom - 10, rect.width * 0.7);
        this.sound.playCloudRain();
      });

      this.clouds.push(state);
      this.cloudsLayer.appendChild(btn);
    });
  }

  renderAnimals() {
    ANIMALS_CONFIG.forEach((animal) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `animal-${animal.id}`;
      btn.className = `animal-card ${animal.className}`;
      btn.setAttribute('aria-label', animal.name);
      btn.style.setProperty('--breathe-dur', animal.breatheDur);
      btn.innerHTML = animal.svg;

      this.animalGagIndex.set(animal.id, 0);

      btn.addEventListener('pointerdown', (ev) => {
        ev.stopPropagation();
        this.triggerAnimal(animal, btn);
      });

      this.animalsLayer.appendChild(btn);
    });
  }

  triggerAnimal(animal, btn) {
    const idx = this.animalGagIndex.get(animal.id) || 0;
    const gag = animal.gags[idx % animal.gags.length];
    this.animalGagIndex.set(animal.id, idx + 1);

    // Clear previous animation classes cleanly and re-trigger
    btn.classList.remove('anim-boing', 'anim-spin', 'anim-wiggle', 'anim-leap', 'anim-fluff', 'anim-owl-head', 'anim-tongue');
    void btn.offsetWidth;
    btn.classList.add(gag.anim);

    this.sound.playAnimal(animal.id);

    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.4;

    if (gag.fx === 'splash') this.particles.splash(cx, rect.bottom - 12);
    else if (gag.fx === 'hearts') this.particles.hearts(cx, cy);
    else if (gag.fx === 'notes') this.particles.notes(cx, cy);
    else this.particles.burst(cx, cy, { count: 16, speed: 5.5 });

    // Remove existing speech bubble on this animal if present
    btn.querySelector('.speech-bubble')?.remove();
    const bubble = document.createElement('span');
    bubble.className = 'speech-bubble';
    bubble.textContent = gag.text;
    btn.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1400);
  }

  collectEyes() {
    this.eyeElements = Array.from(document.querySelectorAll('.eye')).map((eyeGroup) => ({
      group: eyeGroup,
      pupil: eyeGroup.querySelector('.pupil'),
      cx: parseFloat(eyeGroup.dataset.cx || '0'),
      cy: parseFloat(eyeGroup.dataset.cy || '0'),
      maxR: parseFloat(eyeGroup.dataset.r || '3'),
    }));
  }

  /** Makes every animal's (and sun/moon's) eyes playfully track the mouse cursor! */
  updateEyes(mouseX, mouseY) {
    for (const eye of this.eyeElements) {
      if (!eye.pupil) continue;
      const rect = eye.group.getBoundingClientRect();
      if (rect.width === 0) continue;
      const eyeX = rect.left + rect.width / 2;
      const eyeY = rect.top + rect.height / 2;
      const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
      const dist = Math.min(1, Math.hypot(mouseX - eyeX, mouseY - eyeY) / 140);
      const offsetX = Math.cos(angle) * eye.maxR * dist;
      const offsetY = Math.sin(angle) * eye.maxR * dist;
      eye.pupil.setAttribute('cx', (eye.cx + offsetX).toFixed(2));
      eye.pupil.setAttribute('cy', (eye.cy + offsetY).toFixed(2));
    }
  }

  bindCelestial() {
    this.celestialBtn.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      this.isNight = !this.isNight;
      document.body.classList.toggle('theme-night', this.isNight);
      document.body.classList.toggle('theme-day', !this.isNight);
      this.particles.setNightMode(this.isNight);
      this.sound.playDayNight(this.isNight);

      const rect = this.celestialBtn.getBoundingClientRect();
      this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 22,
        speed: 6,
        colors: this.isNight ? ['#FFF3B0', '#A5F3FC', '#E9D5FF'] : ['#FFD166', '#FF9F1C', '#FFFFFF'],
      });
    });
  }

  bindButterfly() {
    this.butterflyBtn.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      const rect = this.butterflyBtn.getBoundingClientRect();
      this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 18,
        speed: 6.5,
        colors: ['#FF7AA2', '#FFD166', '#38BDF8', '#FFFFFF'],
      });
      this.sound.playBubblePop();

      // Dart joyfully to a new spot in the sky!
      this.bf.targetX = 80 + Math.random() * (window.innerWidth - 160);
      this.bf.targetY = 70 + Math.random() * (window.innerHeight * 0.42);
      this.bf.fleeUntil = performance.now() + 1800;
    });
  }

  onMouseMove(x, y) {
    this.updateEyes(x, y);
    if (performance.now() > this.bf.fleeUntil) {
      // Gently orbit near the mouse without blocking the word center
      this.bf.targetX = Math.max(40, Math.min(window.innerWidth - 80, x + 54));
      this.bf.targetY = Math.max(40, Math.min(window.innerHeight * 0.65, y - 48));
    }
  }

  startAmbientLoop() {
    let t = 0;
    const step = () => {
      t += 0.025;

      // Lazy cloud drift
      for (const c of this.clouds) {
        c.x += c.speed;
        if (c.x > window.innerWidth + 60) {
          c.x = -c.width - 40;
        }
        c.el.style.transform = `translateX(${c.x.toFixed(1)}px)`;
      }

      // Smooth butterfly flutter
      const dx = this.bf.targetX - this.bf.x;
      const dy = this.bf.targetY - this.bf.y;
      this.bf.x += dx * 0.032 + Math.cos(t * 2.1) * 1.1;
      this.bf.y += dy * 0.032 + Math.sin(t * 3.2) * 1.4;
      const tilt = Math.max(-24, Math.min(24, dx * 0.25));
      this.butterflyBtn.style.transform = `translate(${this.bf.x.toFixed(1)}px, ${this.bf.y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;

      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
