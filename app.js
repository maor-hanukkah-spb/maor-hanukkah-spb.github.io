(function () {
  var FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfQl1Sx-SCVOTV7sCC8622KoZP8fOm2HJY2TXEAbn3UubFe4A/formResponse';
  var page = document.querySelector('.mr-page');
  page.classList.remove('js-off');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scroll buttons: real anchors; JS only adds a smooth, iOS-safe scroll
  var target = document.getElementById('register');
  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var y = target.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - 12;
      try { window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } catch (_) { window.scrollTo(0, y); }
      if (history.replaceState) history.replaceState(null, '', '#register');
    });
  });

  // background sparks, drifting pictures, confetti
  var bg = document.getElementById('bg');
  var i, el;
  for (i = 0; i < 28; i++) {
    el = document.createElement('span'); el.className = 'mr-spark';
    var s = 4 + ((i * 7) % 9);
    el.style.cssText = 'left:' + ((i * 37 + 11) % 100) + '%;top:' + ((i * 53 + 7) % 100) + '%;width:' + s + 'px;height:' + s + 'px;animation-delay:' + (((i * 13) % 50) / 10) + 's;animation-duration:' + (2.5 + ((i * 11) % 30) / 10) + 's';
    bg.appendChild(el);
  }
  [['donut',6,4,70,3,0,14],['dreidel',86,9,64,2,2,17],['flame',92,33,54,4,1,12],['candle',3,40,52,5,3,16],['donut',88,58,84,6,4,18],['dreidel',7,72,74,4,1,15],['flame',80,84,60,3,2,13],['candle',14,93,56,2,5,19]].forEach(function (d) {
    var im = document.createElement('img'); im.className = 'mr-drift'; im.alt = ''; im.src = window.IMG[d[0]]; im.loading = 'lazy';
    im.style.cssText = 'left:' + d[1] + '%;top:' + d[2] + '%;width:' + d[3] + 'px;filter:blur(' + d[4] + 'px);animation-delay:-' + (d[5] * 2) + 's;animation-duration:' + d[6] + 's';
    bg.appendChild(im);
  });
  var colors = ['#ffe03d', '#ff3d8b', '#7fa2ff', '#ffffff', '#ffb62e'];
  for (i = 0; i < 16; i++) {
    el = document.createElement('span'); el.className = 'mr-confetti';
    el.style.cssText = 'left:' + ((i * 61 + 5) % 100) + '%;background:' + colors[i % 5] + ';--dx:' + (((i * 29) % 80) - 40) + 'px;animation-duration:' + (9 + (i * 7) % 8) + 's;animation-delay:-' + ((i * 5) % 14) + 's';
    bg.appendChild(el);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-img]'), function (n) { n.src = window.IMG[n.getAttribute('data-img')]; });

  // menorah flame glows
  var flames = [[5,13.3],[16.2,13.6],[26.9,13.2],[37.8,13.0],[50.2,6.8],[62.6,12.9],[73.8,13.4],[84.2,14.0],[95,13.6]];
  var m = document.getElementById('menorah');
  flames.forEach(function (f, k) {
    var g = document.createElement('span'); g.className = 'mr-flame-glow';
    g.style.cssText = 'left:' + f[0] + '%;top:' + f[1] + '%;animation-delay:' + ((k * 0.37) % 1.6) + 's';
    m.appendChild(g);
  });

  // pointer / tilt parallax on the hero
  var stage = document.getElementById('stage');
  if (!reduce) {
    var tx = 0, ty = 0, cx = 0, cy = 0;
    stage.addEventListener('pointermove', function (e) { var r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; });
    stage.addEventListener('pointerleave', function () { tx = 0; ty = 0; });
    window.addEventListener('deviceorientation', function (e) { if (e.gamma == null || e.beta == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 50) / 25)); });
    (function tick() { cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; stage.style.setProperty('--mx', cx.toFixed(3)); stage.style.setProperty('--my', cy.toFixed(3)); requestAnimationFrame(tick); })();
  }

  // reveal on scroll (plain geometry check, no observer needed)
  var rev = Array.prototype.slice.call(document.querySelectorAll('.mr-reveal'));
  function reveal() {
    var h = window.innerHeight || document.documentElement.clientHeight;
    rev = rev.filter(function (r) { if (r.getBoundingClientRect().top < h * 0.92) { r.classList.add('is-in'); return false; } return true; });
  }
  window.addEventListener('scroll', reveal, { passive: true }); window.addEventListener('resize', reveal); window.addEventListener('load', reveal); reveal();

  // sticky CTA on phones until the form is in view
  var sticky = document.getElementById('sticky'), hero = document.querySelector('.mr-cta');
  function upd() {
    var heroGone = hero.getBoundingClientRect().bottom < 0;
    var rt = target.getBoundingClientRect();
    var formIn = rt.top < window.innerHeight * 0.7;
    sticky.classList.toggle('is-on', heroGone && !formIn);
  }
  window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();

  // form
  var form = document.getElementById('form'), method = 'Заберу в центре «Маор» (10:00–17:00)', sending = false;
  var choices = Array.prototype.slice.call(document.querySelectorAll('.mr-choice'));
  choices.forEach(function (b) { b.addEventListener('click', function () { method = b.getAttribute('data-v'); choices.forEach(function (c) { var on = c === b; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    var f = form.elements, miss = document.getElementById('err-missing'), er = document.getElementById('err-send');
    var v = { name: f.name.value.trim(), age: f.age.value.trim(), phone: f.phone.value.trim(), address: f.address.value.trim(), when: f.when.value.replace(/\s+/g,' ').trim() };
    if (!v.name || !v.age || !v.phone || !v.address || !method) { miss.hidden = false; return; }
    miss.hidden = true; er.hidden = true; sending = true;
    var st = document.getElementById('submit-text'); st.textContent = 'Отправляем…'; document.getElementById('submit').disabled = true;
    var body = new URLSearchParams();
    body.set('entry.1578720846', v.name); body.set('entry.481320376', v.age); body.set('entry.1431209122', v.phone);
    body.set('entry.2146874470', v.address); body.set('entry.1411756175', method); body.set('entry.1411756175_sentinel', '');
    body.set('entry.368927847', v.when); body.set('fvv', '1'); body.set('pageHistory', '0');
    fetch(FORM_URL, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
      form.hidden = true; document.getElementById('success').hidden = false;
    }).catch(function () {
      sending = false; er.hidden = false; st.textContent = 'Отправить'; document.getElementById('submit').disabled = false;
    });
  });
})();
