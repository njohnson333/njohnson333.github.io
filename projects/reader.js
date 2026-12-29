(()=>{
const reader=document.querySelector('#reader'), page=reader.querySelector('img'), view=reader.querySelector('article');
const [close,prev,next,minus,fit,plus]=reader.querySelectorAll('button');
let id,n,count,zoom;
function size(){
 if(!reader.open)return;
 const w=Math.min(view.clientWidth-12,(view.clientHeight-14)*(id==='poster'?2/3:612/792));
 page.style.width=w*zoom+'px';
}
function go(i){
 n=Math.min(count,Math.max(1,i));
 page.src='/projects/'+id+n+'.webp';
 page.alt=reader.querySelector('strong').textContent+' page '+n;
 reader.querySelector('output').textContent=n+' / '+count;
 prev.disabled=n===1;next.disabled=n===count;
 view.scrollTo(0,0);size();
}
document.querySelectorAll('[data-read]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();id=a.dataset.read;count=id==='report'?19:1;zoom=1;
 reader.querySelector('strong').textContent=id==='report'?'ECE 371 report':'ECE 361 poster';
 reader.querySelector('a').href=a.href;
 reader.showModal();go(1);
});
close.onclick=()=>reader.close();prev.onclick=()=>go(n-1);next.onclick=()=>go(n+1);
minus.onclick=()=>{zoom=Math.max(.5,zoom/1.4);size()};
plus.onclick=()=>{zoom=Math.min(8,zoom*1.4);size()};
fit.onclick=()=>{zoom=1;size()};
reader.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
new ResizeObserver(size).observe(view);
for(const s of document.querySelectorAll('section')){
 const btn=s.querySelector('[aria-controls]'),detail=s.querySelector('.more');
 btn.onclick=()=>{detail.hidden=!detail.hidden;btn.setAttribute('aria-expanded',String(!detail.hidden))};
 s.querySelector('.cover').onclick=()=>{
 if(s.id==='hyperthermia')return s.querySelector('.doc').click();
 if(detail.hidden)btn.click();
 detail.scrollIntoView({block:'start'});
 };
}
})();
