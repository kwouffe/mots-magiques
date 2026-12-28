/**
 * ParticleEngine — Smooth 60fps Canvas effects for mouse trails, clicks,
 * fireworks, bubbles, rocket exhaust, rain, feathers, and night fireflies.
 */

const HAPPY_COLORS = [
  '#FF6B6B',
  '#FFA94D',
  '#FFD166',
  '#51CF66',
  '#38BDF8',
  '#6366F1',
  '#FF7AA2',
  '#2EC4B6',
];

export class ParticleEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.fireflies = [];
    this.isNight = false;
    this.mouseX = window.innerWidth * 0.5;
    this.mouseY = window.innerHeight * 0.5;
    this.lastTrailTime = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.resize();
    this.initFireflies();
    window.addEventListener('resize', () => this.resize());
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setNightMode(isNight) {
    this.isNight = isNight;
  }

  initFireflies() {
    this.fireflies = Array.from({ length: 18 }, () => ({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight * (0.45 + Math.random() * 0.48),
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4,
      phase: Math.random() * Math.PI * 2,
      size: 2.6 + Math.random() * 2.8,
    }));
  }

  randomColor() {
    return HAPPY_COLORS[Math.floor(Math.random() * HAPPY_COLORS.length)];
  }

  /** Gentle rainbow sparkles as the child moves the mouse */
  onMouseMove(x, y) {
    const dx = x - this.mouseX;
    const dy = y - this.mouseY;
    const dist = Math.hypot(dx, dy);
    this.mouseX = x;
    this.mouseY = y;

    const now = performance.now();
    if (dist < 4 || now - this.lastTrailTime < 22) return;
    this.lastTrailTime = now;

    const count = dist > 26 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      this.particles.push({
        type: Math.random() < 0.68 ? 'star' : 'circle',
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 1.4 - dx * 0.04,
        vy: -0.7 - Math.random() * 1.2 - dy * 0.03,
        size: 5 + Math.random() * 6,
        color: this.isNight && Math.random() < 0.5 ? '#FFF3B0' : this.randomColor(),
        alpha: 0.95,
        life: 0,
        maxLife: 28 + Math.random() * 18,
        gravity: 0.025,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
      });
    }
  }

  /** Joyful burst of stars & confetti on clicks or pops */
  burst(x, y, { count = 16, speed = 5.5, colors = HAPPY_COLORS, shapes = ['star', 'circle', 'confetti'] } = {}) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const mag = speed * (0.45 + Math.random() * 0.85);
      this.particles.push({
        type: shapes[Math.floor(Math.random() * shapes.length)],
        x,
        y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag - 1.5,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        life: 0,
        maxLife: 42 + Math.random() * 28,
        gravity: 0.14,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
      });
    }
  }

  /** Big festive firework explosion */
  firework(x, y) {
    const palette = [this.randomColor(), this.randomColor(), '#FFE066', '#FFFFFF'];
    this.burst(x, y, {
      count: 34,
      speed: 8.5,
      colors: palette,
      shapes: ['star', 'circle', 'confetti'],
    });
  }

  /** Rocket flame and puffy cloud exhaust */
  rocketExhaust(x, y) {
    for (let i = 0; i < 4; i++) {
      const isFlame = i < 2;
      this.particles.push({
        type: 'circle',
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 2.8 + Math.random() * 3.5,
        size: isFlame ? 8 + Math.random() * 8 : 11 + Math.random() * 12,
        color: isFlame
          ? (Math.random() < 0.5 ? '#FF9F1C' : '#FFD166')
          : 'rgba(255, 255, 255, 0.85)',
        alpha: isFlame ? 0.95 : 0.72,
        life: 0,
        maxLife: isFlame ? 18 : 34,
        gravity: -0.02,
        rotation: 0,
        vRot: 0,
      });
    }
  }

  /** Puffy white steam for the choo-choo train */
  steamPuff(x, y) {
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        type: 'circle',
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -1.4 - Math.random() * 1.4,
        size: 10 + Math.random() * 11,
        color: '#FFFFFF',
        alpha: 0.78,
        life: 0,
        maxLife: 38 + Math.random() * 16,
        gravity: -0.025,
        rotation: 0,
        vRot: 0,
      });
    }
  }

  /** Water droplets for frog & duck splashes */
  splash(x, y) {
    this.burst(x, y, {
      count: 14,
      speed: 5.2,
      colors: ['#7DD3FC', '#38BDF8', '#E0F2FE', '#FFFFFF'],
      shapes: ['circle'],
    });
  }

  /** Rainbow raindrops falling from clicked clouds */
  rainbowRain(x, y, width = 120) {
    for (let i = 0; i < 18; i++) {
      this.particles.push({
        type: 'drop',
        x: x + (Math.random() - 0.5) * width,
        y: y + Math.random() * 18,
        vx: (Math.random() - 0.5) * 1.2,
        vy: 3.5 + Math.random() * 3.5,
        size: 7 + Math.random() * 5,
        color: this.randomColor(),
        alpha: 0.95,
        life: 0,
        maxLife: 55 + Math.random() * 25,
        gravity: 0.12,
        rotation: 0,
        vRot: 0,
      });
    }
  }

  /** Floating hearts & flowers for affectionate animals */
  hearts(x, y) {
    for (let i = 0; i < 8; i++) {
      this.particles.push({
        type: 'heart',
        x: x + (Math.random() - 0.5) * 55,
        y: y - 10 + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -1.8 - Math.random() * 2.2,
        size: 9 + Math.random() * 6,
        color: i % 2 === 0 ? '#FF758F' : '#FFB3C1',
        alpha: 1,
        life: 0,
        maxLife: 52 + Math.random() * 20,
        gravity: -0.015,
        rotation: (Math.random() - 0.5) * 0.4,
        vRot: (Math.random() - 0.5) * 0.04,
      });
    }
  }

  /** Musical notes floating upward */
  notes(x, y) {
    this.burst(x, y, {
      count: 10,
      speed: 4,
      colors: ['#FFD166', '#FF7AA2', '#38BDF8', '#51CF66'],
      shapes: ['star', 'circle'],
    });
  }

  drawStar(ctx, size) {
    const spikes = 5;
    const outerR = size;
    const innerR = size * 0.48;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawHeart(ctx, size) {
    const s = size * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.6);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.4, 0, -s * 0.5);
    ctx.bezierCurveTo(s * 0.8, -s * 1.4, s * 1.4, -s * 0.4, 0, s * 0.6);
    ctx.closePath();
    ctx.fill();
  }

  drawDrop(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.72, 0, 0, size * 0.75);
    ctx.quadraticCurveTo(-size * 0.72, 0, 0, -size);
    ctx.closePath();
    ctx.fill();
  }

  updateFireflies(ctx) {
    if (!this.isNight) return;
    for (const f of this.fireflies) {
      f.phase += 0.045;
      // Gently swirl toward mouse when nearby
      const dx = this.mouseX - f.x;
      const dy = this.mouseY - f.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 220 && dist > 18) {
        f.vx += (dx / dist) * 0.05;
        f.vy += (dy / dist) * 0.05;
      }
      f.vx += (Math.random() - 0.5) * 0.08;
      f.vy += (Math.random() - 0.5) * 0.08;
      f.vx *= 0.96;
      f.vy *= 0.96;
      f.x += f.vx;
      f.y += f.vy;

      if (f.x < 10) f.x = this.width - 10;
      if (f.x > this.width - 10) f.x = 10;
      if (f.y < this.height * 0.25) f.vy += 0.08;
      if (f.y > this.height - 20) f.vy -= 0.08;

      const glow = 0.45 + 0.55 * Math.sin(f.phase);
      ctx.save();
      ctx.globalAlpha = glow;
      ctx.fillStyle = '#FFE873';
      ctx.shadowColor = '#FFE873';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  loop() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    this.updateFireflies(ctx);

    // Cap particle count to guarantee silky performance even with energetic kids
    if (this.particles.length > 360) {
      this.particles.splice(0, this.particles.length - 360);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += 1;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;

      const progress = p.life / p.maxLife;
      const alpha = p.alpha * (1 - progress * progress);

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.type === 'star') {
        this.drawStar(ctx, p.size * (1 - progress * 0.35));
      } else if (p.type === 'confetti') {
        const w = p.size * 1.15;
        const h = p.size * 0.62 * Math.cos(p.life * 0.25);
        ctx.fillRect(-w / 2, -h / 2, w, Math.max(2, Math.abs(h)));
      } else if (p.type === 'heart') {
        this.drawHeart(ctx, p.size);
      } else if (p.type === 'drop') {
        this.drawDrop(ctx, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * (1 - progress * 0.3) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(this.loop);
  }
}
