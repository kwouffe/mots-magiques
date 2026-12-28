/**
 * WordLauncher — 10 hilarious, distinct, physics-rich animations that send
 * the child's typed word flying away when pressing Enter!
 * Uses a shuffle-bag so every animation gets a turn and never repeats back-to-back.
 */

const BALLOON_COLORS = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#FF7AA2', '#FF9F1C', '#2EC4B6'];
const BIRD_COLORS = ['#FF6B6B', '#38BDF8', '#FFD166', '#FF7AA2', '#51CF66', '#FB923C'];

function createBalloonSvg(color) {
  return `
    <svg viewBox="0 0 60 110" width="54" height="98" aria-hidden="true">
      <path d="M30 62 Q22 78 32 92 Q36 100 30 108" fill="none" stroke="rgba(60,50,40,0.45)" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="30,58 24,66 36,66" fill="${color}"/>
      <ellipse cx="30" cy="32" rx="23" ry="28" fill="${color}" stroke="rgba(255,255,255,0.65)" stroke-width="2.5"/>
      <ellipse cx="21" cy="22" rx="6" ry="11" transform="rotate(-18 21 22)" fill="rgba(255,255,255,0.45)"/>
    </svg>
  `;
}

function createPropellerSvg() {
  return `
    <svg viewBox="0 0 80 46" width="66" height="38" aria-hidden="true">
      <path d="M22 44 C22 24 58 24 58 44 Z" fill="#FFD166" stroke="#D97706" stroke-width="3"/>
      <rect x="37" y="10" width="6" height="16" rx="3" fill="#475569"/>
      <g class="prop-blades">
        <ellipse cx="20" cy="12" rx="18" ry="5.5" fill="#FF595E" stroke="#FFFFFF" stroke-width="2"/>
        <ellipse cx="60" cy="12" rx="18" ry="5.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="40" cy="12" r="5" fill="#FFD166" stroke="#334155" stroke-width="2"/>
      </g>
    </svg>
  `;
}

function createBirdSvg(color) {
  return `
    <svg viewBox="0 0 84 64" width="68" height="52" aria-hidden="true">
      <ellipse cx="42" cy="36" rx="22" ry="16" fill="${color}" stroke="#2F261D" stroke-width="2.8"/>
      <circle cx="56" cy="24" r="13" fill="${color}" stroke="#2F261D" stroke-width="2.8"/>
      <polygon points="68,22 81,27 67,31" fill="#FFB703" stroke="#2F261D" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="59" cy="21" r="4.2" fill="#FFFFFF"/>
      <circle cx="60.5" cy="21" r="2.2" fill="#2F261D"/>
      <path class="bird-wing" d="M26 32 Q36 8 50 30 Q36 42 26 32 Z" fill="rgba(255,255,255,0.42)" stroke="#2F261D" stroke-width="2.4"/>
      <polygon points="20,34 6,25 9,41" fill="${color}" stroke="#2F261D" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>
  `;
}

function createRocketBoosterSvg() {
  return `
    <svg viewBox="0 0 110 90" width="96" height="78" aria-hidden="true">
      <path d="M26 42 L6 74 L34 62 Z" fill="#FF595E" stroke="#2F261D" stroke-width="3" stroke-linejoin="round"/>
      <path d="M84 42 L104 74 L76 62 Z" fill="#FF595E" stroke="#2F261D" stroke-width="3" stroke-linejoin="round"/>
      <rect x="28" y="8" width="54" height="54" rx="16" fill="#FFFDF7" stroke="#2F261D" stroke-width="3.5"/>
      <circle cx="55" cy="34" r="12" fill="#38BDF8" stroke="#2F261D" stroke-width="3"/>
      <circle cx="51" cy="30" r="3.5" fill="#FFFFFF" opacity="0.8"/>
      <path d="M36 62 L74 62 L66 78 L44 78 Z" fill="#64748B" stroke="#2F261D" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `;
}

