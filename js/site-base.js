/**
 * GitHub Pages project sites are served from /floor-doctor-test/ but the URL
 * often has no trailing slash, so relative links like projects.html resolve to
 * github.io/projects.html (404). Inject <base> when that path segment is present.
 *
 * IMPORTANT: This file must be inlined in <head> (see snippets/site-base-inline.html).
 * An external <script src="js/site-base.js"> will not load on extensionless index URLs.
 */
(function () {
  var REPO = 'floor-doctor-test';
  var parts = window.location.pathname.split('/').filter(Boolean);
  var repoIndex = parts.indexOf(REPO);
  var basePath = repoIndex !== -1 ? '/' + REPO + '/' : '/';

  window.SITE_BASE = basePath;

  if (repoIndex !== -1) {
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
