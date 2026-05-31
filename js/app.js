document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // HERO VIDEO CAROUSEL (2x speed)
  // ============================================
  const allVideos = Array.from(document.querySelectorAll('.hero-video'));
  const progressContainer = document.getElementById('heroProgress');
  let playableVideos = [];
  let currentVideo = 0;
  let videoTimer = null;
  const VIDEO_DURATION = 5000;

  if (allVideos.length > 0 && progressContainer) {

    function buildProgress() {
      progressContainer.innerHTML = '';
      allVideos.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'hero-progress-dot';
        dot.innerHTML = '<div class="fill"></div>';
        dot.addEventListener('click', () => {
          if (playableVideos[i]) switchVideo(i);
        });
        progressContainer.appendChild(dot);
      });
    }

    function switchVideo(index) {
      clearTimeout(videoTimer);
      if (playableVideos.length === 0) return;

      var prevIndex = currentVideo;
      if (playableVideos[prevIndex]) {
        playableVideos[prevIndex].classList.remove('active');
        playableVideos[prevIndex].pause();
      }

      const dots = progressContainer.querySelectorAll('.hero-progress-dot');
      dots.forEach(d => d.classList.remove('active'));

      currentVideo = index % allVideos.length;

      if (!playableVideos[currentVideo]) {
        currentVideo = (currentVideo + 1) % allVideos.length;
      }

      const vid = playableVideos[currentVideo] || allVideos[currentVideo];
      vid.currentTime = 0;
      vid.playbackRate = 2.0;
      vid.classList.add('active');
      vid.play().catch(() => nextVideo());

      if (dots[currentVideo]) dots[currentVideo].classList.add('active');
      videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
    }

    function nextVideo() {
      var next = (currentVideo + 1) % allVideos.length;
      switchVideo(next);
    }

    function initHeroVideos() {
      buildProgress();
      allVideos.forEach(vid => vid.classList.remove('active'));

      allVideos.forEach((vid, i) => {
        vid.addEventListener('canplay', function() {
          if (!playableVideos[i]) playableVideos[i] = vid;
        }, { once: true });
      });

      var firstVid = allVideos[0];
      firstVid.addEventListener('canplay', function() {
        playableVideos[0] = firstVid;
        startCarousel();
      }, { once: true });

      firstVid.addEventListener('error', function() {
        playableVideos[0] = firstVid;
        startCarousel();
      }, { once: true });

      firstVid.load();

      allVideos.slice(1).forEach(function(vid, i) {
        setTimeout(function() { vid.load(); }, (i + 1) * 800);
      });

      setTimeout(function() {
        if (playableVideos.length === 0) {
          playableVideos[0] = firstVid;
          startCarousel();
        }
      }, 2000);
    }

    function startCarousel() {
      var firstVid = allVideos[0];
      firstVid.playbackRate = 2.0;
      firstVid.classList.add('active');
      firstVid.play().catch(() => {});
      const dots = progressContainer.querySelectorAll('.hero-progress-dot');
      if (dots[0]) dots[0].classList.add('active');
      videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
    }

    initHeroVideos();
  }

  // ============================================
  // HAMBURGER MENU
  // ============================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('change', () => {
      if (menuToggle.checked) {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.checked = false;
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  const navHeader = document.getElementById('navHeader');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (navHeader) {
      if (current > 80) {
        navHeader.classList.add('scrolled');
      } else {
        navHeader.classList.remove('scrolled');
      }
    }
    lastScroll = current;
  });

  // ============================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // ============================================
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    fadeElements.forEach(el => observer.observe(el));
  }

  // ============================================
  // COUNTER ANIMATION
  // ============================================
  const counters = document.querySelectorAll('[data-count]');

  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const suffix = el.dataset.suffix !== undefined ? el.dataset.suffix : '+';

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ============================================
  // ANIMATED SUBMIT BUTTON (for forms)
  // ============================================
  const submitBtns = document.querySelectorAll('.btn-submit');

  submitBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      if (this.classList.contains('loading')) return;
      e.preventDefault();

      this.classList.add('loading');
      this.classList.remove('ready');

      setTimeout(() => {
        this.classList.add('complete');
        this.classList.remove('loading');
        setTimeout(() => {
          this.classList.add('ready');
          this.classList.remove('complete');
        }, 3000);
      }, 1800);
    });
  });

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
