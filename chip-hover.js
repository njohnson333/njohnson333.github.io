const root=document.documentElement,mode=document.querySelector('#mode');
function theme(dark){
 root.classList.toggle('dark',dark);
 mode.setAttribute('aria-label',dark?'Use light theme':'Use dark theme');
}
theme(localStorage.getItem('nj-theme')==='dark');
mode.onclick=()=>{theme(!root.classList.contains('dark'));localStorage.setItem('nj-theme',root.classList.contains('dark')?'dark':'light')};
const chipView=document.querySelector('.chip-view');
if(chipView){
 const img=chipView.querySelector('img'), lens=chipView.querySelector('span');
 const bounds=[[762, 776], [750, 786], [739, 798], [728, 808], [717, 820], [669, 869], [657, 882], [654, 886], [629, 908], [617, 920], [615, 923], [593, 944], [582, 955], [578, 959], [558, 978], [545, 990], [541, 995], [522, 1013], [511, 1025], [503, 1032], [503, 1033], [476, 1058], [466, 1068], [465, 1069], [442, 1092], [431, 1103], [429, 1106], [408, 1126], [397, 1137], [393, 1142], [375, 1159], [363, 1171], [356, 1178], [356, 1179], [330, 1204], [320, 1215], [319, 1216], [296, 1238], [285, 1250], [280, 1254], [280, 1254], [251, 1283], [242, 1292], [241, 1293], [217, 1317], [205, 1329], [200, 1333], [200, 1333], [172, 1362], [163, 1371], [162, 1372], [162, 1372], [165, 1369], [164, 1367], [153, 1378], [143, 1390], [133, 1399], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [132, 1400], [141, 1391], [151, 1381], [161, 1370], [169, 1363], [169, 1363], [168, 1364], [165, 1368], [157, 1376], [148, 1384], [147, 1385], [152, 1379], [163, 1367], [180, 1352], [183, 1346], [194, 1321], [212, 1321], [214, 1315], [225, 1304], [243, 1290], [244, 1285], [255, 1274], [275, 1259], [275, 1255], [285, 1244], [306, 1227], [306, 1224], [315, 1214], [338, 1195], [338, 1194], [345, 1184], [370, 1162], [370, 1162], [374, 1153], [385, 1129], [403, 1129], [404, 1123], [415, 1112], [435, 1095], [435, 1093], [445, 1083], [467, 1062], [467, 1062], [474, 1053], [500, 1029], [500, 1029], [504, 1024], [514, 1014], [532, 996], [534, 994], [544, 984], [565, 962], [565, 962], [572, 955], [583, 944], [679, 830], [688, 819], [698, 809], [712, 794], [0, 0], [0, 0]];
 // Reserve one-finger drags for the chip, keeping browser pinch zoom.
 chipView.style.touchAction=CSS.supports('touch-action','pinch-zoom')?'pinch-zoom':'none';
 chipView.style.webkitTouchCallout='none';
 chipView.style.webkitTapHighlightColor='transparent';
 img.style.pointerEvents='none';
 Object.assign(lens.style,{left:'0',top:'0',willChange:'transform'});
 const render=makeCutaway(lens.querySelector('canvas'),img);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let owner=null, rect, dismissed=false, frame=0, sample=null, dirty=false;
 function animate(time){
  frame=0;
  if(!sample)return;
  if(dirty){
   lens.style.transform='translate3d('+sample.left+'px,'+sample.top+'px,0) translate(-50%,-50%)';
   dirty=false;
  }
  render(sample.x,sample.y,reduced.matches?0:time);
  if(!reduced.matches)frame=requestAnimationFrame(animate);
 }
 function hide(block=false){
  dismissed=block;
  if(!sample)return;
  sample=null;
  cancelAnimationFrame(frame);frame=0;
  chipView.setAttribute('aria-pressed','false');
 }
 function show(x,y,r,touch){
  const u=x*1536/r.width,v=y*1024/r.height;
  const row=bounds[Math.floor(v/8)];
  if(!row||u<row[0]||u>=row[1])return hide();
  if(dismissed)return;
  // Sample the finger position but lift the lens so it stays readable.
  const radius=Math.min(r.width*.23,innerWidth*.21);
  const left=Math.max(radius+5-r.left,Math.min(innerWidth-radius-5-r.left,x));
  const top=touch?Math.max(radius+5-r.top,y-radius-17):y;
  if(!sample)chipView.setAttribute('aria-pressed','true');
  sample={x:u,y:v,left,top};dirty=true;
  if(!frame)frame=requestAnimationFrame(animate);
 }
 function track(e){
  if(owner!==null?e.pointerId!==owner:e.pointerType==='touch')return;
  const r=rect||img.getBoundingClientRect();
  show(e.clientX-r.left,e.clientY-r.top,r,e.pointerType==='touch');
 }
 function stop(){
  const id=owner;owner=null;rect=null;
  if(id!==null&&chipView.hasPointerCapture(id))chipView.releasePointerCapture(id);
  hide();
 }
 chipView.addEventListener('pointerdown',e=>{
  if(owner!==null||!e.isPrimary)return;
  dismissed=false;
  if(e.pointerType!=='mouse'){
   owner=e.pointerId;rect=img.getBoundingClientRect();
   chipView.setPointerCapture(owner);
  }
  track(e);
 });
 for(const type of ['pointerenter','pointermove'])chipView.addEventListener(type,track);
 chipView.addEventListener('pointerleave',e=>{if(owner===null||owner===e.pointerId)hide()});
 for(const type of ['pointerup','pointercancel','lostpointercapture']){
  chipView.addEventListener(type,e=>{if(owner===e.pointerId)stop()});
 }
 chipView.addEventListener('contextmenu',e=>{if(owner!==null)e.preventDefault()});
 chipView.addEventListener('click',e=>{
  if(e.detail!==0||e.pointerType==='touch'||owner!==null)return;
  if(sample)return hide(true);
  const r=img.getBoundingClientRect();dismissed=false;show(r.width*.5,r.height*.445,r,false);
 });
 chipView.addEventListener('blur',stop);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sample)hide(true)});
 document.addEventListener('visibilitychange',stop);
 for(const type of ['blur','scroll','resize','pagehide','hashchange'])window.addEventListener(type,stop);
}
