
{
const hdr=document.querySelector('.hdr');
const onScroll=()=>{hdr.classList.toggle('solid',scrollY>40);};
addEventListener('scroll',onScroll,{passive:true});onScroll();
const b=document.querySelector('.burger'),nav=document.querySelector('.nav');
b&&b.addEventListener('click',()=>{const o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const hero=document.querySelector('.hero');
if(hero){
  const slides=[...hero.querySelectorAll('.slide')],dots=[...hero.querySelectorAll('.dots button')],cap=hero.querySelector('.caption');
  let i=0,t;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===i));dots.forEach((d,k)=>d.setAttribute('aria-current',k===i));if(cap)cap.textContent=slides[i].dataset.cap;clearTimeout(t);if(!reduce)t=setTimeout(()=>go(i+1),6500)};
  dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));go(0);
  const st=hero.querySelector('.slides');
  if(!reduce&&matchMedia('(pointer:fine)').matches){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;st.style.setProperty('--ry',(x*5).toFixed(2)+'deg');st.style.setProperty('--rx',(-y*4).toFixed(2)+'deg')});hero.addEventListener('pointerleave',()=>{st.style.setProperty('--ry','0deg');st.style.setProperty('--rx','0deg')})}
  if(!reduce)addEventListener('scroll',()=>{const y=Math.min(scrollY,innerHeight);slides.forEach(s=>s.querySelector('img').style.setProperty('--py',(y*.25)+'px'))},{passive:true});
}
const lb=document.querySelector('.lb');
if(lb){const im=lb.querySelector('img');document.querySelectorAll('.gal button').forEach(btn=>btn.addEventListener('click',()=>{im.src=btn.dataset.full;im.alt=btn.querySelector('img').alt;lb.classList.add('open');lb.querySelector('button').focus()}));const close=()=>lb.classList.remove('open');lb.addEventListener('click',e=>{if(e.target!==im)close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
const tr=document.querySelector('.hours tr[data-d="'+new Date().getDay()+'"]');tr&&tr.classList.add('today');
const f=document.querySelector('form[name=quote]');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();const ok=f.parentElement.querySelector('.okmsg');try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;f.style.display='none';ok.textContent="Thanks! Jason will call you back during shop hours. Need it sooner? Call (209) 753-8312.";ok.style.display='block'}catch{ok.textContent="That didn't send. Please call us at (209) 753-8312.";ok.style.display='block'}});
document.querySelectorAll('[data-y]').forEach(el=>el.textContent=new Date().getFullYear());
}