function createTrainEngineSvg() {
  return `
    <svg viewBox="0 0 120 100" width="108" height="90" aria-hidden="true">
      <rect x="74" y="10" width="18" height="32" rx="5" fill="#334155" stroke="#2F261D" stroke-width="3"/>
      <rect x="68" y="6" width="30" height="10" rx="5" fill="#FF595E" stroke="#2F261D" stroke-width="3"/>
      <rect x="12" y="20" width="46" height="54" rx="10" fill="#FF595E" stroke="#2F261D" stroke-width="3.5"/>
      <rect x="20" y="28" width="30" height="22" rx="6" fill="#BAE6FD" stroke="#2F261D" stroke-width="2.5"/>
      <rect x="52" y="34" width="54" height="40" rx="12" fill="#38BDF8" stroke="#2F261D" stroke-width="3.5"/>
      <polygon points="106,56 118,74 102,74" fill="#FFD166" stroke="#2F261D" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="32" cy="78" r="14" fill="#FFD166" stroke="#2F261D" stroke-width="3.5"/>
      <circle cx="32" cy="78" r="5" fill="#2F261D"/>
      <circle cx="84" cy="78" r="14" fill="#FFD166" stroke="#2F261D" stroke-width="3.5"/>
      <circle cx="84" cy="78" r="5" fill="#2F261D"/>
    </svg>
  `;
}

function createUfoSvg() {
  return `
    <svg viewBox="0 0 180 100" width="166" height="92" aria-hidden="true">
      <path d="M52 46 C52 14 128 14 128 46 Z" fill="#A5F3FC" stroke="#2F261D" stroke-width="3.5"/>
      <!-- Goofy little alien inside -->
      <circle cx="90" cy="36" r="14" fill="#84CC16" stroke="#2F261D" stroke-width="2.5"/>
      <circle cx="85" cy="34" r="3.5" fill="#FFFFFF"/>
      <circle cx="85" cy="34" r="1.8" fill="#2F261D"/>
      <circle cx="95" cy="34" r="3.5" fill="#FFFFFF"/>
      <circle cx="95" cy="34" r="1.8" fill="#2F261D"/>
      <path d="M84 42 Q90 46 96 42" fill="none" stroke="#2F261D" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Saucer body -->
      <ellipse cx="90" cy="56" rx="76" ry="22" fill="#C084FC" stroke="#2F261D" stroke-width="3.5"/>
      <ellipse cx="90" cy="52" rx="60" ry="12" fill="#E9D5FF" opacity="0.55"/>
      <circle cx="42" cy="58" r="6" fill="#FFE066" stroke="#2F261D" stroke-width="2"/>
      <circle cx="66" cy="64" r="6" fill="#FF7AA2" stroke="#2F261D" stroke-width="2"/>
      <circle cx="90" cy="66" r="6" fill="#38BDF8" stroke="#2F261D" stroke-width="2"/>
      <circle cx="114" cy="64" r="6" fill="#51CF66" stroke="#2F261D" stroke-width="2"/>
      <circle cx="138" cy="58" r="6" fill="#FFE066" stroke="#2F261D" stroke-width="2"/>
    </svg>
  `;
}

function createShoesSvg() {
  return `
    <svg viewBox="0 0 74 36" width="58" height="28" aria-hidden="true">
      <g class="shoe-left">
        <path d="M6 24 C6 12 24 10 32 18 L34 26 C34 30 6 30 6 24 Z" fill="#FF595E" stroke="#2F261D" stroke-width="2.6"/>
        <rect x="6" y="25" width="28" height="5" rx="2.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2"/>
      </g>
      <g class="shoe-right">
        <path d="M40 24 C40 12 58 10 66 18 L68 26 C68 30 40 30 40 24 Z" fill="#38BDF8" stroke="#2F261D" stroke-width="2.6"/>
        <rect x="40" y="25" width="28" height="5" rx="2.5" fill="#FFFFFF" stroke="#2F261D" stroke-width="2"/>
      </g>
    </svg>
  `;
}

function createSpringSvg() {
  return `
    <svg viewBox="0 0 140 74" width="130" height="68" aria-hidden="true">
      <rect x="10" y="4" width="120" height="14" rx="7" fill="#FF595E" stroke="#2F261D" stroke-width="3"/>
      <path d="M30 18 L110 30 L30 42 L110 54 L30 66" fill="none" stroke="#64748B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="22" y="62" width="96" height="10" rx="5" fill="#FFD166" stroke="#2F261D" stroke-width="3"/>
    </svg>
  `;
}

