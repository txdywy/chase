// Original club racing liveries. The two flanks are separate so that the numerals
// always read correctly, with a third projection for the bonnet, roof and boot.
// One premultiplied atlas per selected car, in the same texture slot as F1 decals.
export const ROAD_PAINT={
 f40:{id:1,number:'40',label:'意式耐力',accent:'#fff5d9'},
 quattro:{id:2,number:'80',label:'阿尔卑斯',accent:'#d5271b'},
 '22b':{id:3,number:'22',label:'山道拉力',accent:'#f5d234'},
 amg:{id:4,number:'63',label:'黑橙冲刺',accent:'#191b20'},
};
export function roadDecals(key){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
 const c=canvas.getContext('2d'),{number}=ROAD_PAINT[key];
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
 function roundel(x,y,s){
  for(const [radius,color] of [[s+3,black],[s,white]]){
   c.fillStyle=color;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill();
  }
 }
 for(let side=0;side<2;side++){
  c.save();c.translate(side*1024,side*256);c.scale(side?-1:1,1);
  c.beginPath();c.rect(0,0,1024,256);c.clip();
  // x = (local z + 2.4) * 1024/4.8, y = (1.2 - height) * 1024/4.8.
  let x=457,y=127,size=64,ink=black;
  if(key==='f40'){
   rect(white,0,205,1024,17);rect('#087448',0,201,1024,5);
   rect('#a70518',0,219,1024,5);
   size=44;roundel(x,y,31);
   for(let i=0;i<3;i++)polygon(white,[719+i*21,90],[731+i*21,90],[765+i*21,42],[753+i*21,42]);
  }else if(key==='quattro'){
   // Three stepped colours sweep from the sill into the rear quarter.
   for(const [j,col] of [black,'#86898c',red].entries()){
    const d=j*38;
    polygon(col,[55,222-d*.5],[493,222-d*.5],[749-d,48],[961,48],[958,88],[745,90],[492,239-d*.5],[55,239-d*.5]);
   }
   polygon(black,[0,58],[175,58],[278,185],[0,199]);
   polygon(red,[52,55],[110,55],[229,177],[171,177]);
   x=440;y=118;size=55;
   rect(black,x-49,y-44,98,84);rect(white,x-46,y-32,92,68);
   rect(red,x-46,y-41,92,7);
  }else if(key==='22b'){
   c.fillStyle=gold;
   c.beginPath();c.moveTo(290,218);c.bezierCurveTo(487,191,603,31,902,61);
   c.bezierCurveTo(630,77,606,197,290,218);c.fill();
   c.beginPath();c.moveTo(423,210);c.quadraticCurveTo(604,176,666,124);
   c.quadraticCurveTo(622,199,423,210);c.fill();
   x=438;y=128;size=58;
   rect('#121e42',x-53,y-49,106,99);rect(white,x-49,y-31,98,77);
   rect(gold,x-49,y-45,98,11);
   for(let i=0;i<4;i++)rect(white,528+i*17,210,12,4);
  }else{
   polygon(black,[90,229],[440,178],[876,41],[1002,43],[1002,220],[516,220]);
   for(let i=0;i<12;i++){
    const x=561+22*i;
    polygon('#343941',[x,216],[x+10,216],[x+83,127-i*5],[x+73,127-i*5]);
   }
   polygon(white,[372,192],[689,92],[794,62],[439,187]);
   x=500;y=120;ink=white;
   polygon(black,[x-58,y+44],[x-39,y-46],[x+58,y-46],[x+39,y+44]);
   rect('#ff6215',x-40,y-45,94,5);
  }
  if(side){c.translate(1024,0);c.scale(-1,1);x=1024-x;}
  lettering(number,x,y+5,size,ink,key!=='quattro');
  c.restore();
 }
 // The full top view spans 4.8 m front to rear and 2.4 m across.
 c.translate(0,512);
 if(key==='f40'){
  rect(white,0,236,1024,40);rect('#087448',0,236,1024,10);rect('#c81920',0,266,1024,10);
  roundel(201,256,49);
 }else if(key==='quattro'){
  for(const [i,col] of [black,'#888b90',red].entries()){
   polygon(col,[0,61+i*33],[350,61+i*33],[630,139+i*33],[1024,139+i*33],[1024,169+i*33],[620,169+i*33],[335,91+i*33],[0,91+i*33]);
  }
 }else if(key==='22b'){
  for(const s of [-1,1])polygon(gold,[55,256+s*83],[312,256+s*129],[367,256+s*155],[159,256+s*120]);
  rect(gold,460,182,158,148);rect('#102b6b',466,188,146,136);
 }else{
  rect(black,0,230,1024,52);rect(white,0,221,1024,4);rect(white,0,287,1024,4);
 }
 if(key!=='amg'){
  c.translate(key==='f40'?201:key==='22b'?539:534,256);c.rotate(Math.PI/2);
  lettering(number,0,3,key==='f40'?65:94,key==='22b'?gold:black,true);
 }
 return canvas;
}
