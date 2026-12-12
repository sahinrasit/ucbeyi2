/* Uç Beyi 2 tanıtım sitesi (SITE2): katmanlı açılış parallax'ı (kaydırma + imleç), kaydırınca belirme, görsel parallax'ı, zaman çizgisi
   dolgusu, yaz/kış karşılaştırması, kahraman şeridi düğmeleri, büyük görüntü, açılış kıvılcımları.
   Harici kütüphane yok; JS kapalıyken sayfa eksiksiz okunur (gizleme yalnız html.js varken). Ağ isteği, çerez, depolama yok. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var hareketYok = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var imlecVar = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Üst şerit: kaydırınca dolu zemin
  var head = document.querySelector('.head');
  function serit() { if (head) head.classList.toggle('dolu', window.scrollY > 40); }
  serit();

  // Kaydırınca belirme
  var belirler = [].slice.call(document.querySelectorAll('.belir, .durak'));
  if ('IntersectionObserver' in window && !hareketYok) {
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { g.target.classList.add('gorundu'); io.unobserve(g.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    belirler.forEach(function (el) { io.observe(el); });
  } else {
    belirler.forEach(function (el) { el.classList.add('gorundu'); });
  }

  // Açılış katmanları: data-derinlik (0 yakın … 1 uzak). Kaydırınca uzak katman yavaş akar; imleçle hafif kayar.
  var acilis = document.querySelector('.acilis');
  var katmanlar = [].slice.call(document.querySelectorAll('.acilis [data-derinlik]'));
  var mx = 0, my = 0, hx = 0, hy = 0;
  if (acilis && imlecVar && !hareketYok) {
    acilis.addEventListener('pointermove', function (e) {
      hx = (e.clientX / window.innerWidth - 0.5) * 2;
      hy = (e.clientY / window.innerHeight - 0.5) * 2;
      istek();
    }, { passive: true });
  }

  // Parallax ve zaman çizgisi dolgusu (tek rAF döngüsü)
  var px = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var cizgi = document.querySelector('.cizgi');
  var dolu = document.querySelector('.cizgi-dolu');
  var bekliyor = false;
  function kare() {
    bekliyor = false;
    var vh = window.innerHeight, y = window.scrollY;
    if (!hareketYok) {
      if (acilis && y < vh * 1.3) {
        mx += (hx - mx) * 0.12; my += (hy - my) * 0.12;
        for (var j = 0; j < katmanlar.length; j++) {
          var d = parseFloat(katmanlar[j].getAttribute('data-derinlik')) || 0;
          var yakin = 1 - d;
          katmanlar[j].style.transform = 'translate3d(' + (-mx * (6 + yakin * 22)).toFixed(1) + 'px,' + (y * (0.12 + d * 0.33) - my * (4 + yakin * 10)).toFixed(1) + 'px,0)';
        }
        if (Math.abs(hx - mx) > 0.002 || Math.abs(hy - my) > 0.002) istek();
      }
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
  function istek() { if (!bekliyor) { bekliyor = true; window.requestAnimationFrame(kare); } }
  window.addEventListener('scroll', function () { serit(); istek(); }, { passive: true });
  window.addEventListener('resize', istek);
  kare();

  // Açılış kıvılcımları
  var kv = document.querySelector('.kivilcim');
  if (kv && !hareketYok) {
    var adet = window.innerWidth < 700 ? 14 : 28;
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

  // Yaz / kış karşılaştırması (görünmez range girdisi: klavye ve ekran okuyucu da kullanır)
  [].slice.call(document.querySelectorAll('.mevsim')).forEach(function (m) {
    var girdi = m.querySelector('input');
    if (!girdi) return;
    function uygula() { m.style.setProperty('--kes', girdi.value + '%'); }
    girdi.addEventListener('input', uygula);
    uygula();
  });

  // Kahraman şeridi: önceki / sonraki
  var serit2 = document.querySelector('.kahramanlar');
  [].slice.call(document.querySelectorAll('[data-kaydir]')).forEach(function (b) {
    b.addEventListener('click', function () {
      if (!serit2) return;
      var adim = Math.max(200, serit2.clientWidth * 0.8) * (b.getAttribute('data-kaydir') === '-1' ? -1 : 1);
      serit2.scrollBy({ left: adim, behavior: hareketYok ? 'auto' : 'smooth' });
    });
  });

  // Menü: bağlantıya dokununca kapansın
  var menu = document.querySelector('.menu');
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.removeAttribute('open'); });

  // Büyük görüntü
  var lb = document.querySelector('.lb');
  var linkler = [].slice.call(document.querySelectorAll('.galeri a'));
  if (lb && linkler.length && typeof lb.showModal === 'function') {
    var img = lb.querySelector('img'), yazi = lb.querySelector('figcaption'), sira = 0, x0 = null;
    var goster = function (n) {
      sira = (n + linkler.length) % linkler.length;
      var a = linkler[sira];
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      yazi.textContent = a.getAttribute('data-baslik') || '';
    };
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