export class WordLauncher {
  constructor({ flyingLayer, particles, sound, onAnnounce }) {
    this.flyingLayer = flyingLayer;
    this.particles = particles;
    this.sound = sound;
    this.onAnnounce = onAnnounce;

    this.animations = [
      { id: 'rocket', label: 'Fusée spatiale !', fn: this.launchRocket.bind(this) },
      { id: 'balloons', label: 'Ballons rigolos !', fn: this.launchBalloons.bind(this) },
      { id: 'spring', label: 'Trampoline géant !', fn: this.launchSpring.bind(this) },
      { id: 'bubbles', label: 'Bulles à éclater !', fn: this.launchBubbles.bind(this) },
      { id: 'train', label: 'Train tchou-tchou !', fn: this.launchTrain.bind(this) },
      { id: 'fireworks', label: 'Feu d\'artifice !', fn: this.launchFireworks.bind(this) },
      { id: 'helicopters', label: 'Hélicoptères fous !', fn: this.launchHelicopters.bind(this) },
      { id: 'birds', label: 'Oiseaux voleurs !', fn: this.launchBirds.bind(this) },
      { id: 'walk', label: 'Promenade rigolote !', fn: this.launchWalk.bind(this) },
      { id: 'ufo', label: 'Soucoupe volante !', fn: this.launchUfo.bind(this) },
    ];

    this.bag = [];
    this.lastId = null;
  }

  pickNextAnimation() {
    if (this.bag.length === 0) {
      this.bag = [...this.animations];
      for (let i = this.bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
      }
      // Avoid picking the exact same animation twice across bag resets
      if (this.bag.length > 1 && this.bag[this.bag.length - 1].id === this.lastId) {
        [this.bag[0], this.bag[this.bag.length - 1]] = [this.bag[this.bag.length - 1], this.bag[0]];
      }
    }
    const chosen = this.bag.pop();
    this.lastId = chosen.id;
    return chosen;
  }

  /** Clones currently displayed letter tiles with their exact screen coordinates */
  snapshotTiles(tileElements) {
    return tileElements.map((el) => {
      const rect = el.getBoundingClientRect();
      const clone = el.cloneNode(true);
      clone.style.animation = 'none';
      clone.style.margin = '0';
      return {
        el: clone,
        x: rect.left,
        y: rect.top,
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        w: rect.width,
        h: rect.height,
        isSpace: el.classList.contains('is-space'),
      };
    });
  }

  launch(tileElements) {
    const snapshots = this.snapshotTiles(tileElements);
    if (snapshots.length === 0) return;

    const anim = this.pickNextAnimation();
    if (this.onAnnounce) this.onAnnounce(anim.label);
    anim.fn(snapshots);
  }

