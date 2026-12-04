(function(){
const $=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$('.rv').forEach(e=>io.observe(e));
function measure(){$('[data-hs]').forEach(s=>{const t=s.querySelector('.track');const d=Math.max(0,t.scrollWidth-innerWidth+ (parseFloat(getComputedStyle(t).paddingRight)||0)*0);s.style.setProperty('--dist',d+'px');s.style.height=(innerHeight+d*1.05)+'px'})}
let tk=false;
function upd(){tk=false;const H=innerHeight;
$('[data-pin]').forEach(s=>{const r=s.getBoundingClientRect();const tot=s.offsetHeight-H;const p=Math.min(1,Math.max(0,-r.top/tot));s.style.setProperty('--p',p.toFixed(4))});
$('[data-hs]').forEach(s=>{const r=s.getBoundingClientRect();const tot=s.offsetHeight-H;const p=Math.min(1,Math.max(0,-r.top/tot));s.style.setProperty('--p',p.toFixed(4))});
if(!rm)$('[data-par]').forEach(e=>{const r=e.getBoundingClientRect();const c=(r.top+r.height/2-H/2)/H;e.style.setProperty('--py',(c*parseFloat(e.dataset.par)*100).toFixed(1)+'px')});
const sp=document.getElementById('sp');if(sp){const m=document.documentElement.scrollHeight-H;sp.style.transform='scaleX('+(m>0?scrollY/m:0)+')'}
}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
addEventListener('resize',()=>{measure();upd()});
addEventListener('load',()=>{measure();upd()});measure();upd();
// tilt
$('[data-tilt]').forEach(c=>{c.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg)'});c.addEventListener('pointerleave',()=>c.style.transform='')});
// cookies
const k='ck_'+location.pathname;const b=document.getElementById('ck');
if(b&&!localStorage.getItem(k)){setTimeout(()=>b.classList.add('show'),900)}
$('#ck button').forEach(x=>x.addEventListener('click',()=>{localStorage.setItem(k,x.dataset.v);b.classList.remove('show')}));
$('[data-pv]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById('pv').classList.add('show')}));
$('#pv .x').forEach(a=>a.addEventListener('click',()=>document.getElementById('pv').classList.remove('show')));
})();
