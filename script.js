const header=document.querySelector('[data-header]');
const menuToggle=document.querySelector('[data-menu-toggle]');
const nav=document.querySelector('[data-nav]');

const setHeader=()=>header?.classList.toggle('scrolled',window.scrollY>18);
setHeader();
window.addEventListener('scroll',setHeader,{passive:true});

menuToggle?.addEventListener('click',()=>{
  const open=menuToggle.getAttribute('aria-expanded')==='true';
  menuToggle.setAttribute('aria-expanded',String(!open));
  nav?.classList.toggle('open',!open);
  document.body.classList.toggle('menu-open',!open);
});

nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menuToggle?.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

const tabs=[...document.querySelectorAll('[data-tab]')];
const panels=[...document.querySelectorAll('[data-panel]')];

function selectTab(tab){
  const id=tab.dataset.tab;
  tabs.forEach(item=>{const selected=item===tab;item.classList.toggle('active',selected);item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1});
  panels.forEach(panel=>{const selected=panel.dataset.panel===id;panel.classList.toggle('active',selected);panel.hidden=!selected});
}

tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>selectTab(tab));
  tab.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    let next=index;
    if(event.key==='ArrowRight')next=(index+1)%tabs.length;
    if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=tabs.length-1;
    tabs[next].focus();selectTab(tabs[next]);
  });
});

document.querySelectorAll('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());

const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=document.querySelectorAll('.reveal');
if(reduced||!('IntersectionObserver'in window)){reveals.forEach(item=>item.classList.add('visible'))}else{
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
  reveals.forEach(item=>revealObserver.observe(item));
}

const counters=document.querySelectorAll('[data-count]');
function animateCounter(node){
  const target=Number(node.dataset.count);const prefix=node.dataset.prefix||'';const suffix=node.dataset.suffix||'';const duration=1100;const start=performance.now();
  const tick=now=>{const progress=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-progress,3);const value=Math.round(target*eased);node.textContent=prefix+(node.dataset.format==='compact'&&value>=1000?`${Math.round(value/1000)}K`:value.toLocaleString())+suffix;if(progress<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
if(reduced||!('IntersectionObserver'in window)){counters.forEach(animateCounter)}else{
  const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){animateCounter(entry.target);countObserver.unobserve(entry.target)}}),{threshold:.65});
  counters.forEach(item=>countObserver.observe(item));
}
