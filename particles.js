// Particle & Visual FX Engine
class ParticleEngine {
  constructor() {
    this.particles = [];
    this.rings = [];
  }

  addDust(x, y, vx, vy) {
    for (let i = 0; i < 4; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 6,
        vx: (vx || 0) + (Math.random() - 0.5) * 1.5,
        vy: (vy || 0) - Math.random() * 1.2,
        size: 3 + Math.random() * 5,
        alpha: 0.7,
        decay: 0.03 + Math.random() * 0.02,
        color: 'rgba(200, 220, 255, '
      });
    }
  }

  addSpeedLine(x, y, facingRight) {
    const dir = facingRight ? -1 : 1;
    this.particles.push({
      x: x + dir * (20 + Math.random() * 30),
      y: y - 20 - Math.random() * 80,
      vx: dir * (4 + Math.random() * 6),
      vy: (Math.random() - 0.5) * 0.5,
      length: 25 + Math.random() * 35,
      alpha: 0.8,
      decay: 0.05,
      type: 'speedline',
      color: '#00d2ff'
    });
  }

  addSpark(x, y) {
    for (let i = 0; i < 6; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3,
        alpha: 1,
        decay: 0.04,
        type: 'spark',
        color: Math.random() > 0.3 ? '#00ffff' : '#ffffff'
      });
    }
  }

  addImpactRing(x, y) {
    this.rings.push({
      x: x,
      y: y,
      radius: 5,
      maxRadius: 45 + Math.random() * 25,
      alpha: 1,
      decay: 0.04
    });
  }

  updateAndDraw(ctx) {
    // Draw impact shockwaves
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const ring = this.rings[i];
      ring.radius += (ring.maxRadius - ring.radius) * 0.15 + 1;
      ring.alpha -= ring.decay;

      if (ring.alpha <= 0) {
        this.rings.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, ring.radius, ring.radius * 0.35, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 210, 255, ${ring.alpha})`;
      ctx.lineWidth = 3;
      ctx.shadowColor = '#00d2ff';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.restore();
    }

    // Draw particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      if (p.type === 'speedline') {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + (p.vx > 0 ? -p.length : p.length), p.y);
        ctx.strokeStyle = `rgba(0, 210, 255, ${p.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (p.type === 'spark') {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

window.particleEngine = new ParticleEngine();
