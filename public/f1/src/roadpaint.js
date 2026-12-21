// Original club racing liveries. The two flanks are separate so that the numerals
// always read correctly, plus a top projection and a separate rear panel.
// One premultiplied atlas per selected car, in the same texture slot as F1 decals.
export const ROAD_PAINT={
 f40:{id:1,number:'40',label:'意式耐力',accent:'#fff5d9'},
 quattro:{id:2,number:'80',label:'阿尔卑斯',accent:'#d5271b'},
 '22b':{id:3,number:'22',label:'山道拉力',accent:'#f5d234'},
 amg:{id:4,number:'63',label:'黑橙冲刺',accent:'#191b20'},
 mustang:{id:5,number:'500',label:'钛灰红线',accent:'#ac9f91'},
};
export function roadDecals(key,scale=1){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024*scale;
 const c=canvas.getContext('2d'),{number}=ROAD_PAINT[key];
 // Four projections in one square atlas, in a 1024 by 1280 design space.
 // The height is scaled with its matching UV in clubInk.
 c.scale(scale,.8*scale);
 const black='#12161b',white='#fff9e9',gold='#ffdc23',red='#ec3024';
 function polygon(fill,...points){
  c.fillStyle=fill;c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();c.fill();
 }
 function rect(fill,x,y,w,h){c.fillStyle=fill;c.fillRect(x,y,w,h);}
 function lettering(text,x,y,size,color,italic=false){
  c.fillStyle=color;c.font=(italic?'italic ':'')+'900 '+size+'px Arial, sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y);
 }
 function pin(col,width,...pts){
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
  c.lineWidth=width;c.strokeStyle=col;c.lineJoin='round';c.stroke();
 }
 function roundel(x,y,s){
  for(const [radius,color] of [[s+3,black],[s,white]]){
   c.fillStyle=color;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill();
  }
 }
 for(let side=0;side<2;side++){
  c.save();c.translate(side*1024,side*256);c.scale(side?-1:1,1);
  c.beginPath();c.rect(0,0,1024,256);c.clip();
  // x = (local z + 2.4) * 1024/4.8, y = (1.2 - height) * 1024/4.8.
  let x=460,y=128,size=64,ink=black;
  if(key==='f40'){
   rect(white,0,205,1024,17);rect('#087448',0,201,1024,5);
   rect('#a70518',0,219,1024,5);
   rect(white,74,196,873,2.2);rect(black,74,224,873,2);
   // Italian endurance stripes and a double-keyed painted roundel.
   rect(white,336,186,76,6);rect('#087448',336,186,25,6);rect('#e62e2d',387,186,25,6);
   size=40;roundel(x,y,28);
   c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.lineWidth=.9;c.strokeStyle=black;c.stroke();
   for(let i=0;i<3;i++)polygon(white,[699+i*22,95],[714+i*22,95],[761+i*22,41],[746+i*22,41]);
   pin(white,2,[771,95],[815,45],[887,45]);
  }else if(key==='quattro'){
   // Three stepped colours sweep from the sill into the rear quarter.
   for(const [j,col] of [black,'#86898c',red].entries()){
    const d=j*38;
    polygon(col,[55,222-d*.5],[493,222-d*.5],[749-d,48],[961,48],[958,88],[745,90],[492,239-d*.5],[55,239-d*.5]);
   }
   polygon(black,[0,58],[175,58],[278,185],[0,199]);
   polygon(red,[52,55],[110,55],[229,177],[171,177]);
   pin(black,2.3,[307,177],[467,177],[691,41],[928,41]);
   pin(red,3,[314,212],[489,212],[742,92],[934,92]);
   x=440;y=118;size=55;
   rect(black,x-49,y-44,98,84);rect(white,x-46,y-32,92,68);
   rect(red,x-46,y-41,92,7);
  }else if(key==='22b'){
   c.fillStyle=gold;
   c.beginPath();c.moveTo(290,218);c.bezierCurveTo(487,191,603,31,902,61);
   c.bezierCurveTo(630,77,606,197,290,218);c.fill();
   c.beginPath();c.moveTo(423,210);c.quadraticCurveTo(604,176,666,124);
   c.quadraticCurveTo(622,199,423,210);c.fill();
   c.strokeStyle='#85cbf8';c.lineWidth=2.2;c.beginPath();c.moveTo(304,210);
   c.bezierCurveTo(522,174,575,24,903,54);c.stroke();
   // Diminishing pennants echo the sweep of the flared rear shoulder.
   for(let i=0;i<4;i++){
    const x=546+16*i,y=170-i*7;
    polygon(i===0?white:gold,[x,y],[x+13,y-7],[x+20,y-22],[x+8,y-15]);
   }
   x=438;y=128;size=58;
   rect('#121e42',x-53,y-49,106,99);rect(white,x-49,y-31,98,77);
   rect(gold,x-49,y-45,98,11);
   pin(gold,3,[302,221],[495,221],[664,181]);
   for(let i=0;i<4;i++)rect(white,536+i*17,210,12,4);
  }else{
   // A satin wedge with progressively smaller contrasting lozenges.
   polygon(black,[104,229],[431,181],[832,56],[1010,37],[1010,237],[519,237]);
   for(let i=0;i<20;i++)for(let j=0;j<8;j++){
    const x=487+22*i+7*j,y=212-j*19;
    if(y<188-.31*(x-431)||x>941)continue;
    const r=1.3+6.7*Math.sin(i*Math.PI/20);
    polygon(j%2?'#41474d':'#333840',[x-r,y+r],[x+r*.1,y+r],[x+r*1.6,y-r],[x+r*.5,y-r]);
   }
   pin(white,4.3,[328,198],[431,181],[832,56],[977,41]);
   pin(black,2.4,[377,181],[440,170],[837,47]);
   pin('#f55a12',3,[323,220],[517,220],[689,193]);
   x=500;y=120;ink=white;
   polygon(black,[x-58,y+44],[x-39,y-46],[x+58,y-46],[x+39,y+44]);
   rect('#ff6215',x-40,y-45,94,5);
  }
  if(side){c.translate(1024,0);c.scale(-1,1);x=1024-x;}
  const at=n=>side?1024-n:n;
  // Type is set after mirroring the artwork. Both doors read left to right.
  if(key==='f40'){
   lettering('CORSA',at(377),175,16,white,true);
   lettering('GT',at(633),139,12,white,true);
   lettering('ITALIA',x,y+19,5.5,black);
  }else if(key==='quattro'){
   lettering('ALPEN',at(569),121,22,black,true);
   lettering('BERG  /  1980',x,y-37,6.5,white);
   lettering('CLIMB',at(588),137,8,black);
   lettering('SPORT',at(346),129,12,black,true);
  }else if(key==='22b'){
   lettering('MOUNTAIN   RALLY',x,y-38,8,black);
   lettering('STAGE',at(647),118,19,'#102b6b',true);
   lettering('AWD',at(346),151,18,gold,true);
   lettering('RACING',at(348),166,8,white);
  }else{
   lettering('BLACK',at(625),154,20,white,true);
   lettering('S P R I N T',at(631),168,9,'#ff782f');
   lettering('GT',at(415),157,15,black,true);
   lettering('PRO',x,y+32,8,'#fc7418',true);
  }
  lettering(number,x,y+(key==='f40'?-1:key==='amg'?0:7),size,ink,key!=='quattro');
  c.restore();
 }
 // The full top view spans 4.8 m front to rear and 2.4 m across.
 c.save();c.translate(0,512);
 if(key==='f40'){
  rect(white,0,236,1024,40);rect('#087448',0,236,1024,10);rect('#c81920',0,266,1024,10);
  rect(white,0,230,1024,2);rect(white,0,280,1024,2);
  roundel(181,256,49);
 }else if(key==='quattro'){
  for(const [i,col] of [black,'#888b90',red].entries()){
   polygon(col,[0,61+i*33],[350,61+i*33],[630,139+i*33],[1024,139+i*33],[1024,169+i*33],[620,169+i*33],[335,91+i*33],[0,91+i*33]);
  }
  c.save();c.translate(173,295);c.rotate(Math.PI/2);
  lettering('ALPEN',0,0,42,black,true);
  rect(red,-79,22,158,7);c.restore();
  rect(black,502,178,148,156);rect(white,506,182,140,148);
 }else if(key==='22b'){
  for(const s of [-1,1])polygon(gold,[55,256+s*83],[312,256+s*129],[367,256+s*155],[159,256+s*120]);
  rect(gold,505,182,142,148);rect('#102b6b',511,188,130,136);
  c.save();c.translate(143,256);c.rotate(Math.PI/2);lettering('STAGE',0,0,42,white,true);c.restore();
 }else{
  rect(black,0,231,1024,50);rect(white,0,224,1024,3);rect(white,0,285,1024,3);
  rect('#f46c1f',0,268,1024,3);
  c.save();c.translate(229,256);c.rotate(Math.PI/2);lettering('63',-3,0,32,white,true);c.restore();
 }
 if(key!=='amg'){
  c.translate(key==='f40'?181:576,256);c.rotate(Math.PI/2);
  lettering(number,0,3,key==='f40'?65:94,key==='22b'?gold:black,true);
 }
 c.restore();
 // The rear is seen at speed. Keep the lettering large and the graphics
 // clear of the light clusters, registration plates and exhaust outlets.
 c.translate(0,1024);
 if(key==='f40'){
  rect(white,492,59,40,145);rect('#087448',492,59,10,145);rect('#b51821',522,59,10,145);
  rect(white,486,59,2,145);rect(white,536,59,2,145);
  lettering('CORSA',397,178,17,white,true);
  for(let j=0;j<3;j++)polygon(white,[605+18*j,187],[616+18*j,187],[630+18*j,167],[619+18*j,167]);
 }else if(key==='quattro'){
  for(const [j,ink] of [red,'#888b90',black].entries()){
   const x=j*16;
   polygon(ink,[337,117],[438-x,117],[410-x,146],[337,146]);
  }
  lettering('ALPEN',513,132,25,black,true);
  rect(red,566,120,90,4);rect('#85878b',566,127,90,4);rect(black,566,134,90,4);
 }else if(key==='22b'){
  lettering('STAGE',523,90,21,gold,true);
  for(const d of [-1,1]){
   pin(gold,6,[512+d*58,182],[512+d*120,164],[512+d*173,158]);
   pin(white,2,[512+d*67,187],[512+d*123,172],[512+d*171,166]);
  }
  lettering('22',604,151,28,white,true);
 }else{
  rect(black,487,42,50,123);rect(white,480,42,3,123);rect(white,541,42,3,123);
  rect('#f46c1f',497,42,3,123);
  for(let j=0;j<3;j++)polygon(black,[390+j*14,149],[397+j*14,149],[415+j*14,126],[408+j*14,126]);
  lettering('63',613,134,33,black,true);
 }
 return canvas;
}
