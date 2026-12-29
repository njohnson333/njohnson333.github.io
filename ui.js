const root=document.documentElement,mode=document.querySelector('#mode');
function theme(dark){
 root.classList.toggle('dark',dark);
 mode.setAttribute('aria-label',dark?'Use light theme':'Use dark theme');
}
theme(localStorage.getItem('nj-theme')==='dark');
mode.onclick=()=>{theme(!root.classList.contains('dark'));localStorage.setItem('nj-theme',root.classList.contains('dark')?'dark':'light')};
const chipView=document.querySelector('.chip-view');
if(chipView){
 const lens=chipView.querySelector('span');
 function inspect(e){
  const r=chipView.getBoundingClientRect(), z=2.3;
  const x=e?.clientX ? e.clientX-r.left : r.width*.418;
  const y=e?.clientY ? e.clientY-r.top : r.height*.48;
  const left=Math.min(Math.max(x,r.width*.18),r.width*.82);
  const top=Math.min(Math.max(y,r.height*.16),r.height*.84);
  lens.style.left=left+'px';lens.style.top=top+'px';
  lens.style.backgroundSize=r.width*z+'px auto';
  lens.style.backgroundPosition=(lens.clientWidth/2-x*z)+'px '+(lens.clientHeight/2-y*z)+'px';
 }
 const active=()=>chipView.getAttribute('aria-pressed')==='true';
 function toggle(on,e){
  chipView.setAttribute('aria-pressed',String(on));
  chipView.title=on?'Click to close magnifier':'RF chip illustration · Click to magnify';
  if(on)inspect(e);
 }
 chipView.onclick=e=>toggle(!active(),e);
 chipView.onpointermove=e=>{if(active())inspect(e)};
 window.addEventListener('resize',()=>{if(active())inspect()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
}