  getGroupBounds(snapshots) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const s of snapshots) {
      minX = Math.min(minX, s.x);
      minY = Math.min(minY, s.y);
      maxX = Math.max(maxX, s.x + s.w);
      maxY = Math.max(maxY, s.y + s.h);
    }
    return {
      x: minX,
      y: minY,
      w: maxX - minX,
      h: maxY - minY,
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
    };
  }

  /* 1. ROCKET LAUNCH */
  launchRocket(snapshots) {
    const bounds = this.getGroupBounds(snapshots);
    const group = document.createElement('div');
    group.className = 'flying-word-group';
    group.style.left = `${bounds.x}px`;
    group.style.top = `${bounds.y}px`;

    snapshots.forEach((s) => group.appendChild(s.el));

    const booster = document.createElement('div');
    booster.className = 'flying-prop';
    booster.innerHTML = createRocketBoosterSvg();
    booster.style.left = '50%';
    booster.style.top = 'calc(100% - 10px)';
    booster.style.transform = 'translateX(-50%)';
    group.appendChild(booster);

    this.flyingLayer.appendChild(group);
    this.sound.playLaunch('rocket');

    const start = performance.now();
    const shakeDuration = 480;
    let yOffset = 0;
    let vy = 0;

    const tick = (now) => {
      const elapsed = now - start;
      if (elapsed < shakeDuration) {
        const shakeX = (Math.random() - 0.5) * 14;
        const shakeY = (Math.random() - 0.5) * 7;
        group.style.transform = `translate(${shakeX}px, ${shakeY}px)`;
        if (Math.random() < 0.65) {
          this.particles.rocketExhaust(bounds.cx, bounds.y + bounds.h + 62);
        }
        requestAnimationFrame(tick);
      } else {
        vy += 1.35;
        yOffset -= vy;
        const wobble = Math.sin(elapsed * 0.04) * 4;
        group.style.transform = `translate(${wobble}px, ${yOffset}px)`;
        this.particles.rocketExhaust(bounds.cx + wobble, bounds.y + bounds.h + yOffset + 62);

        if (bounds.y + bounds.h + yOffset > -260) {
          requestAnimationFrame(tick);
        } else {
          group.remove();
        }
      }
    };
    requestAnimationFrame(tick);
  }

  /* 2. PARTY BALLOONS */
  launchBalloons(snapshots) {
    this.sound.playLaunch('balloons');
    const items = snapshots
      .filter((s) => !s.isSpace)
      .map((s, idx) => {
        const holder = document.createElement('div');
        holder.className = 'flying-letter';
        holder.style.left = `${s.x}px`;
        holder.style.top = `${s.y}px`;

        const balloon = document.createElement('div');
        balloon.className = 'flying-prop';
        balloon.innerHTML = createBalloonSvg(BALLOON_COLORS[idx % BALLOON_COLORS.length]);
        balloon.style.left = '50%';
        balloon.style.bottom = 'calc(100% - 14px)';
        balloon.style.transform = 'translateX(-50%) scale(0.2)';
        balloon.style.transition = 'transform 0.36s cubic-bezier(0.34, 1.56, 0.64, 1)';
        holder.appendChild(balloon);
        holder.appendChild(s.el);

        this.flyingLayer.appendChild(holder);
        requestAnimationFrame(() => {
          balloon.style.transform = 'translateX(-50%) scale(1)';
        });

        return {
          el: holder,
          x: 0,
          y: 0,
          baseY: s.y,
          speedY: 2.2 + Math.random() * 1.9,
          swayAmp: 16 + Math.random() * 20,
          swayFreq: 0.0028 + Math.random() * 0.0018,
          phase: Math.random() * Math.PI * 2,
          delay: idx * 75,
        };
      });

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      let alive = 0;
      for (const item of items) {
        const t = Math.max(0, elapsed - item.delay);
        if (t > 120) {
          item.y -= item.speedY * (1 + t * 0.0005);
        }
        const swayX = Math.sin(t * item.swayFreq + item.phase) * item.swayAmp;
        const rot = Math.cos(t * item.swayFreq + item.phase) * 9;
        item.el.style.transform = `translate(${swayX}px, ${item.y}px) rotate(${rot}deg)`;

        if (item.baseY + item.y > -240) {
          alive++;
        } else if (item.el.parentNode) {
          item.el.remove();
        }
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 3. GIANT BOUNCY SPRING / TRAMPOLINE */
  launchSpring(snapshots) {
    const bounds = this.getGroupBounds(snapshots);
    this.sound.playLaunch('spring');

    const springEl = document.createElement('div');
    springEl.className = 'flying-letter';
    springEl.innerHTML = createSpringSvg();
    springEl.style.left = `${bounds.cx - 65}px`;
    springEl.style.top = `${bounds.y + bounds.h - 4}px`;
    springEl.style.transformOrigin = 'bottom center';
    springEl.style.transform = 'scaleY(0.35)';
    springEl.style.transition = 'transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease';
    this.flyingLayer.appendChild(springEl);

    setTimeout(() => {
      springEl.style.transform = 'scaleY(1.35)';
      this.particles.burst(bounds.cx, bounds.y + bounds.h, { count: 18, speed: 6 });
    }, 110);
    setTimeout(() => {
      springEl.style.opacity = '0';
      setTimeout(() => springEl.remove(), 420);
    }, 620);

    const floorY = window.innerHeight - 90;
    const bodies = snapshots
      .filter((s) => !s.isSpace)
      .map((s, idx) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'flying-letter';
        wrapper.style.left = `${s.x}px`;
        wrapper.style.top = `${s.y}px`;
        wrapper.appendChild(s.el);
        this.flyingLayer.appendChild(wrapper);

        const dir = idx % 2 === 0 ? -1 : 1;
        return {
          el: wrapper,
          x: s.x,
          y: s.y,
          vx: (dir * (3.8 + Math.random() * 5.2)) + (s.cx - bounds.cx) * 0.03,
          vy: -(11 + Math.random() * 6),
          rot: 0,
          vRot: dir * (5 + Math.random() * 7),
          bounces: 0,
        };
      });

    const tick = () => {
      let alive = 0;
      for (const b of bodies) {
        b.vy += 0.52;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vRot;

        if (b.y > floorY && b.bounces < 2) {
          b.y = floorY;
          b.vy = -Math.abs(b.vy) * 0.72;
          b.bounces += 1;
          this.particles.burst(b.x + 30, floorY + 40, { count: 7, speed: 3.5 });
        }

        b.el.style.left = `${b.x}px`;
        b.el.style.top = `${b.y}px`;
        b.el.style.transform = `rotate(${b.rot}deg)`;

        if (b.x > -180 && b.x < window.innerWidth + 180 && b.y < window.innerHeight + 180) {
          alive++;
        } else if (b.el.parentNode) {
          b.el.remove();
        }
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 110);
  }

  /* 4. GIANT CLICK-TO-POP SOAP BUBBLES */
  launchBubbles(snapshots) {
    this.sound.playLaunch('bubbles');
    const items = snapshots
      .filter((s) => !s.isSpace)
      .map((s) => {
        const diam = Math.max(s.w, s.h) + 34;
        const bubble = document.createElement('div');
        bubble.className = 'bubble-wrapper';
        bubble.style.width = `${diam}px`;
        bubble.style.height = `${diam}px`;
        bubble.style.left = `${s.cx - diam / 2}px`;
        bubble.style.top = `${s.cy - diam / 2}px`;
        bubble.appendChild(s.el);
        this.flyingLayer.appendChild(bubble);

        const item = {
          el: bubble,
          x: s.cx - diam / 2,
          y: s.cy - diam / 2,
          diam,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(1.1 + Math.random() * 1.25),
          phase: Math.random() * Math.PI * 2,
          popped: false,
        };

        bubble.addEventListener('pointerdown', (ev) => {
          ev.stopPropagation();
          if (item.popped) return;
          item.popped = true;
          const rect = bubble.getBoundingClientRect();
          this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
            count: 20,
            speed: 6.2,
          });
          this.sound.playBubblePop();
          bubble.remove();
        });

        return item;
      });

    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) * 0.003;
      let alive = 0;
      for (const item of items) {
        if (item.popped) continue;
        item.y += item.vy;
        item.x += item.vx + Math.sin(t + item.phase) * 0.9;
        const wobbleX = 1 + Math.sin(t * 2 + item.phase) * 0.05;
        const wobbleY = 1 + Math.cos(t * 2 + item.phase) * 0.05;
        item.el.style.left = `${item.x}px`;
        item.el.style.top = `${item.y}px`;
        item.el.style.transform = `scale(${wobbleX}, ${wobbleY})`;

        if (item.y + item.diam > -80) {
          alive++;
        } else {
          item.el.remove();
        }
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 5. CHOO-CHOO TRAIN */
  launchTrain(snapshots) {
    const bounds = this.getGroupBounds(snapshots);
    const group = document.createElement('div');
    group.className = 'flying-word-group';
    group.style.left = `${bounds.x}px`;
    group.style.top = `${bounds.y}px`;

    snapshots.forEach((s) => {
      if (!s.isSpace) {
        const wheels = document.createElement('div');
        wheels.className = 'flying-prop';
        wheels.style.left = '50%';
        wheels.style.top = 'calc(100% - 8px)';
        wheels.style.transform = 'translateX(-50%)';
        wheels.innerHTML = `
          <svg viewBox="0 0 64 24" width="54" height="22" aria-hidden="true">
            <circle cx="16" cy="12" r="9" fill="#FFD166" stroke="#2F261D" stroke-width="3"/>
            <circle cx="16" cy="12" r="3" fill="#2F261D"/>
            <circle cx="48" cy="12" r="9" fill="#FFD166" stroke="#2F261D" stroke-width="3"/>
            <circle cx="48" cy="12" r="3" fill="#2F261D"/>
          </svg>
        `;
        s.el.appendChild(wheels);
      }
      group.appendChild(s.el);
    });

    const engine = document.createElement('div');
    engine.className = 'flying-prop';
    engine.innerHTML = createTrainEngineSvg();
    engine.style.left = 'calc(100% + 6px)';
    engine.style.bottom = '-14px';
    group.appendChild(engine);

    this.flyingLayer.appendChild(group);
    this.sound.playLaunch('train');

    let xOffset = 0;
    let speed = 1.4;
    let frame = 0;

    const tick = () => {
      frame += 1;
      speed = Math.min(13.5, speed + 0.19);
      xOffset += speed;
      const chugY = Math.abs(Math.sin(frame * 0.28)) * -7;
      group.style.transform = `translate(${xOffset}px, ${chugY}px)`;

      if (frame % 7 === 0) {
        this.particles.steamPuff(bounds.x + bounds.w + xOffset + 85, bounds.y + chugY - 4);
      }

      if (bounds.x + xOffset < window.innerWidth + 240) {
        requestAnimationFrame(tick);
      } else {
        group.remove();
      }
    };
    requestAnimationFrame(tick);
  }

  /* 6. FIREWORKS POP */
  launchFireworks(snapshots) {
    const bounds = this.getGroupBounds(snapshots);
    this.sound.playLaunch('fireworks');

    const group = document.createElement('div');
    group.className = 'flying-word-group';
    group.style.left = `${bounds.x}px`;
    group.style.top = `${bounds.y}px`;
    snapshots.forEach((s) => group.appendChild(s.el));
    this.flyingLayer.appendChild(group);

    // Phase 1: puff up excitedly, then burst into flying letters & fireworks
    group.style.transition = 'transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1)';
    requestAnimationFrame(() => {
      group.style.transform = 'translateY(-35px) scale(1.22)';
    });

    setTimeout(() => {
      group.remove();
      this.particles.firework(bounds.cx, bounds.cy - 35);
      setTimeout(() => this.particles.firework(bounds.cx - 110, bounds.cy - 65), 140);
      setTimeout(() => this.particles.firework(bounds.cx + 110, bounds.cy - 55), 240);

      const flying = snapshots
        .filter((s) => !s.isSpace)
        .map((s) => {
          const el = document.createElement('div');
          el.className = 'flying-letter';
          el.style.left = `${s.x}px`;
          el.style.top = `${s.y - 35}px`;
          el.appendChild(s.el);
          this.flyingLayer.appendChild(el);
          const angle = Math.random() * Math.PI * 2;
          const speed = 6 + Math.random() * 7;
          return {
            el,
            x: s.x,
            y: s.y - 35,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 4,
            rot: 0,
            vRot: (Math.random() - 0.5) * 18,
            life: 0,
          };
        });

      const tick = () => {
        let alive = 0;
        for (const f of flying) {
          f.life += 1;
          f.vy += 0.22;
          f.x += f.vx;
          f.y += f.vy;
          f.rot += f.vRot;
          const opacity = Math.max(0, 1 - f.life / 70);
          f.el.style.left = `${f.x}px`;
          f.el.style.top = `${f.y}px`;
          f.el.style.transform = `rotate(${f.rot}deg) scale(${0.5 + opacity * 0.6})`;
          f.el.style.opacity = String(opacity);
          if (f.life < 70) alive++;
          else f.el.remove();
        }
        if (alive > 0) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 340);
  }

  /* 7. SILLY HELICOPTER PROPELLERS */
  launchHelicopters(snapshots) {
    this.sound.playLaunch('helicopters');
    const items = snapshots
      .filter((s) => !s.isSpace)
      .map((s, idx) => {
        const holder = document.createElement('div');
        holder.className = 'flying-letter';
        holder.style.left = `${s.x}px`;
        holder.style.top = `${s.y}px`;

        const prop = document.createElement('div');
        prop.className = 'flying-prop';
        prop.innerHTML = createPropellerSvg();
        prop.style.left = '50%';
        prop.style.bottom = 'calc(100% - 8px)';
        prop.style.transform = 'translateX(-50%)';
        holder.appendChild(prop);
        holder.appendChild(s.el);
        this.flyingLayer.appendChild(holder);

        return {
          el: holder,
          blades: prop.querySelector('.prop-blades'),
          x: s.x,
          y: s.y,
          dir: idx % 2 === 0 ? 1 : -1,
          phase: idx * 0.65,
          t: 0,
        };
      });

    const tick = () => {
      let alive = 0;
      for (const item of items) {
        item.t += 1;
        const spin = Math.cos(item.t * 0.85);
        if (item.blades) {
          item.blades.style.transformOrigin = '40px 12px';
          item.blades.style.transform = `scaleX(${spin})`;
        }

        if (item.t > 16) {
          item.y -= 2.8 + item.t * 0.055;
          item.x += Math.sin(item.t * 0.1 + item.phase) * 6.5 * item.dir;
        }
        const tilt = Math.cos(item.t * 0.1 + item.phase) * 16 * item.dir;
        item.el.style.left = `${item.x}px`;
        item.el.style.top = `${item.y}px`;
        item.el.style.transform = `rotate(${tilt}deg)`;

        if (item.y > -200) alive++;
        else if (item.el.parentNode) item.el.remove();
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 8. CHEEKY BIRDS CARRY-AWAY */
  launchBirds(snapshots) {
    this.sound.playLaunch('birds');
    const items = snapshots
      .filter((s) => !s.isSpace)
      .map((s, idx) => {
        const holder = document.createElement('div');
        holder.className = 'flying-letter';
        holder.style.left = `${s.x}px`;
        holder.style.top = `${s.y}px`;

        const bird = document.createElement('div');
        bird.className = 'flying-prop';
        bird.innerHTML = createBirdSvg(BIRD_COLORS[idx % BIRD_COLORS.length]);
        bird.style.left = '50%';
        bird.style.bottom = 'calc(100% - 10px)';
        bird.style.transform = 'translateX(-50%) translateY(-160px)';
        bird.style.transition = 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
        holder.appendChild(bird);
        holder.appendChild(s.el);
        this.flyingLayer.appendChild(holder);

        setTimeout(() => {
          bird.style.transform = 'translateX(-50%) translateY(0)';
        }, idx * 55);

        return {
          el: holder,
          wing: bird.querySelector('.bird-wing'),
          x: s.x,
          y: s.y,
          vx: 4.5 + Math.random() * 3.5,
          vy: -(1.8 + Math.random() * 2.2),
          startDelay: 22 + idx * 4,
          t: 0,
        };
      });

    const tick = () => {
      let alive = 0;
      for (const item of items) {
        item.t += 1;
        if (item.wing) {
          const flap = Math.sin(item.t * 0.55) * 26;
          item.wing.style.transformOrigin = '38px 32px';
          item.wing.style.transform = `rotate(${flap}deg)`;
        }
        if (item.t > item.startDelay) {
          item.x += item.vx;
          item.y += item.vy + Math.sin(item.t * 0.25) * 2.2;
          item.el.style.left = `${item.x}px`;
          item.el.style.top = `${item.y}px`;
          item.el.style.transform = `rotate(${Math.sin(item.t * 0.2) * 8}deg)`;
        }

        if (item.x < window.innerWidth + 200 && item.y > -200) alive++;
        else if (item.el.parentNode) item.el.remove();
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 9. SILLY WALKING SHOES CONGA */
  launchWalk(snapshots) {
    this.sound.playLaunch('walk');
    const dir = Math.random() < 0.5 ? 1 : -1;
    const items = snapshots
      .filter((s) => !s.isSpace)
      .map((s, idx) => {
        const holder = document.createElement('div');
        holder.className = 'flying-letter';
        holder.style.left = `${s.x}px`;
        holder.style.top = `${s.y}px`;

        const shoes = document.createElement('div');
        shoes.className = 'flying-prop';
        shoes.innerHTML = createShoesSvg();
        shoes.style.left = '50%';
        shoes.style.top = 'calc(100% - 4px)';
        shoes.style.transform = `translateX(-50%) scaleX(${dir})`;
        holder.appendChild(s.el);
        holder.appendChild(shoes);
        this.flyingLayer.appendChild(holder);

        return {
          el: holder,
          x: s.x,
          y: s.y,
          phase: idx * 0.8,
          t: 0,
        };
      });

    const tick = () => {
      let alive = 0;
      for (const item of items) {
        item.t += 1;
        item.x += 6.2 * dir;
        const step = Math.sin(item.t * 0.34 + item.phase);
        const hopY = -Math.abs(step) * 20;
        const waddle = step * 11;
        item.el.style.left = `${item.x}px`;
        item.el.style.top = `${item.y + hopY}px`;
        item.el.style.transform = `rotate(${waddle}deg)`;

        if (item.x > -200 && item.x < window.innerWidth + 200) alive++;
        else if (item.el.parentNode) item.el.remove();
      }
      if (alive > 0) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 10. FRIENDLY UFO TRACTOR BEAM */
  launchUfo(snapshots) {
    const bounds = this.getGroupBounds(snapshots);
    this.sound.playLaunch('ufo');

    const ufo = document.createElement('div');
    ufo.className = 'flying-letter';
    ufo.style.left = '-220px';
    ufo.style.top = `${Math.max(16, bounds.y - 125)}px`;
    ufo.style.zIndex = '50';
    ufo.innerHTML = `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
        ${createUfoSvg()}
        <div class="ufo-beam" style="
          width: ${Math.max(120, Math.min(bounds.w + 60, 420))}px;
          height: ${bounds.h + 95}px;
          margin-top: -18px;
          background: linear-gradient(180deg, rgba(165,243,252,0.72) 0%, rgba(192,132,252,0.18) 100%);
          clip-path: polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%);
          opacity: 0;
          transition: opacity 0.25s ease;
        "></div>
      </div>
    `;
    this.flyingLayer.appendChild(ufo);

    const group = document.createElement('div');
    group.className = 'flying-word-group';
    group.style.left = `${bounds.x}px`;
    group.style.top = `${bounds.y}px`;
    snapshots.forEach((s) => group.appendChild(s.el));
    this.flyingLayer.appendChild(group);

    const targetX = bounds.cx - 83;
    const beam = ufo.querySelector('.ufo-beam');

    // Step 1: UFO zooms in over the word
    ufo.style.transition = 'left 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    requestAnimationFrame(() => {
      ufo.style.left = `${targetX}px`;
    });

    // Step 2: Beam turns on & pulls word up wiggling
    setTimeout(() => {
      beam.style.opacity = '1';
      this.particles.burst(bounds.cx, bounds.cy, {
        count: 16,
        speed: 4,
        colors: ['#A5F3FC', '#C084FC', '#FFE066'],
      });
      group.style.transition = 'transform 0.65s cubic-bezier(0.45, 0, 0.55, 1), opacity 0.65s ease';
      group.style.transform = 'translateY(-115px) scale(0.18) rotate(14deg)';
      group.style.opacity = '0';
    }, 460);

    // Step 3: Beam off & UFO zips away!
    setTimeout(() => {
      beam.style.opacity = '0';
      group.remove();
      ufo.style.transition = 'left 0.52s ease-in, top 0.52s ease-in, transform 0.52s ease-in';
      ufo.style.left = `${window.innerWidth + 240}px`;
      ufo.style.top = '-120px';
      ufo.style.transform = 'rotate(-16deg) scale(0.8)';
      setTimeout(() => ufo.remove(), 580);
    }, 1150);
  }
}
