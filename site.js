/* Bill Gerard Coaching — shared behavior */
(function () {
  /* sticky header shadow */
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu toggle */
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && !e.target.nextElementSibling) {
        menu.classList.remove('open');
      }
    });
  }

  /* scroll reveal */
  var els = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) {
      /* paint anything already on-screen immediately, observe the rest */
      if (el.getBoundingClientRect().top < vh * 0.92) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
