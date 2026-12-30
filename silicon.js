// The exposed die is the registration reference. Motion is illustrative,
// not a netlist, an inference about buried layers or a timing simulation.
function makeCutaway(canvas,art){
 const ctx=canvas.getContext('2d'), size=canvas.width;
 function surface(w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c.getContext('2d');
 }
 // Precisely registered contact pads for the four remaining bare wire feet.
 // These contacts are a graphical layer shared by the homepage and the lens.
 const pads=[{x:467,y:541,vx:475,vy:550},{x:487,y:565,vx:499,vy:568},{x:514,y:584,vx:525,vy:591},{x:543,y:604,vx:555,vy:608}];
 let source,overlay;
 function registerPads(){
  if(source||!art.naturalWidth)return;
  source=surface(1536,1024);source.drawImage(art,0,0);
  const layer=surface(1536,1024);
  for(const {x,y,vx,vy} of pads){
   // Buried routes are represented by visible via landings; no invented circuit function.
   layer.lineJoin='round';layer.lineCap='round';
   layer.beginPath();layer.moveTo(x,y);layer.lineTo(vx-3,vy);layer.lineTo(vx,vy);
   layer.strokeStyle='#9b6527';layer.lineWidth=3.6;layer.stroke();
   layer.strokeStyle='#e7bd69';layer.lineWidth=1.7;layer.stroke();
   layer.beginPath();layer.ellipse(vx,vy,2.8,2,0,0,Math.PI*2);layer.fillStyle='#d8a84d';layer.fill();
   layer.beginPath();layer.ellipse(vx,vy,1.2,.85,0,0,Math.PI*2);layer.fillStyle='#553720';layer.fill();
   const px=x-1,py=y+1;
   const diamond=(dy)=>{layer.beginPath();layer.moveTo(px,py-8+dy);layer.lineTo(px+11,py+dy);layer.lineTo(px,py+8+dy);layer.lineTo(px-11,py+dy);layer.closePath()};
   diamond(2);layer.fillStyle='#79511e';layer.fill();
   diamond(0);const gold=layer.createLinearGradient(px-8,py-8,px+8,py+8);
   gold.addColorStop(0,'#fff0bd');gold.addColorStop(.34,'#d79a36');gold.addColorStop(.65,'#fce4a4');gold.addColorStop(1,'#a86e27');layer.fillStyle=gold;layer.fill();
   layer.strokeStyle='#e9c17b';layer.lineWidth=.8;layer.stroke();
   // Reapply the original metallic bond foot over each new pad.
   const sx=x-12,sy=y-11,w=24,h=22;
   const foot=source.getImageData(sx,sy,w,h);
   for(let i=0;i<foot.data.length;i+=4){
    const r=foot.data[i],g=foot.data[i+1],b=foot.data[i+2];
    foot.data[i+3]=Math.min(foot.data[i+3],Math.max(0,(r-b-20)*5),Math.max(0,(r-100)*4),Math.max(0,(g-65)*5));
   }
   const patch=surface(w,h);patch.putImageData(foot,0,0);layer.drawImage(patch.canvas,sx,sy);
  }
  source.drawImage(layer.canvas,0,0);
  overlay=layer.canvas;
  Object.assign(overlay.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
  overlay.setAttribute('aria-hidden','true');
  art.insertAdjacentElement('afterend',overlay);
 }
 if(art.complete&&art.naturalWidth)registerPads();
 else art.addEventListener('load',registerPads,{once:true});
 const pulse=surface(size,size), routes=[];
 // Coordinates relative to the die detail crop, origin (280,100).
 function route(d){routes.push(new Path2D(d))}
 // Each turn follows the octagonal metal bands in the source image.
 function winding(x,y,w,h){
  let d='';
  for(let n=0;n<8;n++,w-=11.65,h-=9){
   const a=w*.41,b=h*.41;
   d+='M'+[x-a,y-h]+'L'+[x+a,y-h,x+w,y-b,x+w,y+b,x+a,y+h,x-a,y+h,x-w,y+b,x-w,y-b]+'Z';
  }
  route(d);
 }
 winding(310,410,108,79.5);
 winding(618,249,108,79);
 [
  'M187 441L195 450 M207 465L219 468 M234 484L245 491 M263 504L275 508',
  'M307 324V284 M307 302H354L366 312V325',
  'M374 319L444 372V451L385 495V555L398 569H457V619',
  'M389 326L402 316V295 M402 315H416 M443 371H469V400H580',
  'M483 277V219L463 204 M499 308V349H614V385H630',
  'M614 336V402 M623 421H525V564 M516 421H481V483',
  'M176 358V390H195 M429 502H506 M418 526H502',
  'M538 452H657 M402 212L440 236 M693 352L746 392',
  'M320 248L380 294 M366 207L446 266 M398 187L475 129',
  'M678 343L725 308L792 357',
  'M109 274Q141 264 158 325 M187 219Q224 209 238 264',
  'M264 165Q301 153 323 207 M347 105Q385 101 391 159',
  'M423 53Q453 47 460 116 M539 48Q515 44 506 109',
  'M629 112Q596 98 573 151 M801 235Q777 230 756 297',
  'M858 274Q822 260 797 326 M923 325Q873 306 832 359',
  'M25 386Q68 332 121 376 M91 435Q119 395 155 408',
  'M174 503Q199 463 232 482 M252 559Q278 518 305 530',
  'M325 611Q350 575 376 586 M493 627Q529 628 552 675',
  'M566 569Q603 565 628 616 M636 512Q672 505 698 550',
  'M702 467Q746 460 773 500 M765 416Q807 409 838 451',
  'M830 369Q881 345 920 387'
 ].forEach(route);
 let mask;
 function prepare(){
  // Extract metal once so light cannot cross dark gaps between turns.
  mask=surface(1536,1024);
  registerPads();mask.drawImage(source.canvas,0,0);
  const pixels=mask.getImageData(0,0,1536,1024), p=pixels.data;
  for(let i=0;i<p.length;i+=4){
   p[i+3]=Math.min(p[i+3],(p[i]-p[i+2]-8)*4,(p[i]-65)*3);
  }
  mask.putImageData(pixels,0,0);
 }
 return (x,y,t)=>{
  if(!art.naturalWidth)return;
  if(!mask)prepare();
  const zoom=size/320, left=size/2-x*zoom, top=size/2-y*zoom;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#101010';ctx.fillRect(0,0,size,size);
  ctx.setTransform(zoom,0,0,zoom,left,top);
  ctx.drawImage(source.canvas,0,0);
  ctx.fillStyle='rgba(0,12,19,.32)';ctx.fillRect(0,0,1536,1024);
  ctx.drawImage(mask.canvas,0,0);
  pulse.setTransform(1,0,0,1,0,0);
  pulse.clearRect(0,0,size,size);
  pulse.setTransform(zoom,0,0,zoom,left,top);
  pulse.save();pulse.translate(280,100);pulse.lineCap='round';
  for(let pass=0;pass<2;pass++){
   pulse.lineWidth=pass?6:14;
   pulse.strokeStyle=pass?'#c3faff':'#66e6ff65';
   pulse.setLineDash(pass?[23,151]:[45,129]);
   routes.forEach((path,i)=>{
    pulse.lineDashOffset=-(t*.105+i*47)+(pass?0:11);
    pulse.stroke(path);
   });
  }
  pulse.restore();
  pulse.globalCompositeOperation='destination-in';
  pulse.drawImage(mask.canvas,0,0);
  pulse.globalCompositeOperation='source-over';
  ctx.setTransform(1,0,0,1,0,0);
  ctx.drawImage(pulse.canvas,0,0);
 };
}
