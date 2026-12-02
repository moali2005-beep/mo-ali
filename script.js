// duplicate marquee content for a seamless loop
document.querySelectorAll('[data-loop]').forEach(t=>{t.innerHTML+=t.innerHTML});
// theme toggle
document.getElementById('mode').onclick=()=>{
  const r=document.documentElement;
  const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=dark?'light':'dark';
};
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// 3D tilt on pointer
document.querySelectorAll('[data-tilt]').forEach(el=>{
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.03)`;
  });
  ['pointerleave','pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>{el.style.transform=''}));
});
// hero portrait follows pointer
const hp=document.querySelector('[data-parallax]');
if(hp)addEventListener('pointermove',e=>{
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  hp.style.transform=`rotateY(${x*14}deg) rotateX(${-y*8}deg)`;
});
