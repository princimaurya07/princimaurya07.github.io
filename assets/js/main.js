(function () {
  // Open-to-work banner, controlled by assets/js/config.js
  var banner = document.getElementById('otw-banner');
  if (banner && window.SITE && window.SITE.openToWork) banner.hidden = false;

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav-links');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
