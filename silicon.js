// The exposed die is the registration reference. Motion is illustrative,
// not a netlist, an inference about buried layers or a timing simulation.
function makeCutaway(canvas,art){
 const ctx=canvas.getContext('2d'), size=canvas.width;
 function surface(w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  return c.getContext('2d');
 }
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
  mask.drawImage(art,0,0);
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
  ctx.drawImage(art,0,0);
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
