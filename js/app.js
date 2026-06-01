document.addEventListener('DOMContentLoaded', () => {

  var isMobile = window.matchMedia('(max-width: 768px)').matches;
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var isSlowConnection = conn && (
    conn.saveData ||
    conn.effectiveType === 'slow-2g' ||
    conn.effectiveType === '2g' ||
    conn.effectiveType === '3g'
  );

  // ============================================
  // HERO VIDEO CAROUSEL (2x speed)
  // ============================================
  const allVideos = Array.from(document.querySelectorAll('.hero-video'));
  const progressContainer = document.getElementById('heroProgress');
  let playableVideos = [];
  let currentVideo = 0;
  let videoTimer = null;
  const VIDEO_DURATION = isSlowConnection ? 6000 : 5000;
  const lazyLoadDelay = isMobile || isSlowConnection ? 2500 : 800;
  const maxLazyVideos = isMobile || isSlowConnection ? 3 : allVideos.length - 1;

  if (allVideos.length > 0 && progressContainer) {

    function buildProgress() {
      progressContainer.innerHTML = '';
      allVideos.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-progress-dot';
        dot.setAttribute('aria-label', 'Show slide ' + (i + 1) + ' of ' + allVideos.length);
        dot.setAttribute('aria-pressed', 'false');
        dot.innerHTML = '<span class="hero-progress-dot__bar" aria-hidden="true"><span class="fill"></span></span>';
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
      dots.forEach(d => {
        d.classList.remove('active');
        d.setAttribute('aria-pressed', 'false');
      });

      currentVideo = index % allVideos.length;

      if (!playableVideos[currentVideo]) {
        var attempts = 0;
        while (!playableVideos[currentVideo] && attempts < allVideos.length) {
          currentVideo = (currentVideo + 1) % allVideos.length;
          attempts++;
        }
      }

      const vid = playableVideos[currentVideo] || allVideos[currentVideo];
      vid.currentTime = 0;
      vid.playbackRate = isSlowConnection ? 1.5 : 2.0;
      vid.classList.add('active');
      vid.play().catch(() => nextVideo());

      if (dots[currentVideo]) {
        dots[currentVideo].classList.add('active');
        dots[currentVideo].setAttribute('aria-pressed', 'true');
      }
      videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
    }

    function nextVideo() {
      var next = (currentVideo + 1) % allVideos.length;
      switchVideo(next);
    }

    function loadLazyVideos() {
      var lazyVideos = allVideos.filter(function(v) { return v.hasAttribute('data-hero-lazy'); });
      lazyVideos.slice(0, maxLazyVideos).forEach(function(vid, i) {
        setTimeout(function() {
          vid.addEventListener('canplay', function() {
            var idx = allVideos.indexOf(vid);
            if (idx >= 0 && !playableVideos[idx]) playableVideos[idx] = vid;
          }, { once: true });
          vid.load();
        }, (i + 1) * lazyLoadDelay);
      });
    }

    function initHeroVideos() {
      buildProgress();
      allVideos.forEach(vid => vid.classList.remove('active'));

      var firstVid = allVideos[0];
      firstVid.addEventListener('canplay', function() {
        playableVideos[0] = firstVid;
        startCarousel();
        loadLazyVideos();
      }, { once: true });

      firstVid.addEventListener('error', function() {
        playableVideos[0] = firstVid;
        startCarousel();
      }, { once: true });

      firstVid.load();

      setTimeout(function() {
        if (!playableVideos[0]) {
          playableVideos[0] = firstVid;
          startCarousel();
          loadLazyVideos();
        }
      }, isSlowConnection ? 3500 : 2000);
    }

    function startCarousel() {
      var firstVid = allVideos[0];
      firstVid.playbackRate = isSlowConnection ? 1.5 : 2.0;
      firstVid.classList.add('active');
      firstVid.play().catch(() => {});
      const dots = progressContainer.querySelectorAll('.hero-progress-dot');
      if (dots[0]) dots[0].classList.add('active');
      videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
    }

    var heroSection = document.getElementById('hero');
    if (heroSection && 'IntersectionObserver' in window) {
      var heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting) {
            allVideos.forEach(function(v) { v.pause(); });
            clearTimeout(videoTimer);
          } else if (playableVideos[currentVideo]) {
            playableVideos[currentVideo].play().catch(function() {});
            videoTimer = setTimeout(nextVideo, VIDEO_DURATION);
          }
        });
      }, { threshold: 0.15 });
      heroObserver.observe(heroSection);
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

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (navHeader) {
      if (current > 80) {
        navHeader.classList.add('scrolled');
      } else {
        navHeader.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  // ============================================
  // MILITARY OFFERS CARD — flag replay on hover
  // ============================================
  const militaryCard = document.getElementById('militaryOffersCard');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playFlagAnimation = null;

  if (militaryCard && !prefersReducedMotion) {
    const flagStripes = militaryCard.querySelectorAll('.flag-stripe-anim');
    const flagStars = militaryCard.querySelectorAll('.flag-star');

    function resetFlagParts() {
      flagStripes.forEach((stripe) => {
        stripe.style.animation = 'none';
        stripe.style.marginTop = '0';
      });
      flagStars.forEach((star) => {
        star.style.animation = 'none';
        star.style.transform = 'rotate(0deg)';
      });
    }

    playFlagAnimation = function () {
      militaryCard.classList.remove('flag-animate');
      resetFlagParts();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          flagStripes.forEach((stripe) => {
            stripe.style.removeProperty('animation');
            stripe.style.removeProperty('margin-top');
          });
          flagStars.forEach((star) => {
            star.style.removeProperty('animation');
            star.style.removeProperty('transform');
          });
          militaryCard.classList.add('flag-animate');
        });
      });
    };

    militaryCard.addEventListener('mouseenter', playFlagAnimation);
    militaryCard.addEventListener('focusin', playFlagAnimation);
  }

  function revealFadeElement(el) {
    if (el.classList.contains('visible')) return;
    el.classList.add('visible');
    if (el === militaryCard && playFlagAnimation) {
      requestAnimationFrame(() => playFlagAnimation());
    }
  }

  function militaryCardInView() {
    if (!militaryCard || militaryCard.classList.contains('visible')) return false;
    const rect = militaryCard.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
    return visiblePx > 0 && visiblePx >= rect.height * 0.12;
  }

  // ============================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // ============================================
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealFadeElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: [0, 0.05, 0.12, 0.2],
      rootMargin: isMobile ? '0px 0px -8% 0px' : '0px 0px -5% 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
  }

  if (militaryCard) {
    if (prefersReducedMotion) {
      militaryCard.classList.add('visible');
    } else {
      const runIfInView = () => {
        if (militaryCardInView()) {
          revealFadeElement(militaryCard);
          window.removeEventListener('scroll', runIfInView);
        }
      };
      runIfInView();
      window.addEventListener('load', runIfInView);
      window.addEventListener('scroll', runIfInView, { passive: true });
      setTimeout(runIfInView, 150);
      setTimeout(runIfInView, 600);
    }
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
    const duration = isMobile ? 1400 : 2000;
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
