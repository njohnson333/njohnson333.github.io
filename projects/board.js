const board=document.querySelector('.board');
const title=document.querySelector('.readout strong');
const copy=document.querySelector('.readout p');
const blocks=[
 [24,17,'Voltage comparator','The FM signal enters on the left. The comparator switches when the signal crosses a threshold, turning its cycles into digital edges for the phase comparator.'],
 [40,21,'Phase comparator','This stage compares the incoming signal with feedback from the frequency divider. Its output changes with the phase difference between them.'],
 [63,27,'Loop filter','The filter smooths the phase comparator output into a control voltage. Its response affects how quickly the loop can follow changes in the FM signal.'],
 [57,66,'Voltage-controlled oscillator (VCO)','The oscillator changes frequency in response to the control voltage. The square of exposed pads marks the VCO footprint in this illustration.'],
 [30,68,'Frequency divider','The divider sends a lower-frequency version of the oscillator signal back to the phase comparator. The six header pairs let the user select a frequency range.'],
 [83,29,'Source follower','The source follower buffers the recovered audio signal so the output load has less effect on the rest of the circuit.'],
 [77,68,'Manual tuning','The blue adjustment screw sets the tuning voltage, letting the operator adjust the oscillator’s operating point.'],
 [19,39,'Power supply','This section converts the 5 V input into a regulated supply for the circuit. The inductor and capacitors help smooth switching ripple.']
];
blocks.forEach(([x,y,label,description],index)=>{
 const button=document.createElement('button');
 button.style.left=x+'%';button.style.top=y+'%';
 button.setAttribute('aria-label',label);
 button.setAttribute('aria-pressed','false');
 function select(){
  for(const b of board.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b===button));
  title.textContent=label;copy.textContent=description;
 }
 for(const type of ['pointerenter','click','focus'])button.addEventListener(type,select);
 board.append(button);
 if(index===0)select();
});
const gallery=document.querySelector('dialog');
const photos=[...document.querySelectorAll('.photos a')];
const large=gallery.querySelector('img');
let current=0;
function showPhoto(i){
 current=(i+photos.length)%photos.length;
 const photo=photos[current];
 large.parentElement.classList.toggle('corrected',current>=2);
 large.style.transform='';
 if(current>=2) correct(large,frames[current]);
 large.src=photo.href;
 large.alt=photo.querySelector('img').alt;
 gallery.querySelector('strong').textContent=photo.firstElementChild.nextSibling.textContent.trim();
}
photos.forEach((link,i)=>link.addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey)return;
 event.preventDefault();
 showPhoto(i);
 gallery.showModal();alignBoards();
}));
const [previous,next,dismiss]=gallery.querySelectorAll('button');
previous.onclick=()=>showPhoto(current-1);
next.onclick=()=>showPhoto(current+1);
dismiss.onclick=()=>gallery.close();
gallery.onkeydown=e=>{
 if(e.key==='ArrowLeft')previous.click();
 if(e.key==='ArrowRight')next.click();
};
gallery.onclick=e=>{if(e.target===gallery)gallery.close()};

// Perspective correction in units of image width. Keep original assets intact.
const frames=[[0.98306881,0.12918789,-0.04346883,-0.10438091,1.13079541,0.01481251,-0.05686172,0.07896978],null,[1.05054345,-0.0028861,-0.04596551,-0.01174865,1.05520638,-0.05084888,-0.02330832,-0.01923481]];
function correct(el,[a,b,c,d,e,f,g,h]){
 const w=el.offsetWidth;
 if(w)el.style.transform='matrix3d('+[a,d,0,g/w,b,e,0,h/w,0,0,1,0,c*w,f*w,0,1].join(',')+')';
}
function alignBoards(){
 correct(board,frames[0]);
 correct(photos[2].querySelector('img'),frames[2]);
 if(gallery.open&&teamIndex===null&&current>=2)correct(large,frames[current]);
}
const observer=new ResizeObserver(alignBoards);
[board,large,photos[2]].forEach(el=>observer.observe(el));
alignBoards();
let team=[];
const boardLabel=gallery.getAttribute('aria-label');
let teamIndex=null;
function teamPhoto(i){
 teamIndex=(i+team.length)%team.length;
 const link=team[teamIndex];
 gallery.setAttribute("aria-label",link.closest("#pll")?"Simulation figures":"TouchMap photos");previous.disabled=next.disabled=team.length===1;
 large.parentElement.classList.remove('corrected');
 large.style.transform='';
 large.src=link.href;
 large.alt=link.querySelector('img').alt;
 gallery.querySelector('strong').textContent=(link.getAttribute("aria-label")?.replace(/^Enlarge /,"")||large.alt)+' · '+(teamIndex+1)+' / '+team.length;
}
document.querySelectorAll(".team a,.figs a,.viam").forEach(item=>{const link=item.closest("a");link.onclick=e=>{
 team=[...link.parentElement.querySelectorAll(":scope > a")].filter(a=>a.querySelector("img"));const i=team.indexOf(link);
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();teamPhoto(i);gallery.showModal();};
});
gallery.onclose=()=>{previous.disabled=next.disabled=false;teamIndex=null;gallery.setAttribute('aria-label',boardLabel)};
previous.onclick=()=>teamIndex===null?showPhoto(current-1):teamPhoto(teamIndex-1);
next.onclick=()=>teamIndex===null?showPhoto(current+1):teamPhoto(teamIndex+1);
