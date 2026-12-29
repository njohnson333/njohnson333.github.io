// Illustrative chip floorplan. The traces and timing are conceptual.
function makeCutaway(canvas,art){
 const ctx=canvas.getContext('2d'),layer=document.createElement('canvas');
 layer.width=1536;layer.height=1024;
 const g=layer.getContext('2d'), signals=[];
 const project=[.71,.5,-.71,.5,768,455];
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 function line(path,w,color){g.lineWidth=w;g.strokeStyle=color;g.stroke(path)}
 function via(x,y,r=6){
  for(const [size,color] of [[1.18,'#0b0905'],[1,'#ac6933'],[.8,'#ffe1a1'],[.53,'#754420'],[.36,'#14120c']]){
   g.beginPath();g.arc(x,y,r*size,0,2*Math.PI);g.fillStyle=color;g.fill();
  }
 }
 function trace(points,w,live=false){
  const p=new Path2D();p.moveTo(...points[0]);for(const pair of points.slice(1))p.lineTo(...pair);
  line(p,w+4,'#080808');line(p,w,'#96603b');line(p,w*.6,'#ffd891');
  if(live)signals.push(p);
 }
 function build(){
  g.fillStyle='#101010';g.fillRect(0,0,1536,1024);
  g.globalAlpha=.47;g.drawImage(art,0,0);g.globalAlpha=1;
  g.setTransform(...project);g.lineJoin='round';
  for(const [r,color] of [[440,'#795633'],[436,'#282723'],[420,'#151514'],[340,'#97805c'],[336,'#111110'],[281,'#97612e'],[275,'#29251c']])rect(-r,-r,r*2,r*2,color);
  for(let i=-420;i<=420;i+=12){rect(-420,i,840,1,'#fff8e613');rect(i,-420,1,840,'#fff8e613')}
  // Four banks of package contacts fan inward to the die.
  for(let side=0;side<4;side++){
   g.save();g.rotate(side*Math.PI/2);
   for(let n=-8;n<=8;n++){
    const x=n*48,y=n*29;
    trace([[x,-439],[x,-406],[y,-319],[y,-256]],8);
    rect(x-14,-430,28,27,'#925923');rect(x-12,-429,24,22,'#ffd794');
    via(x,-417,8);via(y,-307,7);via(y,-256);
   }
   g.restore();
  }
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   let x=i*96,y=j*96;
   g.save();g.translate(x,y);
   if((i+j)%2)g.rotate(Math.PI/2);
   rect(-38,-39,76,78,'#12100c');rect(-36,-37,72,74,'#867142');rect(-34,-35,68,70,'#23211c');
   if((i===0&&j===0)||(i===-1&&j===1)||(i===1&&j===-1)){
    const coil=new Path2D();
    for(let k=0;k<=44;k++){
     const r=32-k*.62,a=k*Math.PI/4;
     coil.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
    line(coil,4.3,'#75401f');line(coil,2.6,'#ffcd79');via(0,0,4);
   }else{
    for(let k=-27;k<=27;k+=9){
     rect(k,-27,5,54,'#090909');
     rect(k,-25,3,50,'#c8c4b8');
     for(let t=-20;t<=20;t+=10)rect(k,t,4,4,'#e6bb75');
    }
    for(let y of [-29,0,29]){rect(-30,y-2,60,4,'#cc894d');via(-28,y,3);via(28,y,3)}
   }
   g.restore();
  }
  for(let i=-5;i<=5;i++)for(let direction=0;direction<2;direction++){
   const x=i*48,y=i*29,channel=i*48+(i%2?0:10);
   if(i%2===0)continue;
   let pts=[[x,-438],[x,-406],[y,-319],[y,-256],[channel,-242],[channel,242],[y,256],[y,319],[x,406],[x,438]];
   if(direction)pts=pts.map(([x,y])=>[y,x]);
   if((i+direction)%3===0)pts.reverse();
   trace(pts,6,true);
   for(const p of pts.slice(2,8))via(...p,5);
  }
  for(let i=-240;i<=240;i+=96)for(let j=-240;j<=240;j+=96)via(i,j,7);
 }
 let ready=false;
 return (x,y,t)=>{
  if(!art.naturalWidth)return;
  if(!ready){build();ready=true}
  ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#101010';ctx.fillRect(0,0,480,480);
  ctx.translate(240,240);ctx.scale(1.45,1.45);ctx.translate(-x,-y);
  ctx.drawImage(layer,0,0);ctx.transform(...project);ctx.lineCap='round';
  ctx.globalCompositeOperation='lighter';
  signals.forEach((path,i)=>{
   ctx.lineDashOffset=-t*(.09+.012*(i%4))-i*83;
   for(const [width,color,len] of [[15,'#ffae1440',48],[7,'#ffd055ba',36],[3,'#fffbee',27]]){
    ctx.setLineDash([len,275-len]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(path);
   }
  });
  ctx.globalCompositeOperation='source-over';ctx.setLineDash([]);
 };
}
