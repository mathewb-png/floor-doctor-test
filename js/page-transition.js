(function() {
  var loader = document.querySelector('.page-loader');
  if (!loader) return;

  function isInternalLink(link) {
    var href = link.getAttribute('href');
    if (!href) return false;
    if (link.target === '_blank') return false;
    if (href.startsWith('#')) return false;
    if (href.startsWith('mailto:')) return false;
    if (href.startsWith('tel:')) return false;
    if (href.startsWith('http') && !href.includes(window.location.hostname)) return false;
    return true;
  }

  document.addEventListener('click', function(e) {
    var link = e.target.closest('a');
    if (!link) return;
    if (!isInternalLink(link)) return;

    e.preventDefault();
    loader.classList.add('page-loader--active');

    setTimeout(function() {
      var href = link.getAttribute('href');
      var resolver = document.createElement('a');
      resolver.href = href;
      window.location.href = resolver.href;
    }, 800);
  });
})();
