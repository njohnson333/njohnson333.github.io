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
 let dismissed=false, frame=0, px=0,py=0;
 const render=makeCutaway(lens.querySelector('canvas'),img);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function animate(t){
  frame=0;
  if(!visible())return;
  render(px,py,reduced.matches?0:t);
  if(!reduced.matches)frame=requestAnimationFrame(animate);
 }
 // Horizontal silhouette bounds per 8-pixel strip of the 1536 x 1024 artwork.
 const bounds=[[762, 776], [750, 786], [739, 798], [728, 808], [717, 820], [669, 869], [657, 882], [654, 886], [629, 908], [617, 920], [615, 923], [593, 944], [582, 955], [578, 959], [558, 978], [545, 990], [541, 995], [522, 1013], [511, 1025], [503, 1032], [503, 1033], [476, 1058], [466, 1068], [465, 1069], [442, 1092], [431, 1103], [429, 1106], [408, 1126], [397, 1137], [393, 1142], [375, 1159], [363, 1171], [356, 1178], [356, 1179], [330, 1204], [320, 1215], [319, 1216], [296, 1238], [285, 1250], [280, 1254], [280, 1254], [251, 1283], [242, 1292], [241, 1293], [217, 1317], [205, 1329], [200, 1333], [200, 1333], [172, 1362], [163, 1371], [162, 1372], [162, 1372], [165, 1369], [164, 1367], [153, 1378], [143, 1390], [133, 1399], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [130, 1402], [132, 1400], [141, 1391], [151, 1381], [161, 1370], [169, 1363], [169, 1363], [168, 1364], [165, 1368], [157, 1376], [148, 1384], [147, 1385], [152, 1379], [163, 1367], [180, 1352], [183, 1346], [194, 1321], [212, 1321], [214, 1315], [225, 1304], [243, 1290], [244, 1285], [255, 1274], [275, 1259], [275, 1255], [285, 1244], [306, 1227], [306, 1224], [315, 1214], [338, 1195], [338, 1194], [345, 1184], [370, 1162], [370, 1162], [374, 1153], [385, 1129], [403, 1129], [404, 1123], [415, 1112], [435, 1095], [435, 1093], [445, 1083], [467, 1062], [467, 1062], [474, 1053], [500, 1029], [500, 1029], [504, 1024], [514, 1014], [532, 996], [534, 994], [544, 984], [565, 962], [565, 962], [572, 955], [583, 944], [679, 830], [688, 819], [698, 809], [712, 794], [0, 0], [0, 0]];
 function visible(){return chipView.getAttribute('aria-pressed')==='true'}
 function hide(block=false){
  dismissed=block;
  chipView.setAttribute('aria-pressed','false');
 }
 function show(x,y,r){
  if(!visible())chipView.setAttribute('aria-pressed','true');
  lens.style.left=x+'px';lens.style.top=y+'px';
  px=x*1536/r.width;py=y*1024/r.height;
  if(!frame)frame=requestAnimationFrame(animate);
 }
 function track(e){
  const r=img.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
  const row=bounds[Math.floor(y/r.height*bounds.length)], u=x/r.width*1536;
  if(!row||u<row[0]||u>=row[1]){
   hide();return;
  }
  if(!dismissed)show(x,y,r);
 }
 for(const type of ['pointerenter','pointerdown','pointermove'])chipView.addEventListener(type,track);
 for(const type of ['pointerleave','pointercancel','blur'])chipView.addEventListener(type,()=>hide());
 chipView.addEventListener('pointerup',e=>{if(e.pointerType==='touch')hide()});
 chipView.addEventListener('click',e=>{
  if(e.detail!==0)return;
  if(visible())return hide(true);
  const r=img.getBoundingClientRect();
  dismissed=false;show(r.width*.5,r.height*.445,r);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&visible())hide(true)});
 for(const type of ['blur','scroll','resize'])window.addEventListener(type,()=>hide());
}
