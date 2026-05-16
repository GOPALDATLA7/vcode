// Lightweight canvas particle system for hero background
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function randomBetween(a, b) {
    return a + Math.random() * (b - a);
  }

  function createParticle() {
    return {
      x: randomBetween(0, canvas.width),
      y: randomBetween(0, canvas.height),
      r: randomBetween(1, 2.5),
      dx: randomBetween(-0.3, 0.3),
      dy: randomBetween(-0.4, -0.1),
      alpha: randomBetween(0.1, 0.5),
      dAlpha: randomBetween(0.002, 0.006),
      color: ['#6c63ff', '#ff6584', '#43e97b', '#38b2f5', '#fbbf24'][Math.floor(Math.random() * 5)]
    };
  }

  function init() {
    resize();
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    particles = Array.from({ length: count }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();

      // Move
      p.x += p.dx;
      p.y += p.dy;
      p.alpha += p.dAlpha;

      // Pulse fade
      if (p.alpha > 0.6 || p.alpha < 0.05) p.dAlpha = -p.dAlpha;

      // Reset if out of bounds
      if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
        particles[i] = createParticle();
        particles[i].y = canvas.height + 10;
      }
    });

    // Draw subtle connecting lines between nearby particles
    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animFrame = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { init(); });
  init();
  draw();
})();
