(function(){
 var b=document.getElementById('menuBtn'),n=document.getElementById('nav');
 b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'×':'☰'});
 n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded',false);b.textContent='☰'})});
 var lb=document.getElementById('lb');if(!lb)return;
 var items=[].slice.call(document.querySelectorAll('#gal button')),im=lb.querySelector('img'),cap=lb.querySelector('p'),cur=0,last=null;
 function show(i){cur=(i+items.length)%items.length;var g=items[cur].querySelector('img');im.src=g.src;im.alt=g.alt;cap.textContent=items[cur].querySelector('figcaption').textContent}
 function open(i){last=document.activeElement;show(i);lb.classList.add('on');document.body.style.overflow='hidden';lb.querySelector('.x').focus()}
 function close(){lb.classList.remove('on');document.body.style.overflow='';if(last)last.focus()}
 items.forEach(function(it,i){it.addEventListener('click',function(){open(i)})});
 lb.querySelector('.x').addEventListener('click',close);
 lb.querySelector('.pv').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
 lb.querySelector('.nx').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
})();
