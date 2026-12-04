(function () {
  var b = document.querySelector('.burger'), m = document.querySelector('.menu');
  if (b && m) b.addEventListener('click', function () {
    var open = m.classList.toggle('open');
    if (open) { var t = document.querySelector('.hdr').getBoundingClientRect().bottom; m.style.top = t + 'px'; m.style.maxHeight = (window.innerHeight - t) + 'px'; }
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('in'); });
  var f = document.getElementById('photos'), t = document.getElementById('thumbs');
  if (f && t) f.addEventListener('change', function () {
    t.innerHTML = '';
    Array.prototype.slice.call(f.files, 0, 8).forEach(function (file) {
      if (!/^image\//.test(file.type)) return;
      var i = document.createElement('img'); i.alt = ''; i.src = URL.createObjectURL(file); t.appendChild(i);
    });
  });
  var q = document.querySelector('form.qf');
  if (q) q.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = q.querySelector('.ok'); ok.classList.add('show');
    ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  var sel = document.getElementById('service'), want = new URLSearchParams(location.search).get('s');
  if (sel && want) for (var k = 0; k < sel.options.length; k++) if (sel.options[k].value === want) sel.selectedIndex = k;
})();
