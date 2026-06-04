/**
 * Footer particle wave — adapted from https://codepen.io/Viettu/pen/qeVVYv
 * Patriotic red / white / blue palette, slower motion for footer use.
 */
(function () {
  function randomNormal(options) {
    options = Object.assign({ mean: 0, dev: 1, pool: [] }, options);
    if (Array.isArray(options.pool) && options.pool.length > 0) {
      var attempts = 0;
      do {
        var idx = Math.round(randomNormal({ mean: options.mean, dev: options.dev }));
        if (idx < options.pool.length && idx >= 0) return options.pool[idx];
        attempts++;
      } while (attempts < 100);
    }
    var u = 0;
    var v = 0;
    var s = 0;
    do {
      u = Math.random() * 2 - 1;
      v = Math.random() * 2 - 1;
      s = u * u + v * v;
    } while (s >= 1);
    var mul = Math.sqrt((-2 * Math.log(s)) / s);
    return options.dev * u * mul + options.mean;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  var NUM_PARTICLES = 400;
  var PARTICLE_SIZE = 0.45;
  var SPEED = 45000;
  var CANVAS_ID = "footer-particle-canvas";

  var PATRIOTIC = [
    { r: 196, g: 30, b: 58 },
    { r: 255, g: 255, b: 255 },
    { r: 30, g: 58, b: 138 },
  ];

  var particles = [];
  var rafId = null;

  function rand(low, high) {
    return Math.random() * (high - low) + low;
  }

  function createParticle() {
    var base = PATRIOTIC[Math.floor(Math.random() * PATRIOTIC.length)];
    var colour = {
      r: clamp(Math.round(randomNormal({ mean: base.r, dev: 12 })), 0, 255),
      g: clamp(Math.round(randomNormal({ mean: base.g, dev: 12 })), 0, 255),
      b: clamp(Math.round(randomNormal({ mean: base.b, dev: 12 })), 0, 255),
      a: rand(0.35, 0.9),
    };
    return {
      x: -2,
      y: -2,
      diameter: Math.max(0, randomNormal({ mean: PARTICLE_SIZE, dev: PARTICLE_SIZE / 2 })),
      duration: randomNormal({ mean: SPEED, dev: SPEED * 0.1 }),
      amplitude: randomNormal({ mean: 14, dev: 2 }),
      offsetY: randomNormal({ mean: 0, dev: 10 }),
      arc: Math.PI * 2,
      startTime: performance.now() - rand(0, SPEED),
      colour: "rgba(" + colour.r + ", " + colour.g + ", " + colour.b + ", " + colour.a + ")",
    };
  }

  function moveParticle(particle, time) {
    var progress = ((time - particle.startTime) % particle.duration) / particle.duration;
    return Object.assign({}, particle, {
      x: progress,
      y: Math.sin(progress * particle.arc) * particle.amplitude + particle.offsetY,
    });
  }

  function drawParticle(particle, canvas, ctx) {
    var vh = canvas.height / 100;
    ctx.fillStyle = particle.colour;
    ctx.beginPath();
    ctx.ellipse(
      particle.x * canvas.width,
      particle.y * vh + canvas.height / 2,
      particle.diameter * vh,
      particle.diameter * vh,
      0,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }

  function draw(time, canvas, ctx) {
    particles.forEach(function (particle, index) {
      particles[index] = moveParticle(particle, time);
    });
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (particle) {
      drawParticle(particle, canvas, ctx);
    });
    rafId = requestAnimationFrame(function (t) {
      draw(t, canvas, ctx);
    });
  }

  function resizeCanvas(canvas) {
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(canvas.offsetWidth * ratio);
    canvas.height = Math.floor(canvas.offsetHeight * ratio);
  }

  function startAnimation(canvas) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    resizeCanvas(canvas);
    particles = [];
    for (var i = 0; i < NUM_PARTICLES; i++) {
      particles.push(createParticle());
    }

    window.addEventListener("resize", function () {
      resizeCanvas(canvas);
    });

    rafId = requestAnimationFrame(function (time) {
      draw(time, canvas, ctx);
    });
  }

  function init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var canvas = document.getElementById(CANVAS_ID);
    if (!canvas) return;

    startAnimation(canvas);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
