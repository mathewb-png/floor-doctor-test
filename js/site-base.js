/**
 * Sets document <base> for GitHub Pages (/floor-doctor-test/) and local dev (/)
 * so assets and footer-particle-wave.js load from site root on every page.
 */
(function () {
  var REPO = 'floor-doctor-test';
  var host = window.location.hostname;
  var parts = window.location.pathname.split('/').filter(Boolean);
  var repoIndex = parts.indexOf(REPO);
  var basePath = '/';

  if (host === '127.0.0.1' || host === 'localhost') {
    basePath = '/';
  } else if (repoIndex !== -1) {
    basePath = '/' + REPO + '/';
  }

  window.SITE_BASE = basePath;

  var needsBase =
    host === '127.0.0.1' || host === 'localhost' || repoIndex !== -1;

  if (needsBase) {
    var base = document.createElement('base');
    base.href = basePath;
    document.head.insertBefore(base, document.head.firstChild);
  }

  window.siteNavigate = function (url) {
    var a = document.createElement('a');
    a.href = url;
    window.location.href = a.href;
  };
})();
