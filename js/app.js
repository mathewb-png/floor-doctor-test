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
      playableVideos.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'hero-progress-dot';
        dot.innerHTML = '<div class="fill"></div>';
        dot.addEventListener('click', () => switchVideo(i));
        progressContainer.appendChild(dot);
      });
    }

    function switchVideo(index) {
      clearTimeout(videoTimer);
      if (playableVideos.length === 0) return;

      playableVideos[currentVideo].classList.remove('active');
      playableVideos[currentVideo].pause();

      const dots = progressContainer.querySelectorAll('.hero-progress-dot');
      if (dots[currentVideo]) dots[currentVideo].classList.remove('active');

      currentVideo = index % playableVideos.length;
      const vid = playableVideos[currentVideo];
      vid.currentTime = 0;
      vid.playbackRate = 2.0;
      vid.classList.add('active');
      vid.play().catch(() => nextVideo());

      if (dots[currentVideo]) dots[currentVideo].classList.add('active');
      videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
    }

    function nextVideo() {
      switchVideo((currentVideo + 1) % playableVideos.length);
    }

    function initHeroVideos() {
      let loadChecks = 0;
      const totalVideos = allVideos.length;

      allVideos.forEach((vid, i) => {
        vid.classList.remove('active');

        const checkReady = () => {
          loadChecks++;
          if (loadChecks === totalVideos) startCarousel();
        };

        vid.addEventListener('canplay', () => {
          if (!playableVideos.includes(vid)) playableVideos.push(vid);
          checkReady();
        }, { once: true });

        vid.addEventListener('error', () => {
          checkReady();
        }, { once: true });

        vid.load();
      });

      setTimeout(() => {
        if (playableVideos.length === 0) {
          playableVideos = allVideos.filter(v => v.readyState >= 1);
          if (playableVideos.length === 0) playableVideos = [allVideos[0]];
        }
        startCarousel();
      }, 3000);
    }

    function startCarousel() {
      if (playableVideos.length === 0) {
        playableVideos = [allVideos[0]];
      }
      buildProgress();
      const firstVid = playableVideos[0];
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

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + '+';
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
