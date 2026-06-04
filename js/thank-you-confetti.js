/**
 * Thank-you confetti — adapted from https://codepen.io/coopergoeke/pen/wvaYMbJ
 * Subtle burst on page load; red, white, and blue palette.
 */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.getElementById('thankYouConfetti');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const confettiCount = 14;
  const sequinCount = 8;
  const gravityConfetti = 0.14;
  const gravitySequins = 0.26;
  const dragConfetti = 0.04;
  const dragSequins = 0.015;
  const terminalVelocity = 2;

  const colors = [
    { front: '#c41e3a', back: '#8b1525' },
    { front: '#f5f5f5', back: '#c8c8c8' },
    { front: '#3b82f6', back: '#1d4ed8' },
    { front: '#e63946', back: '#9d1730' },
    { front: '#ffffff', back: '#e8e8e8' },
    { front: '#60a5fa', back: '#2563eb' },
  ];

  let confetti = [];
  let sequins = [];
  let animationId = null;

  function randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  function initConfettoVelocity(xRange, yRange) {
    const x = randomRange(xRange[0], xRange[1]);
    const range = yRange[1] - yRange[0] + 1;
    let y = yRange[1] - Math.abs(randomRange(0, range) + randomRange(0, range) - range);
    if (y >= yRange[1] - 1) {
      y += Math.random() < 0.2 ? randomRange(0.5, 1.5) : 0;
    }
    return { x, y: -y };
  }

  function burstOrigin() {
    return {
      xMin: canvas.width * 0.32,
      xMax: canvas.width * 0.68,
      yMin: canvas.height * 0.22,
      yMax: canvas.height * 0.38,
    };
  }

  function Confetto() {
    const origin = burstOrigin();
    this.randomModifier = randomRange(0, 99);
    this.color = colors[Math.floor(randomRange(0, colors.length))];
    this.dimensions = {
      x: randomRange(4, 7),
      y: randomRange(6, 11),
    };
    this.position = {
      x: randomRange(origin.xMin, origin.xMax),
      y: randomRange(origin.yMin, origin.yMax),
    };
    this.rotation = randomRange(0, 2 * Math.PI);
    this.scale = { x: 1, y: 1 };
    this.velocity = initConfettoVelocity([-4, 4], [2.5, 5.5]);
  }

  Confetto.prototype.update = function () {
    this.velocity.x -= this.velocity.x * dragConfetti;
    this.velocity.y = Math.min(this.velocity.y + gravityConfetti, terminalVelocity);
    this.velocity.x += Math.random() > 0.5 ? Math.random() * 0.4 : -Math.random() * 0.4;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
    this.scale.y = Math.cos((this.position.y + this.randomModifier) * 0.06);
  };

  function Sequin() {
    const origin = burstOrigin();
    this.color = colors[Math.floor(randomRange(0, colors.length))].back;
    this.radius = randomRange(0.8, 1.6);
    this.position = {
      x: randomRange(origin.xMin, origin.xMax),
      y: randomRange(origin.yMin, origin.yMax),
    };
    this.velocity = {
      x: randomRange(-3, 3),
      y: randomRange(-3.5, -6),
    };
  }

  Sequin.prototype.update = function () {
    this.velocity.x -= this.velocity.x * dragSequins;
    this.velocity.y += gravitySequins;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
  };

  function initBurst() {
    confetti = [];
    sequins = [];
    for (let i = 0; i < confettiCount; i++) confetti.push(new Confetto());
    for (let i = 0; i < sequinCount; i++) sequins.push(new Sequin());
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach((confetto) => {
      const width = confetto.dimensions.x * confetto.scale.x;
      const height = confetto.dimensions.y * confetto.scale.y;
      ctx.translate(confetto.position.x, confetto.position.y);
      ctx.rotate(confetto.rotation);
      confetto.update();
      ctx.fillStyle = confetto.scale.y > 0 ? confetto.color.front : confetto.color.back;
      ctx.fillRect(-width / 2, -height / 2, width, height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    });

    sequins.forEach((sequin) => {
      ctx.translate(sequin.position.x, sequin.position.y);
      sequin.update();
      ctx.fillStyle = sequin.color;
      ctx.beginPath();
      ctx.arc(0, 0, sequin.radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    });

    confetti = confetti.filter((c) => c.position.y < canvas.height + 20);
    sequins = sequins.filter((s) => s.position.y < canvas.height + 20);

    if (confetti.length === 0 && sequins.length === 0) {
      animationId = null;
      return;
    }

    animationId = window.requestAnimationFrame(render);
  }

  function start() {
    resizeCanvas();
    initBurst();
    if (!animationId) render();
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('load', () => {
    window.setTimeout(start, 400);
  });
})();
