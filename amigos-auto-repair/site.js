(function () {
  var b = document.getElementById('menuBtn'), m = document.getElementById('mnav');
  if (b && m) {
    b.addEventListener('click', function () {
      var o = m.classList.toggle('open');
      b.setAttribute('aria-expanded', o ? 'true' : 'false');
      b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    });
  }
  document.querySelectorAll('.dd > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = btn.parentNode, o = p.classList.toggle('open');
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.dd.open').forEach(function (d) {
      if (!d.contains(e.target)) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); }
    });
  });
  document.querySelectorAll('form.pv').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = f.querySelector('.done');
      d.style.display = 'block';
      d.scrollIntoView({ block: 'nearest' });
    });
  });
  var fi = document.getElementById('photos'), th = document.getElementById('thumbs');
  if (fi && th) {
    fi.addEventListener('change', function () {
      th.innerHTML = '';
      [].slice.call(fi.files, 0, 6).forEach(function (file) {
        if (!/^image\//.test(file.type)) return;
        var im = document.createElement('img');
        im.alt = 'Selected photo';
        im.src = URL.createObjectURL(file);
        th.appendChild(im);
      });
    });
  }
  var lb = document.getElementById('lb');
  if (!lb) return;
  var items = [].slice.call(document.querySelectorAll('#gal button')), im = lb.querySelector('img'), cap = lb.querySelector('p'), cur = 0, last = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var t = items[cur].querySelector('img');
    im.src = t.getAttribute('src'); im.alt = t.alt; cap.textContent = t.alt;
  }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); }
  items.forEach(function (it, i) {
    it.addEventListener('click', function () { last = it; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); });
  });
  lb.querySelector('.x').addEventListener('click', close);
  lb.querySelector('.pv').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.nx').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
