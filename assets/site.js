/* Uç Beyi 2 tanıtım sitesi: kaydırınca belirme, parallax, zaman çizgisi dolgusu, büyük görüntü (lightbox), açılış kıvılcımları.
   Harici kütüphane yok; JS kapalıyken sayfa eksiksiz okunur (gizleme yalnız html.js varken). */
(function () {
  'use strict';
  var doc = document.documentElement;
  var hareketYok = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Üst şerit: kaydırınca dolu zemin
  var head = document.querySelector('.head');
  function serit() { if (head) head.classList.toggle('dolu', window.scrollY > 40); }
  serit();

  // Kaydırınca belirme
  var belirler = [].slice.call(document.querySelectorAll('.belir, .durak'));
  if ('IntersectionObserver' in window && !hareketYok) {
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { g.target.classList.add('gorundu'); io.unobserve(g.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    belirler.forEach(function (el) { io.observe(el); });
  } else {
    belirler.forEach(function (el) { el.classList.add('gorundu'); });
  }

  // Parallax ve zaman çizgisi dolgusu (tek rAF döngüsü)
  var px = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var cizgi = document.querySelector('.cizgi');
  var dolu = document.querySelector('.cizgi-dolu');
  var bekliyor = false;
  function kare() {
    bekliyor = false;
    var vh = window.innerHeight;
    if (!hareketYok) {
      for (var i = 0; i < px.length; i++) {
        var el = px[i], r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        var hiz = parseFloat(el.getAttribute('data-parallax')) || 0.12;
        var orta = r.top + r.height / 2 - vh / 2;
        el.style.setProperty('--py', (-orta * hiz).toFixed(1) + 'px');
      }
    }
    if (cizgi && dolu) {
      var c = cizgi.getBoundingClientRect();
      var oran = (vh * 0.6 - c.top) / c.height;
      dolu.style.setProperty('--dolu', Math.max(0, Math.min(1, oran)) * 100 + '%');
    }
  }
  function istek() { serit(); if (!bekliyor) { bekliyor = true; window.requestAnimationFrame(kare); } }
  window.addEventListener('scroll', istek, { passive: true });
  window.addEventListener('resize', istek);
  kare();

  // Açılış kıvılcımları
  var kv = document.querySelector('.kivilcim');
  if (kv && !hareketYok) {
    var adet = window.innerWidth < 700 ? 14 : 26;
    for (var k = 0; k < adet; k++) {
      var s = document.createElement('i');
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 16).toFixed(1) + 's';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 160).toFixed(0) + 'px');
      var o = (1.5 + Math.random() * 2.5).toFixed(1) + 'px';
      s.style.width = o; s.style.height = o;
      kv.appendChild(s);
    }
  }

  // Menü: bağlantıya dokununca kapansın
  var menu = document.querySelector('.menu');
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.removeAttribute('open'); });

  // Büyük görüntü
  var lb = document.querySelector('.lb');
  var linkler = [].slice.call(document.querySelectorAll('.galeri a'));
  if (lb && linkler.length && typeof lb.showModal === 'function') {
    var img = lb.querySelector('img'), yazi = lb.querySelector('figcaption'), sira = 0, x0 = null;
    function goster(n) {
      sira = (n + linkler.length) % linkler.length;
      var a = linkler[sira];
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      yazi.textContent = a.getAttribute('data-baslik') || '';
    }
    linkler.forEach(function (a, n) {
      a.addEventListener('click', function (e) { e.preventDefault(); goster(n); lb.showModal(); });
    });
    lb.querySelector('.kapat').addEventListener('click', function () { lb.close(); });
    lb.querySelector('.onceki').addEventListener('click', function () { goster(sira - 1); });
    lb.querySelector('.sonraki').addEventListener('click', function () { goster(sira + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') goster(sira - 1);
      else if (e.key === 'ArrowRight') goster(sira + 1);
    });
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) goster(sira + (dx < 0 ? 1 : -1));
    }, { passive: true });
    lb.addEventListener('close', function () { img.removeAttribute('src'); linkler[sira].focus(); });
  }
  doc.classList.add('hazir');
})();
