const canvas = document.getElementById('kpop-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const mouse = { x: null, y: null };

// K-Pop Fandom / Stage Neon Palette
const colors = ['#ff2a85', '#b537f2', '#00f0ff', '#ff7ae5', '#ffffff'];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

class LightstickParticle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : height + 20;
    this.size = Math.random() * 3.5 + 1.5;
    this.speedY = Math.random() * 0.8 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = Math.random() * 0.6 + 0.3;
    this.pulseSpeed = Math.random() * 0.03 + 0.01;
    this.pulseOffset = Math.random() * Math.PI * 2;
    this.isStar = Math.random() > 0.75;
  }

  update(time) {
    this.y -= this.speedY;
    this.x += this.speedX + Math.sin(time * 0.001 + this.pulseOffset) * 0.2;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        this.x += (dx / dist) * 1.5;
        this.y += (dy / dist) * 1.5;
      }
    }

    this.currentAlpha = this.alpha + Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.25;
    this.currentAlpha = Math.max(0.1, Math.min(1, this.currentAlpha));

    if (this.y < -20) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.currentAlpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;

    if (this.isStar) {
      const s = this.size * 2.2;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y - s);
      ctx.quadraticCurveTo(this.x, this.y, this.x + s, this.y);
      ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + s);
      ctx.quadraticCurveTo(this.x, this.y, this.x - s, this.y);
      ctx.quadraticCurveTo(this.x, this.y, this.x, this.y - s);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function init() {
  resizeCanvas();
  particles = [];
  const particleCount = Math.min(85, Math.floor((width * height) / 14000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new LightstickParticle());
  }
}

function animate(time) {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((p) => {
    p.update(time);
    p.draw();
  });
  requestAnimationFrame(animate);
}

init();
requestAnimationFrame(animate);